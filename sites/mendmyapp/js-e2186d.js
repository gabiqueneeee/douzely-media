/* world.js */
/* world.js
   Step 4 of the checker: invent two people and give each of them rows.
   Ana owns one row in every table, Ben owns another. To make the test fair the
   rows must fit the rules, so this file first studies the rules: which column
   says who owns a row, which columns link tables, and which fixed values
   ('admin', 'published') the rules look for. */
(function (root) {
  'use strict';
  const MMA = root.MMA || (root.MMA = {});
  const { keyOf, findTable, hasFunction } = MMA.sql;
  const { Json, Time, NOW, DAY } = MMA.run;

  const ID = { ana: 'aaaaaaaa-0000-4000-8000-00000000', ben: 'bbbbbbbb-0000-4000-8000-00000000' };
  const uid = who => ID[who] + '0001';
  const OWNER_NAME = /^(user_?id|user|user_uuid|owner_?id|owner|created_by|creator_id|author_?id|uid|profile_id|sender_id|uploaded_by|auth_user_id|auth_id)$/i;
  const PEOPLE_TABLE = /^(profiles?|users?|user_profiles?|accounts?|members_profiles?)$/i;
  const TEAM_TABLE = /(member|participant|collaborator|enrol|staff|access|user_role|team_user|org_user|workspace_user)/i;
  /* Names of columns and values that give a person more power. */
  const POWER = /(^|_)(admin|is_admin|superuser|super|staff|owner|moderator|mod|root|manager|editor|role|roles|permission|permissions|premium|paid|pro|verified|approved|enterprise)(_|$)/i;
  const own = c => c.how === 'plain';

  /* ------------------------------------------------------------------ */
  /* 1. Study the rules                                                   */
  /* ------------------------------------------------------------------ */
  function study(m) {
    const w = { m, nodes: new Map(), parent: new Map(), uses: new Map(), missing: new Set(), blind: new Map(), twins: [] };
    const node = (id, t, c, how, path) => { if (!w.nodes.has(id)) w.nodes.set(id, { id, t, c, how: how || 'plain', path: path || null, values: [], nul: false }); return w.nodes.get(id); };
    const top = id => { let p = id; while (w.parent.has(p)) p = w.parent.get(p); return p; };
    const join = (a, b) => { a = top(a); b = top(b); if (a === b) return; if (a === 'uid' || a === 'email') w.parent.set(b, a); else w.parent.set(a, b); };
    w.top = top; w.join = join; w.node = node;

    let bag = null, blind = null;                       /* what the rule being read touches */
    const touch = s => { if (s && s.id && bag) bag.add(s.id); return s; };

    function colSource(t, name) { return touch(node(t.key + '.' + name, t, name)); }
    function addColumn(t, name) {
      if (!t.columns.some(c => c.name === name)) t.columns.push({ name, type: { name: /(_at|_on|date)$/.test(name) ? 'timestamptz' : /^(is|has)_/.test(name) ? 'boolean' : 'text', array: false }, inferred: true });
    }
    function resolve(path, sc) {
      const col = path[path.length - 1], of = path.length > 1 ? path[path.length - 2] : null;
      let guess = null, last = null;
      for (let f = sc; f; f = f.up) {
        for (const r of f.rels) {
          if (of && r.alias !== of) continue;
          if (r.vars && col in r.vars) return r.vars[col];
          if (r.t && r.t.columns.some(c => c.name === col)) return colSource(r.t, col);
          if (r.cols && r.cols[col] !== undefined) return r.cols[col];
          if (r.t) { if (of) { addColumn(r.t, col); return colSource(r.t, col); } if (!r.t.created && !r.t.known && !guess) guess = r.t; last = r.t; }
        }
      }
      const t = guess || last; if (!t || of) return null;
      addColumn(t, col); return colSource(t, col);
    }

    /* Two sides that must be equal: link them, or note the fixed value. */
    function equal(a, b) {
      if (!a || !b) { const s = a || b; if (s && s.id && blind) blind.add(s.id); return; }
      if (a.me && b.me) return;
      if (a.me || b.me) { const s = a.me ? b : a, me = a.me || b.me; if (s.id) join(s.id, me); return; }
      if ('v' in a && 'v' in b) return;
      if ('v' in a || 'v' in b) { const s = 'v' in a ? b : a, v = 'v' in a ? a.v : b.v; if (s.id) fixed(s, v); return; }
      if (a.id && b.id && a.id !== b.id) join(a.id, b.id);
    }
    function fixed(s, v) { const n = w.nodes.get(s.id); if (v === null) { n.nul = true; return; } if (!n.values.some(x => x === v)) n.values.push(v); }
    function near(s, k) { if (!s || !s.id) return; if (k && typeof k.v === 'number') [k.v - 1, k.v, k.v + 1].forEach(v => fixed(s, v)); else if (k && k.time) w.nodes.get(s.id).time = true; else if (blind) blind.add(s.id); }

    const isMe = x => x && x.me;
    function cond(x, sc) {
      if (!x) return null;
      if (x.k === 'and' || x.k === 'or') { cond(x.a, sc); cond(x.b, sc); return null; }
      if (x.k === 'not') { cond(x.x, sc); return null; }
      const s = look(x, sc);
      if (s && s.id && ['col', 'op', 'cast', 'query', 'fn'].includes(x.k)) { fixed(s, true); fixed(s, false); }
      return s;
    }
    /* Read any part of a rule. Returns where its value comes from:
       {me}, {id: node}, {v: fixed value}, {time}, {claim} or null. */
    function look(x, sc) {
      if (!x) return null;
      switch (x.k) {
        case 'lit': return { v: x.v };
        case 'col': return resolve(x.path, sc);
        case 'param': { for (let f = sc; f; f = f.up) for (const r of f.rels) if (r.list) return r.list[x.n - 1] || null; return null; }
        case 'cast': return look(x.x, sc);
        case 'zone': return look(x.x, sc);
        case 'and': case 'or': case 'not': return cond(x, sc);
        case 'is': { const s = look(x.x, sc); if (s && s.id) { if (x.what === 'null') fixed(s, null); else { fixed(s, true); fixed(s, false); } } return null; }
        case 'distinct': equal(look(x.a, sc), look(x.b, sc)); return null;
        case 'in': { const s = look(x.x, sc); x.list.forEach(y => equal(s, look(y, sc))); return null; }
        case 'inq': { const s = look(x.x, sc); equal(s, query(x.q, sc)); return null; }
        case 'exists': query(x.q, sc); return null;
        case 'query': return query(x.q, sc);
        case 'arrayq': { const s = query(x.q, sc); return s ? { items: [s] } : null; }
        case 'array': return { items: x.items.map(y => look(y, sc)) };
        case 'many': {
          const a = look(x.a, sc); if (x.q) { equal(a, query(x.q, sc)); return null; }
          const l = look(x.list, sc); if (l && l.items) { l.items.forEach(y => equal(a, y)); return null; }
          if (l && 'v' in l && typeof l.v === 'string') { l.v.replace(/^\{|\}$/g, '').split(',').forEach(v => equal(a, { v: v.replace(/"/g, '') })); return null; }
          if (l && l.id) equal(a, part(l, 'list')); return null;
        }
        case 'like': {
          const s = look(x.x, sc), p = look(x.pat, sc); if (!s || !s.id) return null;
          if (p && p.starts) { equal(part(s, 'folder', 1), p.starts); return null; }
          if (p && typeof p.v === 'string') fixed(s, p.v.replace(/%/g, 'x').replace(/_/g, 'x')); else if (blind) blind.add(s.id);
          return null;
        }
        case 'between': { const s = look(x.x, sc); near(s, look(x.lo, sc)); near(s, look(x.hi, sc)); return null; }
        case 'case': { let s = null; const a = x.arg && look(x.arg, sc); x.whens.forEach(q => { if (a) equal(a, look(q.w, sc)); else cond(q.w, sc); s = look(q.t, sc) || s; }); if (x.other) look(x.other, sc); return s && s.id ? s : null; }
        case 'index': { const s = look(x.x, sc); return s && s.folders && x.i.k === 'lit' ? touch(part(s.folders, 'folder', x.i.v)) : null; }
        case 'slice': look(x.x, sc); return null;
        case 'row': x.items.forEach(y => look(y, sc)); return null;
        case 'neg': look(x.x, sc); return null;
        case 'op': return pair(x, sc);
        case 'fn': return fn(x, sc);
        default: return null;
      }
    }
    /* a piece of a column: a JSON key, a folder in a file path, a member of a list */
    function part(s, how, n) {
      if (!s || !s.id) return null; const b = w.nodes.get(s.id);
      return node(b.id + '#' + how + (n === undefined ? '' : ':' + n), b.t, b.c, how, how === 'json' ? (b.path || []).concat(n) : n);
    }
    function pair(x, sc) {
      const a = look(x.a, sc), b = look(x.b, sc);
      switch (x.op) {
        case '=': case '<>': if (a && a.id && b && b.id === a.id && x.a.k === 'col' && x.b.k === 'col') w.twins.push(x); equal(a, b); return null;
        case '<': case '>': case '<=': case '>=': near(a, b); near(b, a); return null;
        case '->': case '->>': {
          const key = b && b.v; if (key === undefined || !a) return null;
          if (a.claim) { const p = a.claim.concat(key), id = p.join('.'); if (id === 'sub') return { me: 'uid' }; if (id === 'email') return { me: 'email' }; if (['role', 'aud', 'iss'].includes(id)) return null; const c = touch(node('claim:' + id, null, null, 'claim', p)); return Object.assign({}, c, { claim: p }); }
          if (a.id) { const c = part(a, 'json', key); return touch(c); } return null;
        }
        case '#>>': case '#>': { const p = b && typeof b.v === 'string' ? b.v.replace(/[{}"]/g, '').split(',') : null; if (!p || !a) return null; return p.reduce((s, k) => pairOf(s, k), a); }
        case '||': return isMe(a) ? { starts: a } : a && a.starts ? a : null;
        case '@>': case '<@': case '&&': { const [l, r] = x.op === '<@' ? [b, a] : [a, b]; if (l && l.id && r && r.items) r.items.forEach(y => equal(part(l, 'list'), y)); else if (r && r.id && l && l.items && x.op === '&&') l.items.forEach(y => equal(part(r, 'list'), y)); else if (l && l.id && blind) blind.add(l.id); return null; }
        case '?': if (a && a.id) { const s = part(a, 'list'); touch(s); equal(s, b); } return null;
        case '+': case '-': return (a && a.time) || (b && b.time) ? { time: true } : null;
        case '~': case '~*': case '!~': case '!~*': case '~~': case '~~*': [a, b].forEach(s => { if (s && s.id && blind) blind.add(s.id); }); return null;
        default: return null;
      }
      function pairOf(s, k) { return s && s.claim ? pair({ op: '->', a: { k: 'known', s }, b: { k: 'lit', v: k } }, sc) : s && s.id ? touch(part(s, 'json', k)) : null; }
    }
    const depth = { n: 0 };
    function fn(x, sc) {
      const n = x.name;
      if (x.schema === 'auth') return n === 'uid' ? { me: 'uid' } : n === 'email' ? { me: 'email' } : n === 'jwt' ? { claim: [] } : null;
      const f = hasFunction(m, x);
      if (!f) {
        const a = x.args.map(y => look(y, sc));
        if (['lower', 'upper', 'btrim', 'coalesce', 'nullif', 'max', 'min', 'to_jsonb', 'any_value'].includes(n)) return a.find(s => s && (s.me || s.id)) || a[0] || null;
        if (n === 'now' || /^current_(timestamp|date)$|_timestamp$/.test(n)) return { time: true };
        if (n === 'date_trunc') return a[1] || null;
        if (n === 'current_setting') { const v = x.args[0] && x.args[0].v; return v === 'request.jwt.claims' ? { claim: [] } : v === 'request.jwt.claim.sub' ? { me: 'uid' } : v === 'request.jwt.claim.email' ? { me: 'email' } : null; }
        if (n === 'foldername' || (n === 'string_to_array' && a[0] && a[0].id)) return a[0] && a[0].id ? { folders: a[0] } : null;
        if (n === 'split_part' && a[0] && a[0].id && x.args[1].v === '/') return touch(part(a[0], 'folder', x.args[2].v));
        if (n === 'starts_with' && a[0] && a[0].id && a[1]) { equal(part(a[0], 'folder', 1), a[1].starts || a[1]); return null; }
        a.forEach(s => { if (s && s.id && blind && !GROUP.has(n)) blind.add(s.id); });
        if (!x.schema && !KNOWN(n) || (x.schema && !['storage', 'pg_catalog', 'extensions'].includes(x.schema))) w.missing.add((x.schema ? x.schema + '.' : '') + n + '()');
        return null;
      }
      if (depth.n > 4 || !f.body) return null;
      depth.n++;
      try {
        const args = x.args.map(y => look(y, sc)), vars = {}, ins = f.args.filter(a => a.mode !== 'out');
        ins.forEach((a, i) => { if (a.name) vars[a.name] = args[i] === undefined ? (a.def ? look(a.def, sc) : null) : args[i]; });
        const s2 = { rels: [{ alias: f.name, vars, list: args }] };
        if (f.language === 'sql') { const st = MMA.sql.statements(f.body).list; if (!st.length) return null; const l = st[st.length - 1]; return query(MMA.expr.fromText(f.body.slice(l.s, l.e), true), s2); }
        return walkSteps(MMA.expr.fromBody(f.body), s2, vars);
      } catch (e) { if (!(e instanceof MMA.sql.SqlProblem)) throw e; return null; } finally { depth.n--; }
    }
    function walkSteps(list, sc, vars) {
      let out = null;
      list.forEach(st => {
        if (st.k === 'set') vars[st.name] = look(st.x, sc);
        if (st.k === 'into') { const s = query(st.q, sc); st.names.forEach((n, i) => { vars[n] = i ? null : s; }); }
        if (st.k === 'if') { st.arms.forEach(a => { cond(a.w, sc); out = walkSteps(a.body, sc, vars) || out; }); if (st.other) out = walkSteps(st.other, sc, vars) || out; }
        if (st.k === 'return' && st.x) out = cond(st.x, sc) || out;
      });
      return out;
    }
    function source(f, rels, sc) {
      if (f.k === 'join') {
        source(f.l, rels, sc); source(f.r, rels, sc); const s = { rels, up: sc.up, ctes: sc.ctes }; if (f.on) cond(f.on, s);
        if (f.using) f.using.forEach(c => { const hit = rels.filter(r => r.t && r.t.columns.some(q => q.name === c)); for (let i = 1; i < hit.length; i++) join(colSource(hit[0].t, c).id, colSource(hit[i].t, c).id); });
        return;
      }
      if (f.k === 'sub') { rels.push({ alias: f.alias, cols: outputs(f.q, { rels: [], up: sc.up, ctes: sc.ctes }) }); return; }
      if (f.k === 'func') { const s = look(f.fn, { rels, up: sc.up, ctes: sc.ctes }), a = f.alias || f.fn.name; rels.push({ alias: a, cols: { [f.cols ? f.cols[0] : a]: null, value: null } }); if (s && s.id && blind) blind.add(s.id); return; }
      if (!f.schema) for (let s = sc; s; s = s.up) if (s.ctes && s.ctes[f.name]) { rels.push({ alias: f.alias || f.name, cols: s.ctes[f.name] }); return; }
      const v = m.views.get(keyOf(f)); if (v) { rels.push({ alias: f.alias || f.name, cols: v.query ? outputs(v.query, null) : {} }); return; }
      const t = findTable(m, f, true); if (bag) bag.add('table:' + t.key); rels.push({ alias: f.alias || f.name, t });
    }
    function open(q, up) {
      const sc = { rels: [], up, ctes: {} };
      (q.ctes || []).forEach(c => { sc.ctes[c.name] = {}; sc.ctes[c.name] = outputs(c.q, sc); if (c.cols) { const v = Object.values(sc.ctes[c.name]); sc.ctes[c.name] = {}; c.cols.forEach((n, i) => { sc.ctes[c.name][n] = v[i] === undefined ? null : v[i]; }); } });
      (q.from || []).forEach(f => source(f, sc.rels, sc)); if (q.where) cond(q.where, sc); if (q.having) cond(q.having, sc);
      (q.sets || []).forEach(s => query(s.q, up)); return sc;
    }
    function query(q, up) { const sc = open(q, up); if (q.values) return { items: q.values.map(r => look(r[0], sc)) }.items[0] || null; let first = null; (q.items || []).forEach((it, i) => { const s = it.x.k === 'star' ? null : look(it.x, sc); if (!i) first = s; }); return first; }
    function outputs(q, up) {
      const sc = open(q, up), o = {};
      (q.items || []).forEach(it => { if (it.x.k === 'star') sc.rels.filter(r => !it.x.of || r.alias === it.x.of).forEach(r => { if (r.t) r.t.columns.forEach(c => { o[c.name] = colSource(r.t, c.name); }); else Object.assign(o, r.cols); }); else o[it.as || (it.x.k === 'col' ? it.x.path[it.x.path.length - 1] : it.x.name || '?')] = look(it.x, sc) || null; });
      return o;
    }
    const GROUP = new Set(['count', 'sum', 'avg', 'bool_or', 'bool_and', 'array_agg', 'every']);
    const KNOWN = n => GROUP.has(n) || /^(length|char_length|split_part|substring|left|right|replace|strpos|concat|concat_ws|greatest|least|array_\w+|cardinality|string_to_array|jsonb?_\w+|to_json|abs|floor|ceil|ceiling|mod|round|date_part|age|current_\w+|user|session_user|unnest|ltrim|rtrim|timezone|gen_random_uuid|uuid_generate_v4|md5|random|regexp_\w+)$/.test(n);

    /* every row rule, with the list of columns it touches */
    [...m.tables.values()].forEach(t => t.policies.forEach(p => {
      bag = new Set(); blind = new Set(); const sc = { rels: [{ alias: t.name, t }] };
      MMA.run.ruleTrees(p).forEach(x => cond(x, sc)); p.bag = bag; p.blind = blind; bag = blind = null;
    }));
    m.views.forEach(v => { if (v.query) { bag = new Set(); v.outs = outputs(v.query, null); v.bag = bag; bag = null; } });

    /* links written as "references" */
    node('uid', null, null, 'me'); node('email', null, null, 'me');
    [...m.tables.values()].forEach(t => t.columns.forEach(c => {
      if (!c.ref) return; const key = keyOf(c.ref.to), me = node(t.key + '.' + c.name, t, c.name);
      if (key === 'auth.users') { join(me.id, 'uid'); return; }
      const to = findTable(m, c.ref.to, true); if (to === t) { c.self = true; return; }
      let col = c.ref.column || (to.pk && to.pk[0]) || (to.columns.find(q => q.pk) || {}).name || 'id';
      if (!to.columns.some(q => q.name === col)) to.columns.push({ name: col, type: c.type, pk: true, inferred: true });
      c.refTo = { t: to, col }; join(me.id, node(to.key + '.' + col, to, col).id);
    }));
    /* owner columns known only by their name */
    [...m.tables.values()].forEach(t => {
      if (t.key === 'auth.users') { join('auth.users.id', 'uid'); join('auth.users.email', 'email'); return; }
      if (t.key === 'storage.objects') { join('storage.objects.owner', 'uid'); join('storage.objects.owner_id', 'uid'); return; }
      const mine = t.columns.filter(c => top(t.key + '.' + c.name) === 'uid'); if (mine.length) return;
      const g = t.columns.find(c => OWNER_NAME.test(c.name) && !c.ref && /^(uuid|text|varchar)$/.test(c.type.name)) || (PEOPLE_TABLE.test(t.name) && t.columns.find(c => c.name === 'id' && /^(uuid|text)$/.test(c.type.name)));
      if (g) { join(node(t.key + '.' + g.name, t, g.name).id, 'uid'); g.byName = true; }
    });

    /* what each table's rules touch, including the rules of the tables they look into */
    [...m.tables.values()].forEach(t => {
      const all = new Set(), b = new Set(), todo = t.policies.slice(), done = new Set(todo);
      while (todo.length) { const p = todo.pop(); p.blind.forEach(x => b.add(x)); p.bag.forEach(id => { all.add(id); if (id.startsWith('table:')) { const u = m.tables.get(id.slice(6)); if (u && u.rls) u.policies.forEach(q => { if ((q.cmd === 'select' || q.cmd === 'all') && !done.has(q)) { done.add(q); todo.push(q); } }); } }); }
      w.uses.set(t.key, all); w.blind.set(t.key, b);
    });
    return w;
  }

  /* ------------------------------------------------------------------ */
  /* 2. Who owns a row?                                                   */
  /* ------------------------------------------------------------------ */
  /* kind: direct (a column holds the person), parent (through another table),
     team (through a membership table), none */
  function ownerOf(w, t, trail) {
    trail = trail || [];
    if (t.key === 'storage.objects') return { kind: 'direct', col: 'owner' };
    const direct = t.columns.filter(c => w.top(t.key + '.' + c.name) === 'uid');
    if (direct.length) { const best = direct.find(c => OWNER_NAME.test(c.name)) || direct[0]; return { kind: 'direct', col: best.name, all: direct.map(c => c.name), byName: !!best.byName }; }
    const list = [...w.nodes.values()].find(n => n.t === t && (n.how === 'list' || n.how === 'json') && w.top(n.id) === 'uid'); if (list) return { kind: 'direct', col: list.c, how: list.how, all: [list.c] };
    const mail = t.columns.find(c => w.top(t.key + '.' + c.name) === 'email'); if (mail) return { kind: 'direct', col: mail.name, email: true, all: [mail.name] };
    if (trail.length < 3) for (const c of t.columns) if (c.refTo && !trail.includes(c.refTo.t) && c.refTo.t !== t) { const o = ownerOf(w, c.refTo.t, trail.concat(t)); if (o.kind === 'direct' || o.kind === 'parent') return { kind: 'parent', col: c.name, to: c.refTo, up: o }; }
    for (const c of t.columns) {
      const cls = w.top(t.key + '.' + c.name); if (cls === t.key + '.' + c.name && ![...w.nodes.keys()].some(id => id !== cls && w.top(id) === cls)) continue;
      /* only through a table the rules themselves consult, or one that is plainly a list of members */
      const asks = w.uses.get(t.key);
      for (const u of w.m.tables.values()) { if (u === t || u.schema === 'auth' || !((asks && asks.has('table:' + u.key)) || TEAM_TABLE.test(u.name))) continue; const link = u.columns.find(q => w.top(u.key + '.' + q.name) === cls), who = u.columns.find(q => w.top(u.key + '.' + q.name) === 'uid'); if (link && who && link !== who) return { kind: 'team', col: c.name, via: u, link: link.name, who: who.name }; }
    }
    return { kind: 'none' };
  }

  /* ------------------------------------------------------------------ */
  /* 3. Believable rows                                                   */
  /* ------------------------------------------------------------------ */
  const NAME = { ana: 'Ana', ben: 'Ben' };
  const SAY = [
    [/^(full_?name|display_?name|customer_?name|client_?name|name|username|contact)$/i, who => NAME[who] + ' Sample'],
    [/first_?name/i, who => NAME[who]], [/last_?name|surname/i, () => 'Sample'],
    [/e_?mail/i, who => who + '@example.com'], [/phone|mobile|tel$|telephone/i, who => who === 'ana' ? '+000 0000 0001' : '+000 0000 0002'],
    [/address|street|adresse/i, who => who === 'ana' ? '14 Example Street' : '3 Sample Road'], [/city|town|ville/i, () => 'Sampletown'], [/post_?code|zip/i, () => '00000'],
    [/door_?code|access_?code|pin$/i, who => who === 'ana' ? '4417' : '9052'], [/avatar|photo|image|logo|url|link|website/i, who => 'example.com/' + who],
    [/title|subject|headline/i, who => NAME[who] + "'s title"], [/body|content|message|notes?$|description|comment|text$|bio|reason/i, who => 'Written by ' + NAME[who]],
    [/currency/i, () => 'USD'], [/country/i, () => 'XX'], [/token|secret|key|password|hash/i, who => who + '-secret-0000']
  ];
  function plainValue(w, t, c, who, n) {
    const y = c.type, ty = y.name;
    if (y.array) return [];
    if (/^(uuid)$/.test(ty)) return ID[who] + String(1000 + n);
    if (/int|serial|numeric|decimal|real|float|double|money/.test(ty)) return who === 'ana' ? 120 : 80;
    if (/^bool/.test(ty)) { const d = MMA.run && c.def && c.def.k === 'lit' ? c.def.v : null; return typeof d === 'boolean' ? d : false; }
    if (/^(timestamp|timestamptz|date)$/.test(ty)) return new Time(ty === 'date' ? Math.floor(NOW / DAY) * DAY : NOW);
    if (/^jsonb?$/.test(ty)) return new Json({});
    if (/^interval$/.test(ty)) return new MMA.run.Span(0, 36e5);
    if (/^(bytea|tsvector|vector|geometry|geography|inet|point)$/.test(ty)) return null;
    let d = c.def; while (d && d.k === 'cast') d = d.x; if (d && d.k === 'lit' && typeof d.v === 'string' && d.v) return d.v;
    const e = w.m.enums.get(ty); if (e && e.length) return e.find(v => !POWER.test(v)) || e[e.length - 1];
    if (/^time/.test(ty)) return '09:00:00';
    const s = SAY.find(q => q[0].test(c.name)); return s ? s[1](who) : NAME[who] + "'s " + c.name.replace(/_/g, ' ');
  }

  /* The everyday value for a column the rules compare with fixed values:
     an ordinary person is not an admin, an ordinary row is not published. */
  function everyday(w, n, plainV) {
    const vals = n.values;
    if (vals.includes(true) || vals.includes(false)) { if (typeof plainV === 'boolean') return plainV; return n.how === 'claim' ? null : false; }
    if (n.how === 'claim') return null;
    if (typeof plainV === 'number') { return vals.includes(plainV) ? plainV + 1000 : plainV; }
    if (typeof plainV === 'string' && !vals.includes(plainV)) return plainV;
    const col = n.t && n.t.columns.find(c => c.name === n.c), e = col && w.m.enums.get(col.type.name);
    if (typeof plainV === 'string' && col && col.def && !POWER.test(plainV)) return plainV;
    if (e) return e.find(v => !vals.includes(v)) || e.find(v => !POWER.test(v)) || e[e.length - 1];
    return 'other';
  }
  /* All values worth trying for that column. */
  function choices(w, n, base) {
    const out = [base], add = v => { if (!out.some(x => x === v || (x instanceof Time && v instanceof Time && x.ms === v.ms))) out.push(v); };
    n.values.forEach(add);
    if (n.time) [NOW, NOW - 4000 * DAY, NOW + 4000 * DAY].forEach(ms => add(new Time(ms)));
    const col = n.t && n.how === 'plain' && n.t.columns.find(c => c.name === n.c);
    if (n.nul && !(col && (col.notNull || col.pk))) add(null);
    return out;
  }

  const NONE = [];
  /* Build the rows of one person. `set` can fix the value of some columns: Map(node id -> value). */
  function rowOf(w, t, who, set) {
    const row = {}; let i = 0;
    for (const c of t.columns) {
      i++; const id = t.key + '.' + c.name, cls = w.top(id), n = w.nodes.get(id);
      let v;
      if (c.self) v = c.notNull ? classValue(w, t.key + '.' + (c.ref.column || t.pk[0] || 'id'), who, c) : null;
      else if (cls === 'uid') v = uid(who);
      else if (cls === 'email') v = who + '@example.com';
      else if (cls !== id || w.shared(id)) v = classValue(w, cls, who, c);
      else v = plainValue(w, t, c, who, i);
      if (n && (n.values.length)) v = cls === id || !w.shared(cls) ? everyday(w, n, v) : v;
      if (set && set.has(id)) v = set.get(id);
      row[c.name] = v;
    }
    /* pieces inside a column: JSON keys, folders, lists */
    const parts = w.pieces.get(t.key) || NONE;
    parts.forEach(n => {
      const cls = w.top(n.id); let v = set && set.has(n.id) ? set.get(n.id) : cls === 'uid' ? uid(who) : cls === 'email' ? who + '@example.com' : cls !== n.id ? classValue(w, cls, who, null) : n.values.length ? everyday(w, n, null) : null;
      if (n.how === 'json') { let j = row[n.c] instanceof Json ? row[n.c].v : {}; j = Array.isArray(j) ? {} : Object.assign({}, j); let o = j; n.path.forEach((k, q) => { if (q === n.path.length - 1) { if (!(o[k] && typeof o[k] === 'object')) o[k] = v; } else { o[k] = Object.assign({}, o[k]); o = o[k]; } }); row[n.c] = new Json(j); }
      if (n.how === 'list') { const col = t.columns.find(c => c.name === n.c), js = col && /json/.test(col.type.name); row[n.c] = js ? new Json(v === null ? [] : [v]) : v === null ? [] : [v]; }
    });
    if (t.key === 'storage.objects' || parts.some(n => n.how === 'folder')) {
      const by = {}; parts.forEach(n => { if (n.how === 'folder') (by[n.c] = by[n.c] || []).push(n); });
      if (t.key === 'storage.objects' && !by.name) by.name = [];
      Object.keys(by).forEach(c => {
        const parts = []; by[c].forEach(n => { const cls = w.top(n.id); parts[n.path - 1] = set && set.has(n.id) ? set.get(n.id) : cls === 'uid' ? uid(who) : cls !== n.id ? classValue(w, cls, who, null) : n.values.length ? everyday(w, n, null) : uid(who); });
        if (!parts.length) parts[0] = uid(who); for (let q = 0; q < parts.length; q++) if (parts[q] == null) parts[q] = 'folder';
        if (!(set && set.has(t.key + '.' + c))) row[c] = parts.join('/') + '/file.pdf';
      });
    }
    return row;
  }
  /* The value a whole family of linked columns shares for one person. */
  function classValue(w, cls, who, c) {
    const top = w.top(cls), k = top + '|' + who; w.cache = w.cache || new Map(); if (w.cache.has(k)) return w.cache.get(k);
    let col = null; for (const n of w.nodes.values()) if (n.t && own(n) && w.top(n.id) === top) { const q = n.t.columns.find(x => x.name === n.c); if (q && (!col || col.inferred)) col = q; }
    col = col || c; const ty = col ? col.type.name : 'text', num = w.cache.size + 10;
    const v = ty === 'uuid' ? ID[who] + String(2000 + num) : /int|serial|numeric/.test(ty) ? (who === 'ana' ? 100 : 200) + num : top === 'uid' ? uid(who) : who + '-' + String(col ? col.name : 'link').replace(/_/g, '-');
    w.cache.set(k, v); return v;
  }

  function claimsOf(w, who, set) {
    const c = { sub: uid(who), role: 'authenticated', email: who + '@example.com', aud: 'authenticated', app_metadata: { provider: 'email' }, user_metadata: {} };
    w.nodes.forEach(n => {
      if (n.how !== 'claim' || !n.path || !n.path.length) return; const cls = w.top(n.id);
      const v = set && set.has(n.id) ? set.get(n.id) : cls === 'uid' ? uid(who) : cls === 'email' ? who + '@example.com' : cls !== n.id ? classValue(w, cls, who, null) : null;
      if (v === null) return; let o = c; n.path.forEach((k, i) => { if (i === n.path.length - 1) o[k] = v; else { if (!o[k] || typeof o[k] !== 'object') o[k] = {}; o = o[k]; } });
    });
    return c;
  }
  const STRANGER = { role: 'anon', claims: { role: 'anon' } };

  function build(m) {
    const w = study(m);
    const crowd = new Map(); w.nodes.forEach(n => { const k = w.top(n.id); crowd.set(k, (crowd.get(k) || 0) + 1); });
    w.shared = cls => (crowd.get(cls) || 0) > 1;
    w.pieces = new Map(); w.nodes.forEach(n => { if (n.t && !own(n)) { if (!w.pieces.has(n.t.key)) w.pieces.set(n.t.key, []); w.pieces.get(n.t.key).push(n); } });
    w.owner = new Map(); m.tables.forEach(t => w.owner.set(t.key, ownerOf(w, t)));
    return w;
  }

  /* Everybody's rows. ana / ben: Maps with fixed values. */
  function data(w, ana, ben) {
    const d = {};                                       /* a table's rows are made when somebody asks for them */
    w.m.tables.forEach(t => { let rows = null; Object.defineProperty(d, t.key, { enumerable: true, configurable: true, get: () => (rows = rows || [rowOf(w, t, 'ana', ana), rowOf(w, t, 'ben', ben)]) }); });
    return d;
  }

  MMA.world = { build, data, rowOf, claimsOf, everyday, choices, plainValue, uid, STRANGER, POWER, OWNER_NAME, NAME };
  if (typeof module !== 'undefined' && module.exports) module.exports = MMA;
})(typeof window !== 'undefined' ? window : globalThis);
;
/* grid.js */
/* grid.js
   Step 5 of the checker: who can read, add, change and delete?
   For each table it plays every kind of person against Ana's row:
     stranger  no account
     other     Ben: signed in, but the row is not his
     owner     Ana: the row is hers
   Then it lets Ben try the usual tricks (give himself a role, add himself to
   Ana's team) and looks at what opens up. */
(function (root) {
  'use strict';
  const MMA = root.MMA || (root.MMA = {});
  const W = MMA.world, R = MMA.run, { Dont, Stop } = R;
  const PEOPLE = ['stranger', 'other', 'owner'], ACTS = ['select', 'insert', 'update', 'delete'];

  const ROLE = { stranger: 'anon', other: 'authenticated', owner: 'authenticated' };
  function who(w, p, set) { return p === 'stranger' ? W.STRANGER : { role: 'authenticated', claims: W.claimsOf(w, p === 'other' ? 'ben' : 'ana', set) }; }

  const LIMIT = 96;
  /* every combination of the given columns' values, or a sensible sample when there are too many */
  function combos(w, nodes, t, person) {
    const lists = nodes.map(n => { const base = baseOf(w, n, person); return { n, all: W.choices(w, n, base) }; }).filter(l => l.all.length > 1);
    let out = [new Map()], size = lists.reduce((s, l) => s * l.all.length, 1);
    if (size <= LIMIT) { lists.forEach(l => { out = [].concat(...l.all.map(v => out.map(o => new Map(o).set(l.n.id, v)))); }); return out; }
    lists.forEach(l => l.all.slice(1).forEach(v => out.push(new Map([[l.n.id, v]]))));       /* one at a time */
    for (let k = 1; k < 5; k++) out.push(new Map(lists.map(l => [l.n.id, l.all[k % l.all.length]])));
    for (let i = 0; i < lists.length && out.length < 220; i++) for (let j = i + 1; j < lists.length && out.length < 220; j++) lists[i].all.slice(1).forEach(a => lists[j].all.slice(1).forEach(b => out.push(new Map([[lists[i].n.id, a], [lists[j].n.id, b]]))));
    return out;
  }
  function baseOf(w, n, person) {
    const top = w.top(n.id); if (top === 'uid') return W.uid(person); if (top === 'email') return person + '@example.com';
    if (n.how === 'claim') return null;
    const row = W.rowOf(w, n.t, person); if (n.how === 'plain') return row[n.c];
    if (n.how === 'json') { let o = row[n.c].v; n.path.forEach(k => { o = o == null ? undefined : o[k]; }); return o === undefined ? null : o; }
    if (n.how === 'folder') { const p = String(row[n.c]).split('/')[n.path - 1]; return p === undefined ? null : p; }
    const l = row[n.c] instanceof R.Json ? row[n.c].v : row[n.c]; return l && l.length ? l[0] : null;
  }

  /* columns with more than one value worth trying, among those the rules on t touch */
  function movers(w, t) {
    const ids = w.uses.get(t.key), out = []; if (!ids) return out;
    ids.forEach(id => { const n = w.nodes.get(id); if (n && (n.values.length || n.nul || n.time)) out.push(n); });
    w.nodes.forEach(n => { if (n.t === t && n.how !== 'plain' && n.values.length && !out.includes(n)) out.push(n); });
    return out;
  }

  /* true / false / 'dk' (can't tell); Stop errors come back as {err} */
  function ask(f) { try { return f(); } catch (e) { if (e instanceof Dont) return { dont: e.what }; if (e instanceof Stop) return { err: e }; throw e; } }

  function summary(list) {
    const err = list.find(r => r && r.err), yes = list.filter(r => r === true).length, dont = list.find(r => r && r.dont);
    if (err && !yes) return { s: 'err', err: err.err };
    if (yes === list.length) return { s: 'yes' };
    if (yes) return { s: 'some' };
    if (dont) return { s: 'dk', why: dont.dont };
    return { s: 'no' };
  }

  const can = (t, role, act) => !!t.rights[role][act];
  function ctx(w, d, person, set) { return { m: w.m, data: d, who: who(w, person, set), depth: 0, bypass: false }; }

  /* One question: may this person do this to Ana's row, with these rows in the database? */
  function tryOne(w, t, act, person, d, set, o) {
    const cx = ctx(w, d, person, set), role = cx.who.role, row = d[t.key][0], strict = person === 'owner';
    if (!can(t, role, act)) return false;
    if (t.rls) {
      const acts = act === 'select' ? ['select'] : strict && act !== 'insert' ? [act, 'select'] : [act], l = R.loops(w.m, t, acts, role), b = R.barred(w.m, t, acts, role);
      if (l) return { err: Object.assign(new Stop('loop', 'infinite recursion', l.table), { loop: l }) };
      if (b) return { err: Object.assign(new Stop('denied', 'permission denied', b.table), { bar: b }) };
    }
    if (act === 'select') return ask(() => !t.rls || R.passes(t, 'select', 'using', row, cx));
    if (act === 'insert') return some(o.fresh, r => !t.rls || R.passes(t, 'insert', 'check', r, cx));
    /* a normal request picks out a row first, so saving and deleting only work for a row you can read */
    const reads = r => !strict || (can(t, role, 'select') && (!t.rls || R.passes(t, 'select', 'using', r, cx)));
    if (act === 'delete') return ask(() => (!t.rls || R.passes(t, 'delete', 'using', row, cx)) && reads(row));
    return some(o.after, r => (!t.rls || (R.passes(t, 'update', 'using', row, cx) && R.passes(t, 'update', 'check', r, cx))) && reads(row) && reads(r));
  }
  function some(list, f) { let last = false; for (const r of list) { const a = ask(() => f(r)); if (a === true) return true; if (a && typeof a === 'object') last = a; } return last; }

  /* rows a person might try to write */
  function drafts(w, t, person, d, ownNodes) {
    const sets = combos(w, ownNodes, t, 'ana'), anas = sets.map(s => W.rowOf(w, t, 'ana', s)), row = d[t.key][0], fresh = anas.slice(), after = [row].concat(anas);
    if (person !== 'owner') {
      const links = t.columns.filter(c => w.top(t.key + '.' + c.name) === 'uid' || w.top(t.key + '.' + c.name) === 'email').map(c => c.name);
      if (links.length && person === 'other') { const b = d[t.key][1]; anas.concat([row]).forEach(r => { const x = Object.assign({}, r); links.forEach(c => { x[c] = b[c]; }); after.push(x); }); after.push(b); }
      if (links.length) anas.concat([row]).forEach(r => { const x = Object.assign({}, r); links.forEach(c => { x[c] = null; }); after.push(x); if (person === 'stranger') fresh.push(x); });
    }
    return { fresh, after };
  }

  /* Which column decides a "some rows" answer, and which values let the person through? */
  function deciders(sets, results, nodes) {
    const out = [];
    nodes.forEach(n => {
      const seen = new Map(); let matters = false;
      sets.forEach((s, i) => { const rest = [...s].filter(e => e[0] !== n.id).map(e => e[0] + '=' + show(e[1])).join('|'); if (!seen.has(rest)) seen.set(rest, []); seen.get(rest).push([s.get(n.id), results[i] === true]); });
      seen.forEach(l => { if (l.some(x => x[1]) && l.some(x => !x[1])) matters = true; });
      if (matters) { const good = [], bad = []; sets.forEach((s, i) => { const v = s.get(n.id); if (results[i] === true) { if (!good.some(x => show(x) === show(v))) good.push(v); } }); sets.forEach(s => { const v = s.get(n.id); if (!good.some(x => show(x) === show(v)) && !bad.some(x => show(x) === show(v))) bad.push(v); }); out.push({ n, good, bad }); }
    });
    return out;
  }
  const show = v => v === undefined ? '' : v instanceof R.Time ? 'time' + v.ms : v === null ? 'null' : typeof v + v;

  /* The full answer for one table. */
  function judge(w, t, benSet, base) {
    const nodes = movers(w, t), cells = {}, team = w.owner.get(t.key);
    const mine = nodes.filter(n => n.how !== 'claim'), ownNodes = mine.filter(n => n.t === t && !(base && base.has(n.id)));
    const others = mine.filter(n => n.t !== t), claims = nodes.filter(n => n.how === 'claim');
    const sets = combos(w, mine.filter(n => !(base && base.has(n.id))), t, 'ana').map(s => { if (base) base.forEach((v, k) => s.set(k, v)); return s; });
    const worlds = sets.map(s => W.data(w, s, benSet));
    const blind = w.blind.get(t.key);
    for (const p of PEOPLE) {
      cells[p] = {};
      if (p === 'owner' && team.kind === 'none') { ACTS.forEach(a => { cells[p][a] = { s: 'na' }; }); continue; }
      const personSets = p === 'owner' && claims.length ? combos(w, claims, t, 'ana') : [p === 'other' ? benSet : undefined];
      for (const a of ACTS) {
        let list = [], used = [];
        if (a === 'insert') {
          /* the person chooses the content, so one accepted row is a yes; other tables' content may still decide */
          const os = combos(w, others, t, 'ana');
          os.forEach(s => personSets.forEach(cs => { if (base) base.forEach((v, k) => s.set(k, v)); const d = W.data(w, s, benSet), o = drafts(w, t, p, d, ownNodes); if (base) o.fresh.forEach(r => fix(r, base, t)); list.push(tryOne(w, t, a, p, d, cs, o)); used.push(cs ? new Map([...s, ...cs]) : s); }));
        } else worlds.forEach((d, i) => personSets.forEach(cs => { const o = a === 'update' ? drafts(w, t, p, d, ownNodes) : null; list.push(tryOne(w, t, a, p, d, cs, o)); used.push(cs && p === 'owner' ? new Map([...sets[i], ...cs]) : sets[i]); }));
        const r = summary(list); if (r.s === 'some') r.only = deciders(used, list, nodes);
        if (r.s === 'no' && p !== 'owner' && blind && blind.size && t.rls && can(t, ROLE[p], a) && ruleUsesBlind(t, a, ROLE[p])) { r.s = 'dk'; r.why = 'a condition the checker cannot try every value for'; }
        const right = t.rights[ROLE[p]][a]; if (Array.isArray(right) && (r.s === 'yes' || r.s === 'some')) r.cols = right;
        cells[p][a] = r;
      }
    }
    return cells;
  }
  const fix = (r, base, t) => base.forEach((v, k) => { const c = k.slice(t.key.length + 1); if (k.startsWith(t.key + '.') && c in r) r[c] = v; });
  const ruleUsesBlind = (t, a, role) => R.rulesFor(t, a, role).some(p => p.blind && p.blind.size);

  /* Views: does Ana's data come out? */
  function judgeView(w, v, cells) {
    const out = {}, base = v.query && v.query.from.length === 1 && v.query.from[0].k === 'table' && !v.query.group && !v.query.distinct && !v.query.limit && !v.query.offset && !v.query.sets.length && !v.query.ctes.length && !v.query.having ? w.m.tables.get(MMA.sql.keyOf(v.query.from[0])) : null;
    const plainCols = base && v.query.items.every(i => i.x.k === 'star' || i.x.k === 'col' || i.x.k !== 'fn') && !v.query.items.some(i => i.x.k === 'fn' && ['count', 'sum', 'min', 'max', 'avg', 'array_agg'].includes(i.x.name));
    const nodes = [...(v.bag || [])].map(id => w.nodes.get(id)).filter(n => n && n.t && (n.values.length || n.nul || n.time)), sets = combos(w, nodes, null, 'ana');
    for (const p of PEOPLE) {
      out[p] = {};
      const results = sets.map(s => ask(() => {
        if (!v.rights[ROLE[p]].select) return false;
        const d = W.data(w, s), less = {}; Object.keys(d).forEach(k => { less[k] = d[k].slice(1); });
        const see = x => R.viewRows(v, ctx(w, x, p)).map(r => { if (!r.sure) throw r.dont; return r.vals.map(q => q === null ? '~' : R.toText(q)).join('|'); }).sort().join('\n');
        return see(d) !== see(less);
      }));
      let r = summary(results); if (r.s === 'some') r.only = deciders(sets, results, nodes);
      if (r.s === 'dk' && !v.invoker && !/\bauth\s*\.|current_setting|current_user/i.test(v.queryText) && v.rights[ROLE[p]].select) r = { s: 'yes' };
      out[p].select = r;
      ['insert', 'update', 'delete'].forEach(a => {
        if (!plainCols || v.kind === 'matview' || !v.rights[ROLE[p]][a]) { out[p][a] = { s: 'no' }; return; }
        out[p][a] = v.invoker ? Object.assign({}, cells.get(base.key)[p][a]) : Object.assign({}, a === 'insert' ? { s: 'yes' } : r);
      });
    }
    v.base = base; v.canWrite = !!plainCols && v.kind !== 'matview'; return out;
  }

  /* ------------------------------------------------------------------ */
  /* Tricks: what can Ben reach after changing something he is allowed to change? */
  /* ------------------------------------------------------------------ */
  const RANK = { na: 0, no: 0, err: 0, dk: 0, some: 1, yes: 2 };
  function gains(w, before, benSet) {
    const out = [], ids = [...benSet.keys()];
    w.m.tables.forEach(t => {
      if (t.schema === 'auth' || !t.rls || !t.policies.length) return; const c0 = before.get(t.key), bag = w.uses.get(t.key); if (!c0 || !bag || !ids.some(k => bag.has(k))) return;
      const c1 = judge(w, t, benSet).other; const acts = ACTS.filter(a => RANK[c1[a].s] > RANK[c0.other[a].s]); if (acts.length) out.push({ t, acts });
    });
    return out;
  }
  function tricks(w, before) {
    const out = [], m = w.m;
    /* 1. sign-up details that people can edit themselves */
    const meta = [...w.nodes.values()].filter(n => n.how === 'claim' && n.path[0] === 'user_metadata');
    meta.forEach(n => { const v = n.values.find(x => x !== null && x !== false), top = w.top(n.id), linked = top !== n.id; if (v === undefined && !linked) return;
      const set = new Map([[n.id, linked ? classOf(w, n, 'ana') : v]]), g = gains(w, before, set); if (g.length) out.push({ kind: 'meta', n, value: linked ? null : v, gains: g }); });
    m.tables.forEach(t => {
      if (t.schema === 'auth' || t.schema === 'storage') return;
      const o = w.owner.get(t.key); if (o.kind !== 'direct') return;
      const nodes = [...w.nodes.values()].filter(n => n.t === t && n.how === 'plain' && w.top(n.id) !== 'uid' && w.top(n.id) !== 'email');
      const used = [...m.tables.values()].some(u => { const bag = w.uses.get(u.key); return bag && nodes.some(n => bag.has(n.id)); });
      if (!used) return;
      const levels = nodes.filter(n => n.values.length), links = nodes.filter(n => (w.top(n.id) !== n.id || w.shared(w.top(n.id))) && !t.columns.find(c => c.name === n.c && c.self));
      const plans = [];
      levels.forEach(n => n.values.filter(v => v !== false && v !== null).forEach(v => plans.push({ kind: 'level', n, value: v, set: new Map([[n.id, v]]) })));
      const pk = t.pk.length === 1 ? { name: t.pk[0] } : null;
      links.filter(n => !(pk && pk.name === n.c)).forEach(n => { const s = new Map([[n.id, classOf(w, n, 'ana')]]); plans.push({ kind: 'team', n, set: s }); levels.forEach(l => l.values.filter(v => v !== false && v !== null).forEach(v => plans.push({ kind: 'team', n, set: new Map([...s, [l.id, v]]) }))); });
      const best = new Map(), weight = g => g.reduce((n, x) => n + x.acts.length, 0);
      for (const plan of plans) {
        const key = plan.n.c + plan.kind, how = allowed(w, t, plan.set, o); if (!how) continue;
        const g = gains(w, before, plan.set).filter(x => x.t !== t || plan.kind === 'level' || x.acts.includes('select')); if (!g.length) continue;
        if (!best.has(key) || weight(g) > weight(best.get(key).gains)) best.set(key, Object.assign({ t, how, gains: g, rules: blamed(w, t, plan.set, o) }, plan));
      }
      out.push(...best.values());
    });
    return out;
  }
  const classOf = (w, n, person) => n.how === 'claim' ? (() => { const q = [...w.nodes.values()].find(x => x.t && x.how === 'plain' && w.top(x.id) === w.top(n.id)); return q ? W.rowOf(w, q.t, person)[q.c] : null; })() : W.rowOf(w, n.t, person)[n.c];

  /* May Ben give his own row these values, by changing it or by adding a new one? */
  function allowed(w, t, set, o) {
    const d = W.data(w), cx = ctx(w, d, 'other'), old = d[t.key][1], now = W.rowOf(w, t, 'ben', set), role = 'authenticated', cols = [...set.keys()].map(k => k.slice(t.key.length + 1));
    const has = a => { const r = t.rights[role][a]; return r === true || (Array.isArray(r) && cols.every(c => r.includes(c))); };
    const up = has('update') && has2(t, 'select') && ask(() => !t.rls || (!R.loops(w.m, t, ['update', 'select'], role) && R.passes(t, 'update', 'using', old, cx) && R.passes(t, 'update', 'check', now, cx) && R.passes(t, 'select', 'using', old, cx) && R.passes(t, 'select', 'using', now, cx))) === true;
    if (up) return 'update';
    const oneRow = t.pk.length === 1 && t.pk[0] === o.col;
    const add = has('insert') && ask(() => !t.rls || (!R.loops(w.m, t, ['insert'], role) && R.passes(t, 'insert', 'check', now, cx))) === true;
    return add ? (oneRow ? 'first' : 'insert') : null;
  }
  /* the rules that let this happen, each tried on its own */
  function blamed(w, t, set, o) {
    const all = t.policies, out = []; if (!t.rls) return out;
    all.filter(p => p.permissive && p.cmd !== 'select' && p.cmd !== 'delete').forEach(p => { t.policies = [p].concat(all.filter(q => !q.permissive || q.cmd === 'select')); if (allowed(w, t, set, o)) out.push(p); });
    t.policies = all; return out;
  }
  const has2 = (t, a) => !!t.rights.authenticated[a];

  /* Can the owner hand her row to somebody else, or change who owns it? */
  function giveAway(w, t) {
    const o = w.owner.get(t.key); if (o.kind !== 'direct' || o.how || t.schema === 'storage' || !t.rls) return null;
    const right = t.rights.authenticated.update; if (!right || (Array.isArray(right) && !right.includes(o.col))) return null;
    const c = t.columns.find(x => x.name === o.col); if (c && c.pk) return null;
    const sets = combos(w, movers(w, t).filter(n => n.t === t), t, 'ana'); let hit = null;
    for (const s of sets) {
      const d = W.data(w, s), cx = ctx(w, d, 'owner'), row = d[t.key][0], next = Object.assign({}, row, { [o.col]: d[t.key][1][o.col] });
      if (R.loops(w.m, t, ['update'], 'authenticated', [])) return null;
      if (ask(() => R.passes(t, 'update', 'using', row, cx) && R.passes(t, 'update', 'check', next, cx)) === true) {
        const seen = ask(() => R.passes(t, 'select', 'using', next, cx)) === true;
        if (seen) return { col: o.col, seen }; hit = { col: o.col, seen };
      }
    }
    return hit;
  }

  /* ------------------------------------------------------------------ */
  /* The panels shown on screen                                           */
  /* ------------------------------------------------------------------ */
  function run(m) {
    /* rules pasted without their table: take them as switched on, and say so */
    m.tables.forEach(t => { if (!t.created && !t.known && t.rls === null && t.policies.length) { t.rls = true; t.assumed = true; } });
    const w = W.build(m), cells = new Map(), panels = [];
    m.tables.forEach(t => {
      if (t.schema === 'auth' || t.schema === 'storage') return;
      const hidden = t.schema !== 'public' && !ACTS.some(a => t.rights.anon[a] || t.rights.authenticated[a]);
      const c = judge(w, t); cells.set(t.key, c);
      if (!t.created && !t.policies.length && t.rls === null) return;      /* only mentioned by others */
      panels.push({ key: t.key, kind: 'table', name: t.schema === 'public' ? t.name : t.schema + '.' + t.name, t, owner: w.owner.get(t.key), cells: c, hidden });
    });
    m.views.forEach(v => panels.push({ key: v.key, kind: 'view', name: v.schema === 'public' ? v.name : v.schema + '.' + v.name, v, owner: { kind: 'view' }, cells: judgeView(w, v, cells) }));
    const files = m.tables.get('storage.objects');
    if (files) {
      const n = w.nodes.get('storage.objects.bucket_id'), names = new Set([...m.buckets.keys(), ...(n ? n.values.filter(v => typeof v === 'string') : [])]);
      const anyB = files.policies.length && !names.size ? ['your-bucket'] : [];
      [...names, ...anyB].forEach(b => {
        const c = judge(w, files, undefined, new Map([['storage.objects.bucket_id', b]])), bucket = m.buckets.get(b) || null;
        if (bucket && bucket.public) PEOPLE.forEach(p => { c[p].select = { s: 'yes', link: true, rule: c[p].select.s }; });
        cells.set('files:' + b, c); panels.push({ key: 'files:' + b, kind: 'files', name: b, t: files, bucket, owner: w.owner.get(files.key), cells: c });
      });
    }
    return { m, w, cells, panels, tricks: tricks(w, cells), give: new Map([...m.tables.values()].map(t => [t.key, giveAway(w, t)])) };
  }

  MMA.grid = { run, judge, allowed, classOf, combos, movers, drafts, tryOne, tricks, ctx, who, ask, PEOPLE, ACTS, ROLE };
  MMA.check = text => run(MMA.sql.read(text));
  if (typeof module !== 'undefined' && module.exports) module.exports = MMA;
})(typeof window !== 'undefined' ? window : globalThis);
;
/* mend.js */
/* mend.js
   Step 6 of the checker, part 1: write corrected SQL.
   Principle: keep the rules that are right, drop only the ones that let the
   wrong people in, and give owners back what they could do before. */
(function (root) {
  'use strict';
  const MMA = root.MMA || (root.MMA = {});
  const { walk } = MMA.expr, W = MMA.world;
  const RESERVED = new Set('all analyse analyze and any array as asc asymmetric both case cast check collate column constraint create current_date current_role current_time current_timestamp current_user default deferrable desc distinct do else end except false fetch for foreign from grant group having in initially intersect into lateral leading limit localtime localtimestamp not null offset on only or order placing primary references returning select session_user some symmetric table then to trailing true union unique user using variadic when where window with'.split(' '));
  const id = n => /^[a-z_][a-z0-9_$]*$/.test(n) && !RESERVED.has(n) ? n : '"' + n.replace(/"/g, '""') + '"';
  const full = t => id(t.schema) + '.' + id(t.name);
  const str = s => "'" + String(s).replace(/'/g, "''") + "'";
  const ME = '(select auth.uid())';
  const DO = { select: 'read', insert: 'add', update: 'change', delete: 'delete' };

  const typeOf = (t, c) => { const q = t.columns.find(x => x.name === c); return q ? q.type.name : 'uuid'; };

  /* The condition "this row belongs to the person asking", or null when no column says so. */
  function ownerTest(w, t, bucket) {
    if (t.key === 'storage.objects') return `bucket_id = ${str(bucket)} and (storage.foldername(name))[1] = ${ME}::text`;
    return test(w, t, w.owner.get(t.key), id(t.name) + '.', true, 0);
  }
  function test(w, t, o, pre, bare, depth) {
    const at = c => (bare && depth === 0 ? '' : pre) + id(c);
    if (o.kind === 'direct') {
      if (o.how === 'json') return null;
      if (o.how === 'list') return `${ME} = any (${at(o.col)})`;
      if (o.email) return `(select auth.jwt() ->> 'email') = ${at(o.col)}`;
      return `${ME}${/^(text|varchar|character|citext)$/.test(typeOf(t, o.col)) ? '::text' : ''} = ${at(o.col)}`;
    }
    const a = 'p' + (depth ? depth + 1 : '');
    if (o.kind === 'parent') { const inner = test(w, o.to.t, o.up, a + '.', false, depth + 1); return inner && `exists (\n    select 1 from ${full(o.to.t)} ${a}\n    where ${a}.${id(o.to.col)} = ${pre}${id(o.col)}\n      and ${inner}\n  )`; }
    if (o.kind === 'team') return `exists (\n    select 1 from ${full(o.via)} m\n    where m.${id(o.link)} = ${pre}${id(o.col)}\n      and m.${id(o.who)} = ${ME}\n  )`;
    return null;
  }

  const drop = (t, name) => `drop policy if exists ${'"' + name.replace(/"/g, '""') + '"'} on ${full(t)};`;
  /* using: for rows that exist. check: for new rows. */
  function policy(t, name, cmd, roles, using, check) {
    let s = `create policy ${'"' + name.replace(/"/g, '""') + '"'} on ${full(t)}\n  for ${cmd} to ${roles}`;
    if (using) s += `\n  using (${using})`; if (check) s += `\n  with check (${check})`;
    return [drop(t, name), s + ';'];
  }
  function ownerPolicy(w, t, act, bucket) {
    const x = ownerTest(w, t, bucket); if (!x) return null;
    const what = bucket ? 'files in ' + bucket : t.name.replace(/_/g, ' '), team = !bucket && w.owner.get(t.key).kind === 'team';
    const name = `${team ? 'Members' : 'Owners'} can ${DO[act]} their ${team ? 'team' : 'own'} ${what}`.slice(0, 60);
    return policy(t, name, act, 'authenticated', act === 'insert' ? null : x, act === 'insert' || act === 'update' ? x : null);
  }
  const PUBLIC_READ = t => policy(t, `Everyone can read ${t.name.replace(/_/g, ' ')}`.slice(0, 60), 'select', 'anon, authenticated', 'true', null);
  const enable = t => `alter table ${full(t)} enable row level security;`;

  /* The same rule again with another condition. */
  function rewrite(t, p, using, check) {
    return [drop(t, p.name), `create policy ${'"' + p.name.replace(/"/g, '""') + '"'} on ${full(t)}${p.permissive ? '' : '\n  as restrictive'}\n  for ${p.cmd} to ${p.roles.map(id).join(', ')}` + (using ? `\n  using (${using})` : '') + (check ? `\n  with check (${check})` : '') + ';'];
  }

  /* Columns inside a rule that mean the row being checked, not a table of a sub-query. */
  function outerColumns(m, t, tree) {
    const out = [];
    const rels = q => { const l = []; const add = f => { if (f.k === 'join') { add(f.l); add(f.r); } else if (f.k === 'table') { const u = m.tables.get(MMA.sql.keyOf(f)); l.push({ a: f.alias || f.name, cols: u ? u.columns.map(c => c.name) : [] }); } else l.push({ a: f.alias, cols: null }); }; (q.from || []).forEach(add); return l; };
    const go = (x, frames) => walk(x, n => {
      if (n.k === 'select') { const f = frames.concat([rels(n)]); ['items', 'from', 'where', 'group', 'having', 'sets', 'ctes', 'limit'].forEach(k => { if (n[k]) go(k === 'items' ? n.items.map(i => i.x) : n[k], f); }); return false; }
      if (n.k !== 'col') return;
      const c = n.path[n.path.length - 1], of = n.path.length > 1 ? n.path[n.path.length - 2] : null;
      const inner = frames.some(f => f.some(r => of ? r.a === of : !r.cols || r.cols.includes(c)));
      if (!inner && t.columns.some(q => q.name === c)) out.push({ n, c });
    });
    go(tree, []); return out;
  }
  function swap(text, base, edits) { let s = text; edits.sort((a, b) => b.s - a.s).forEach(e => { s = s.slice(0, e.s - base) + e.to + s.slice(e.e - base); }); return s; }

  /* Move a condition into a helper function that runs as the owner, so rules cannot call themselves. */
  function helper(m, t, p, n) {
    const parts = [], mark = [...((p.using || {}).text || '') + ((p.check || {}).text || '')].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) % 9973, 7);
    const name = ('rule_' + t.name).replace(/[^a-z0-9_]/gi, '_').toLowerCase().slice(0, 44) + '_' + n + '_' + mark;
    const one = (c, tag) => {
      if (!c) return null; let nested = false; walk(c.x, q => { if (MMA.run.isQuery(q)) nested = true; }); if (!nested) return c.text;
      const cols = outerColumns(m, t, c.x), names = [...new Set(cols.map(q => q.c))], fn = `private.${name}${tag}`;
      const body = swap(c.text, c.s, cols.map(q => ({ s: q.n.s, e: q.n.e, to: 'row_' + q.c.replace(/\W/g, '_') })));
      parts.push(`create or replace function ${fn}(${names.map(q => { const y = t.columns.find(z => z.name === q).type; return 'row_' + q.replace(/\W/g, '_') + ' ' + (y.text || y.name); }).join(', ')})\nreturns boolean language sql stable security definer\nset search_path = public, pg_temp\nas $$ select (${body}) $$;`);
      return `${fn}(${names.map(id).join(', ')})`;
    };
    const u = one(p.using, ''), c = one(p.check, '_new');
    return [`create schema if not exists private;`, ...parts, ...rewrite(t, p, u, c)];
  }

  /* Give back every column except the ones that hand out power. */
  function columnRights(t, acts, held) {
    const cols = a => { const r = t.rights.authenticated[a]; return t.columns.filter(c => !held.includes(c.name) && !c.generated && (r === true || (Array.isArray(r) && r.includes(c.name)))).map(c => id(c.name)).join(', '); };
    const give = acts.map(a => [a, cols(a)]).filter(x => x[1]);
    return [`revoke ${acts.join(', ')} on ${full(t)} from anon, authenticated;`].concat(give.length ? [`grant ${give.map(x => `${x[0]} (${x[1]})`).join(', ')} on ${full(t)} to authenticated;`] : []);
  }
  const signature = f => `${id(f.schema)}.${id(f.name)}(${f.signature})`;

  MMA.mend = { id, full, str, ownerTest, ownerPolicy, policy, drop, enable, rewrite, helper, columnRights, signature, outerColumns, swap, PUBLIC_READ, ME, DO };
  if (typeof module !== 'undefined' && module.exports) module.exports = MMA;
})(typeof window !== 'undefined' ? window : globalThis);
;