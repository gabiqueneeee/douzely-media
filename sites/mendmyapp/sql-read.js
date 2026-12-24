/* sql-read.js
   Step 1 of the checker: read pasted SQL.
   It cuts the text into words, finds each statement, and builds a list of tables,
   row rules (policies), functions, views, storage buckets and permissions.
   It never runs the SQL and never sends it anywhere. Rules for expressions and
   queries live in sql-expr.js. */
(function (root) {
  'use strict';
  const MMA = root.MMA || (root.MMA = {});

  /* A problem in the pasted text. `at` is the position in the text. */
  class SqlProblem extends Error {
    constructor(message, at) { super(message); this.at = at; }
  }

  /* ------------------------------------------------------------------ */
  /* 1. Tidy the paste without moving anything, so line numbers stay right */
  /* ------------------------------------------------------------------ */
  function tidy(raw) {
    let t = String(raw == null ? '' : raw).replace(/\r\n?/g, '\n');
    t = t.replace(/[\u00a0\u200b\u200c\u200d\u2060\ufeff\u2028\u2029]/g, ' ');
    t = t.replace(/[\u201c\u201d\u201e]/g, '"');
    if (!t.includes("'")) t = t.replace(/[\u2018\u2019]/g, "'");
    /* Chat answers wrap SQL in ``` fences with sentences around them: keep only the code. */
    if (/^[ \t]*(```|~~~)/m.test(t)) {
      const lines = t.split('\n'), blank = s => s.replace(/[^\n]/g, ' ');
      const sqlish = s => /\b(create|alter|enable|grant|revoke)\b[\s\S]*\b(table|policy|function|view|security|on)\b/i.test(s);
      let inside = false, use = false;
      const kept = lines.map(line => {
        const f = line.match(/^[ \t]*(?:```|~~~)[ \t]*([\w+-]*)/);
        if (f) {
          inside = !inside;
          use = inside && (f[1] === '' || /^(sql|postgres\w*|plpgsql|psql|pgsql)$/i.test(f[1]));
          return blank(line);
        }
        return inside && use ? line : blank(line);
      });
      t = sqlish(kept.join('\n')) ? kept.join('\n')
        : lines.map(l => /^[ \t]*(```|~~~)/.test(l) ? blank(l) : l).join('\n');
    }
    return t;
  }

  /* Line number (from 1) for a position in the text. */
  function lineFinder(text) {
    const starts = [0];
    for (let i = text.indexOf('\n'); i !== -1; i = text.indexOf('\n', i + 1)) starts.push(i + 1);
    return pos => {
      let lo = 0, hi = starts.length - 1;
      while (lo < hi) { const m = (lo + hi + 1) >> 1; if (starts[m] <= pos) lo = m; else hi = m - 1; }
      return lo + 1;
    };
  }

  /* ------------------------------------------------------------------ */
  /* 2. Words ("tokens")                                                  */
  /* ------------------------------------------------------------------ */
  const WORD = /[A-Za-z_\u0080-\uffff][\w$\u0080-\uffff]*/y;
  const NUMBER = /(?:\d[\d_]*(?:\.(?!\.)[\d_]*)?|\.\d[\d_]*)(?:[eE][+-]?\d+)?/y;
  const DOLLAR = /\$(?:[A-Za-z_\u0080-\uffff][\w\u0080-\uffff]*)?\$/y;
  const PARAM = /\$\d+/y;
  const SIGNS = ['!~~*', '->>', '#>>', '!~~', '~~*', '!~*', '->', '#>', '#-', '<=', '>=', '<>', '!=', '||', '&&', '@>', '<@', '?|', '?&', '@@', '!~', '~*', '~~', '::', ':=', '=>', '<<', '>>'];
  const NEW_STATEMENT = /\n[ \t]*(create|alter|drop)\s+(table|policy|or\s+replace|function|view|unique|index|type|trigger)\b/i;

  function matchAt(re, text, pos) { re.lastIndex = pos; const m = re.exec(text); return m ? m[0] : null; }

  /* Jump over spaces and comments (block comments can be nested in Postgres). */
  function skipBlank(text, pos) {
    for (;;) {
      while (pos < text.length && /\s/.test(text[pos])) pos++;
      if (text.startsWith('--', pos)) { const n = text.indexOf('\n', pos); pos = n === -1 ? text.length : n; continue; }
      if (text.startsWith('/*', pos)) {
        let depth = 1; pos += 2;
        while (pos < text.length && depth) {
          if (text.startsWith('/*', pos)) { depth++; pos += 2; }
          else if (text.startsWith('*/', pos)) { depth--; pos += 2; }
          else pos++;
        }
        continue;
      }
      return pos;
    }
  }

  /* One token: {t: kind, v: value, s: start, e: end}.
     Kinds: id (plain word, lower-cased), qid ("quoted name"), str, num, op, param, bad. */
  function readToken(text, pos) {
    const c = text[pos], next = text[pos + 1];
    let m;
    /* strings, including E'..' and dollar quotes */
    const e = (c === 'e' || c === 'E') && next === "'";
    if (c === "'" || e || ((c === 'b' || c === 'B' || c === 'x' || c === 'X' || c === 'n' || c === 'N') && next === "'")) {
      let i = pos + (c === "'" ? 1 : 2), v = '';
      for (;;) {
        if (i >= text.length) return { t: 'bad', v: "'", s: pos, e: pos + 1, why: 'A quote opened here never closes' };
        const ch = text[i];
        if (e && ch === '\\') { const x = text[i + 1]; v += x === 'n' ? '\n' : x === 't' ? '\t' : x === 'r' ? '\r' : (x || ''); i += 2; continue; }
        if (ch === "'") { if (text[i + 1] === "'") { v += "'"; i += 2; continue; } i++; break; }
        v += ch; i++;
      }
      if (NEW_STATEMENT.test(v)) return { t: 'bad', v: "'", s: pos, e: pos + 1, why: 'A quote opened here never closes' };
      return { t: 'str', v, s: pos, e: i };
    }
    if (c === '$') {
      if ((m = matchAt(DOLLAR, text, pos))) {
        const from = pos + m.length, to = text.indexOf(m, from);
        if (to === -1) return { t: 'str', v: text.slice(from), s: pos, e: text.length, body: from, open: true };
        return { t: 'str', v: text.slice(from, to), s: pos, e: to + m.length, body: from };
      }
      if ((m = matchAt(PARAM, text, pos))) return { t: 'param', v: m, s: pos, e: pos + m.length };
      return { t: 'bad', v: c, s: pos, e: pos + 1 };
    }
    if (c === '"') {
      let i = pos + 1, v = '';
      for (;;) {
        const q = text.indexOf('"', i);
        if (q === -1 || text.slice(i, q).includes('\n')) return { t: 'bad', v: '"', s: pos, e: pos + 1, why: 'A double quote opened here never closes' };
        v += text.slice(i, q);
        if (text[q + 1] === '"') { v += '"'; i = q + 2; continue; }
        return { t: 'qid', v, s: pos, e: q + 1 };
      }
    }
    if ((m = matchAt(WORD, text, pos))) return { t: 'id', v: m.toLowerCase(), raw: m, s: pos, e: pos + m.length };
    if ((m = matchAt(NUMBER, text, pos))) return { t: 'num', v: Number(m.replace(/_/g, '')), raw: m, s: pos, e: pos + m.length };
    for (const s of SIGNS) if (text.startsWith(s, pos)) return { t: 'op', v: s === '!=' ? '<>' : s, s: pos, e: pos + s.length };
    return { t: '()[],;.:+-*/<>=~!@#%^&|?'.includes(c) ? 'op' : 'bad', v: c, s: pos, e: pos + 1 };
  }

  function tokens(text, from, to) {
    const out = [];
    for (let pos = skipBlank(text, from || 0); pos < (to == null ? text.length : to); pos = skipBlank(text, pos)) {
      const k = readToken(text, pos); out.push(k); pos = k.e;
    }
    return out;
  }

  /* ------------------------------------------------------------------ */
  /* 3. Statements                                                        */
  /* ------------------------------------------------------------------ */
  /* Words that can open a statement, with what must follow for it to be SQL
     and not an English sentence ("Update your code like this"). */
  const OPENERS = {
    create: /^create\s+(or\s+replace|table|policy|function|procedure|view|materialized|recursive|unique|index|type|trigger|extension|schema|sequence|temp|temporary|unlogged|global|local|publication|domain|role|user|rule|aggregate|cast|operator|constraint|event|foreign|server|statistics|collation|database)\b/i,
    alter: /^alter\s+(table|policy|function|procedure|view|materialized|default|type|schema|sequence|role|user|publication|extension|database|index|trigger|domain|event|foreign|aggregate|routine|system|subscription|statistics)\b/i,
    drop: /^drop\s+(table|policy|function|procedure|view|materialized|type|schema|sequence|trigger|index|extension|role|publication|domain|owned|routine|event|rule|aggregate)\b/i,
    grant: /^grant\s+[\w"]+/i, revoke: /^revoke\s+[\w"]+/i,
    insert: /^insert\s+into\b/i, update: /^update\s+(only\s+)?[\w".]+\s+(as\s+\w+\s+|\w+\s+)?set\b/i, delete: /^delete\s+from\b/i,
    comment: /^comment\s+on\b/i, do: /^do\s*(\$|language\b|')/i, set: /^set\s+[\w."]+(\s+[\w."]+)*\s*(=|to\b|;)/i,
    select: /^select\b/i, with: /^with\s+(recursive\s+)?[\w"]+\s*(\([^)]*\)\s*)?as\b/i, begin: /^begin\s*(;|work|transaction|$)/im,
    commit: /^commit\s*(;|work|$)/im, rollback: /^rollback\b/i, start: /^start\s+transaction/i, end: /^end\s*(;|$)/im,
    reset: /^reset\s+\w+/i, truncate: /^truncate\b/i, notify: /^notify\s+\w+/i, lock: /^lock\s+table/i, call: /^call\s+[\w".]+\s*\(/i,
    refresh: /^refresh\s+materialized/i, copy: /^copy\s+[\w".]+/i, security: /^security\s+label/i, analyze: /^analyze\b/i, vacuum: /^vacuum\b/i, reindex: /^reindex\b/i
  };
  const FRESH_LINE = { create: 1, alter: 1, drop: 1, grant: 1, revoke: 1 };

  function opens(text, pos) {
    const w = matchAt(WORD, text, pos), test = w && OPENERS[w.toLowerCase()];
    return !!test && test.test(text.slice(pos, pos + 400));
  }

  /* Cut the text into statements. Survives missing semicolons, prose between
     statements, psql commands and COPY data. */
  function statements(text, from, to) {
    const end = to == null ? text.length : to, list = [], prose = [];
    let pos = from || 0;
    const lineEnd = p => { const n = text.indexOf('\n', p); return n === -1 || n > end ? end : n; };
    while ((pos = skipBlank(text, pos)) < end) {
      if (text[pos] === ';') { pos++; continue; }
      if (text[pos] === '\\' || !opens(text, pos)) {
        const stop = lineEnd(pos);
        if (text[pos] !== '\\') prose.push({ s: pos, text: text.slice(pos, stop).trim() });
        pos = Math.max(stop, pos + 1); continue;
      }
      const st = { s: pos, toks: [], ended: false, broken: null };
      let depth = 0, atomic = 0;
      while ((pos = skipBlank(text, pos)) < end) {
        const k = readToken(text, pos);
        if (k.t === 'bad' && k.why && !st.broken) st.broken = { at: k.s, why: k.why };
        if (k.t === 'op') {
          if (k.v === ';' && depth <= 0 && !atomic) { st.ended = true; pos = k.e; break; }
          if (k.v === '(' || k.v === '[') depth++;
          if (k.v === ')' || k.v === ']') depth--;
        }
        if (k.t === 'id') {
          const first = st.toks[0] && st.toks[0].v, prev = st.toks[st.toks.length - 1];
          /* "begin atomic ... end" bodies contain semicolons */
          if (k.v === 'atomic' && prev && prev.v === 'begin') atomic++;
          else if (atomic && k.v === 'case') atomic++;
          else if (atomic && k.v === 'end') atomic--;
          /* a new line that starts a new statement means the semicolon was forgotten */
          if (st.toks.length && FRESH_LINE[k.v] && !atomic && /(^|\n)[ \t]*$/.test(text.slice(Math.max(0, k.s - 60), k.s)) && opens(text, k.s) &&
              !(first === 'alter' && st.toks[1] && st.toks[1].v === 'default') && (depth <= 0 || k.v === 'create' || k.v === 'alter')) {
            if (depth > 0) st.broken = st.broken || { at: st.s, why: 'A bracket opened in this statement never closes' };
            break;
          }
        }
        st.toks.push(k); pos = k.e;
      }
      if (depth > 0 && !st.broken) st.broken = { at: st.s, why: 'A bracket opened in this statement never closes' };
      st.e = st.toks.length ? st.toks[st.toks.length - 1].e : pos;
      /* COPY ... FROM stdin; is followed by raw data up to a line with \. */
      if (st.toks[0] && st.toks[0].v === 'copy' && st.toks.some(k => k.v === 'stdin')) {
        const stop = text.indexOf('\n\\.', pos); pos = stop === -1 ? end : stop + 3;
      }
      if (st.toks.length) list.push(st);
      if (pos <= st.s) pos = st.s + 1;
    }
    return { list, prose };
  }

  /* ------------------------------------------------------------------ */
  /* 4. A cursor over tokens, shared by all the readers                   */
  /* ------------------------------------------------------------------ */
  class Cursor {
    constructor(toks, text) { this.k = toks; this.i = 0; this.text = text; }
    peek(n) { return this.k[this.i + (n || 0)] || { t: 'end', v: '', s: this.stop(), e: this.stop() }; }
    stop() { return this.k.length ? this.k[this.k.length - 1].e : 0; }
    next() { const k = this.peek(); this.i++; return k; }
    done() { return this.i >= this.k.length; }
    /* plain word(s) in a row? */
    is(...words) { return words.every((w, n) => { const k = this.peek(n); return k.t === 'id' && k.v === w; }); }
    any(...words) { const k = this.peek(); return k.t === 'id' && words.includes(k.v); }
    op(v, n) { const k = this.peek(n); return k.t === 'op' && k.v === v; }
    eat(...words) { if (!this.is(...words)) return false; this.i += words.length; return true; }
    eatOp(v) { if (!this.op(v)) return false; this.i++; return true; }
    need(...words) { if (!this.eat(...words)) this.fail(`expected "${words.join(' ')}"`); }
    needOp(v) { if (!this.eatOp(v)) this.fail(`expected "${v}"`); }
    fail(why) { const k = this.peek(); throw new SqlProblem(why + (k.t === 'end' ? ' but the statement stops' : ` near "${this.text.slice(k.s, k.e).slice(0, 30)}"`), k.s); }
    isName(n) { const k = this.peek(n); return k.t === 'id' || k.t === 'qid'; }
    word() { if (!this.isName()) this.fail('expected a name'); return this.next().v; }
    /* name, schema.name or database.schema.name */
    name() {
      const s = this.peek().s, parts = [this.word()];
      while (this.op('.') && this.isName(1)) { this.i++; parts.push(this.word()); }
      return { schema: parts.length > 1 ? parts[parts.length - 2] : null, name: parts[parts.length - 1], s, e: this.k[this.i - 1].e };
    }
    /* step over a bracketed group; the cursor stands on "(" */
    skipGroup() {
      let d = 0;
      do { const k = this.next(); if (k.t === 'end') return; if (k.t === 'op') { if (k.v === '(' || k.v === '[') d++; if (k.v === ')' || k.v === ']') d--; } } while (d > 0);
    }
    /* step to the next comma or closing bracket on this level */
    skipItem() {
      while (!this.done()) {
        if (this.op(',') || this.op(')')) return;
        if (this.op('(') || this.op('[')) this.skipGroup(); else this.i++;
      }
    }
    type() {
      if (this.eat('setof')) { const t = this.type(); t.setof = true; return t; }
      const s = this.peek().s; let v = this.word();
      while (this.op('.') && this.isName(1)) { this.i++; v = this.word(); }
      if (v === 'double') this.eat('precision');
      if ((v === 'character' || v === 'char' || v === 'bit') && this.eat('varying')) v = v === 'bit' ? 'bit varying' : 'varchar';
      if (v === 'national') { v = this.word(); this.eat('varying'); }
      if (this.op('%')) { this.i++; this.word(); }
      if (this.op('(')) this.skipGroup();
      if (this.is('with', 'time', 'zone')) { this.i += 3; v += 'tz'; }
      else if (this.is('without', 'time', 'zone')) this.i += 3;
      if (v === 'interval') while (this.any('year', 'month', 'day', 'hour', 'minute', 'second', 'to')) this.i++;
      let array = false;
      while (this.op('[')) { this.skipGroup(); array = true; }
      if (this.eat('array')) { array = true; if (this.op('[')) this.skipGroup(); }
      const e = this.k[this.i - 1].e;
      return { name: v, array, s, e, text: this.text.slice(s, e) };
    }
  }

  /* ------------------------------------------------------------------ */
  /* 5. The list of everything found                                      */
  /* ------------------------------------------------------------------ */
  const ROLES = ['anon', 'authenticated'];
  const ACTIONS = ['select', 'insert', 'update', 'delete'];
  const allRights = v => { const r = {}; ACTIONS.forEach(a => { r[a] = v; }); return r; };
  const keyOf = (n, home) => (n.schema || home || 'public') + '.' + n.name;

  function newModel(text) {
    return { text, tables: new Map(), functions: [], views: new Map(), buckets: new Map(), enums: new Map(), schemas: new Set(['public', 'storage']),
      defaults: { anon: allRights(true), authenticated: allRights(true), fn: { anon: true, authenticated: true } },
      problems: [], notRead: [], prose: [], count: { statements: 0, rules: 0 }, saysRules: false, seq: 0 };
  }

  function newTable(m, name, extra) {
    const open = (name.schema || 'public') === 'public';
    const t = Object.assign({ kind: 'table', schema: name.schema || 'public', name: name.name, key: keyOf(name), columns: [], created: false, rls: null, rlsAt: null, s: null, e: null, policies: [], pk: [],
      rights: { anon: Object.assign({}, open ? m.defaults.anon : allRights(false)), authenticated: Object.assign({}, open ? m.defaults.authenticated : allRights(false)) } }, extra);
    m.tables.set(t.key, t);
    return t;
  }

  /* The two Supabase tables that row rules often touch, as Supabase creates them. */
  function knownTable(m, key) {
    const col = (name, type, more) => Object.assign({ name, type: { name: type, array: false } }, more);
    if (key === 'storage.objects') return newTable(m, { schema: 'storage', name: 'objects' }, { known: true, rls: true, rights: { anon: allRights(true), authenticated: allRights(true) },
      columns: [col('id', 'uuid', { pk: true }), col('bucket_id', 'text'), col('name', 'text'), col('owner', 'uuid'), col('owner_id', 'text'), col('created_at', 'timestamptz'), col('metadata', 'jsonb')] });
    if (key === 'auth.users') return newTable(m, { schema: 'auth', name: 'users' }, { known: true, rls: true, columns: [col('id', 'uuid', { pk: true }), col('email', 'text')] });
    return null;
  }

  function findTable(m, name, make) {
    const key = keyOf(name);
    if (m.tables.has(key)) return m.tables.get(key);
    /* "drop view" and rules can only name what exists; an unknown name gets an empty entry */
    if (!make) return null;
    return knownTable(m, key) || newTable(m, { schema: name.schema || 'public', name: name.name });
  }

  /* ------------------------------------------------------------------ */
  /* 6. Statement readers                                                 */
  /* ------------------------------------------------------------------ */
  function references(c) {
    const r = { to: c.name(), column: null };
    if (c.op('(')) { c.i++; r.column = c.word(); while (!c.done() && !c.eatOp(')')) c.i++; }
    for (;;) {
      if (c.eat('on')) { c.i++; if (c.eat('set')) { c.i++; if (c.op('(')) c.skipGroup(); } else if (c.is('no')) c.i += 2; else c.i++; }
      else if (c.eat('match')) c.i++;
      else break;
    }
    return r;
  }

  function columnDef(c, t) {
    const s = c.peek().s, col = { name: c.word(), type: null, notNull: false, pk: false, def: null, ref: null, s };
    if (!c.op(',') && !c.op(')') && !c.done()) col.type = c.type(); else col.type = { name: 'text', array: false };
    while (!c.done() && !c.op(',') && !c.op(')')) {
      if (c.eat('constraint')) { c.word(); continue; }
      if (c.eat('not', 'null')) { col.notNull = true; continue; }
      if (c.eat('null')) continue;
      if (c.eat('primary', 'key')) { col.pk = true; col.notNull = true; continue; }
      if (c.eat('unique')) { col.unique = true; continue; }
      if (c.eat('default')) { col.def = MMA.expr.parse(c); continue; }
      if (c.eat('references')) { col.ref = references(c); continue; }
      if (c.eat('check')) { if (c.op('(')) c.skipGroup(); continue; }
      if (c.eat('generated')) { while (!c.done() && !c.op(',') && !c.op(')')) { if (c.is('primary', 'key') || c.is('not', 'null')) break; if (c.op('(')) c.skipGroup(); else c.i++; } col.generated = true; continue; }
      if (c.eat('collate')) { c.name(); continue; }
      if (c.op('(')) c.skipGroup(); else c.i++;
    }
    col.e = c.k[c.i - 1].e;
    if (col.pk && t) t.pk.push(col.name);
    return col;
  }

  function tableItem(c, t) {
    if (c.eat('constraint')) c.word();
    if (c.eat('primary', 'key')) {
      if (c.eatOp('(')) while (!c.done() && !c.eatOp(')')) { if (c.isName()) { const n = c.word(); t.pk.push(n); const col = t.columns.find(x => x.name === n); if (col) { col.pk = true; col.notNull = true; } } else c.i++; }
      return c.skipItem();
    }
    if (c.eat('foreign', 'key')) {
      const from = []; c.needOp('('); while (!c.done() && !c.eatOp(')')) { if (c.isName()) from.push(c.word()); else c.i++; }
      c.need('references'); const r = references(c), col = t.columns.find(x => x.name === from[0]);
      if (col && from.length === 1) col.ref = r;
      return c.skipItem();
    }
    if (c.any('unique', 'check', 'like') || c.is('exclude', 'using') || (c.is('exclude') && c.op('(', 1))) return c.skipItem();
    const col = columnDef(c, t), old = t.columns.findIndex(x => x.name === col.name);
    if (old === -1) t.columns.push(col); else t.columns[old] = col;
  }

  function createTable(c, m, st) {
    const maybe = c.eat('if', 'not', 'exists'), name = c.name();
    let t = m.tables.get(keyOf(name));
    if (t && t.created && maybe) return;               /* Postgres skips it too */
    t = t || newTable(m, name);
    const waiting = t.columns; t.created = true; t.s = st.s; t.e = st.e; t.columns = [];
    if (c.eat('partition', 'of')) { const p = findTable(m, c.name()); if (p) t.columns = p.columns.slice(); return; }
    if (c.eatOp('(')) {
      while (!c.done() && !c.eatOp(')')) { if (c.eatOp(',')) continue; const at = c.i; tableItem(c, t); if (c.i === at) c.i++; }
    } else { t.columns = waiting; t.asQuery = true; }
  }

  function alterTable(c, m, st) {
    c.eat('if', 'exists'); c.eat('only');
    const t = findTable(m, c.name(), true); c.eatOp('*');
    do {
      const s = c.peek().s;
      if (c.eat('enable', 'row', 'level', 'security')) { t.rls = true; t.rlsAt = { s: st.s, e: st.e }; m.saysRules = true; }
      else if (c.eat('disable', 'row', 'level', 'security')) { t.rls = false; t.rlsAt = { s: st.s, e: st.e }; m.saysRules = true; }
      else if (c.eat('force', 'row', 'level', 'security')) t.force = true;
      else if (c.eat('no', 'force', 'row', 'level', 'security')) t.force = false;
      else if (c.eat('add')) {
        if (c.any('constraint', 'primary', 'foreign', 'unique', 'check') || c.is('exclude', 'using')) tableItem(c, t);
        else { c.eat('column'); c.eat('if', 'not', 'exists'); const col = columnDef(c, t); if (!t.columns.some(x => x.name === col.name)) t.columns.push(col); }
      }
      else if (c.eat('drop')) { if (c.eat('constraint')) c.skipItem(); else { c.eat('column'); c.eat('if', 'exists'); const n = c.word(); t.columns = t.columns.filter(x => x.name !== n); } }
      else if (c.eat('rename')) {
        if (c.eat('to')) { const n = c.word(); m.tables.delete(t.key); t.name = n; t.key = t.schema + '.' + n; m.tables.set(t.key, t); }
        else if (!c.is('constraint')) { c.eat('column'); const a = c.word(); c.need('to'); const b = c.word(), col = t.columns.find(x => x.name === a); if (col) col.name = b; }
      }
      else if (c.is('set', 'schema')) { c.i += 2; const n = c.word(); m.tables.delete(t.key); t.schema = n; t.key = n + '.' + t.name; m.tables.set(t.key, t); if (n !== 'public') t.rights = { anon: allRights(false), authenticated: allRights(false) }; }
      else if (c.eat('alter')) {
        c.eat('column'); const n = c.word(), col = t.columns.find(x => x.name === n);
        if (c.eat('set', 'default')) { const d = MMA.expr.parse(c); if (col) col.def = d; }
        else if (c.eat('set', 'not', 'null')) { if (col) col.notNull = true; }
        else if (c.eat('drop', 'not', 'null')) { if (col) col.notNull = false; }
        else if (c.eat('type') || c.eat('set', 'data', 'type')) { const y = c.type(); if (col) col.type = y; }
      }
      c.skipItem();
      if (c.peek().s === s) c.i++;
    } while (c.eatOp(','));
  }

  /* roles after TO / FROM */
  function roleList(c) {
    const out = [];
    do { c.eat('group'); out.push(c.word()); } while (c.eatOp(','));
    return out;
  }

  /* ( expression ) with its place in the text */
  function clause(c) {
    c.needOp('(');
    const s = c.peek().s, x = MMA.expr.parse(c), e = c.k[c.i - 1].e;
    c.needOp(')');
    return { x, s, e, text: c.text.slice(s, e) };
  }

  function createPolicy(c, m, st) {
    const p = { name: null, cmd: 'all', roles: ['public'], permissive: true, using: null, check: null, s: st.s, e: st.e, n: ++m.seq, saysRole: false };
    const nameAt = c.peek(); p.name = c.word(); p.nameText = c.text.slice(nameAt.s, nameAt.e);
    c.need('on'); const t = findTable(m, c.name(), true); p.table = t.key; m.saysRules = true;
    if (c.eat('as')) { p.permissive = !c.is('restrictive'); c.i++; }
    if (c.eat('for')) { const w = c.word(); if (w !== 'all' && !ACTIONS.includes(w)) throw new SqlProblem(`"for ${w}" is not one of select, insert, update, delete or all`, c.k[c.i - 1].s); p.cmd = w; }
    if (c.eat('to')) { p.roles = roleList(c); p.saysRole = true; }
    if (c.eat('using')) p.using = clause(c);
    if (c.eat('with', 'check')) p.check = clause(c);
    if (c.is('using')) throw new SqlProblem('"using" must come before "with check"', c.peek().s);
    if (!c.done()) c.fail('something unexpected at the end of this rule');
    /* Postgres refuses these two, so the rule was never created */
    if (p.cmd === 'insert' && p.using) { m.problems.push({ s: st.s, e: st.e, kind: 'refused', table: t.key, policy: p, why: 'Postgres refuses an insert rule with "using". Only "with check" is allowed there, so this rule does not exist in your database.' }); return; }
    if ((p.cmd === 'select' || p.cmd === 'delete') && p.check) { m.problems.push({ s: st.s, e: st.e, kind: 'refused', table: t.key, policy: p, why: `Postgres refuses a ${p.cmd} rule with "with check". Only "using" is allowed there, so this rule does not exist in your database.` }); return; }
    const same = t.policies.findIndex(q => q.name === p.name);
    if (same !== -1) t.policies.splice(same, 1);       /* pasted twice: the later text wins */
    t.policies.push(p); m.count.rules++;
  }

  function alterPolicy(c, m, st) {
    const name = c.word(); c.need('on'); const t = findTable(m, c.name(), true), p = t.policies.find(x => x.name === name);
    if (!p) return;
    if (c.eat('rename', 'to')) { p.name = c.word(); return; }
    if (c.eat('to')) { p.roles = roleList(c); p.saysRole = true; }
    if (c.eat('using')) p.using = clause(c);
    if (c.eat('with', 'check')) p.check = clause(c);
    p.s = st.s; p.e = st.e;
  }

  function functionArgs(c) {
    const args = []; c.needOp('(');
    while (!c.done() && !c.eatOp(')')) {
      if (c.eatOp(',')) continue;
      const a = { mode: 'in', name: null, type: null };
      if (c.any('in', 'out', 'inout', 'variadic') && c.isName(1)) a.mode = c.next().v;
      const two = c.isName(0) && c.isName(1) && !['precision', 'varying', 'with', 'without', 'default', 'array'].includes(c.peek(1).v);
      if (two) a.name = c.word();
      a.type = c.type();
      if (c.eat('default') || c.eatOp('=')) a.def = MMA.expr.parse(c);
      args.push(a);
      if (!c.op(',') && !c.op(')')) c.skipItem();
    }
    return args;
  }

  /* the option list shared by CREATE FUNCTION and ALTER FUNCTION */
  function functionOptions(c, f) {
    while (!c.done()) {
      if (c.eat('language')) { const k = c.next(); f.language = String(k.v).toLowerCase(); }
      else if (c.eat('security', 'definer') || c.eat('external', 'security', 'definer')) f.definer = true;
      else if (c.eat('security', 'invoker') || c.eat('external', 'security', 'invoker')) f.definer = false;
      else if (c.eat('set')) {
        const n = c.word(); if (!c.eatOp('=')) c.eat('to');
        const vals = []; if (c.eat('from', 'current')) vals.push('current'); else do { const k = c.next(); vals.push(String(k.v)); } while (c.eatOp(','));
        if (n === 'search_path') f.searchPath = vals.join(', ');
      }
      else if (c.eat('reset')) { if (c.word() === 'search_path') f.searchPath = null; }
      else if (c.eat('as')) { const k = c.next(); f.body = k.v; f.bodyAt = k.body == null ? k.s + 1 : k.body; if (c.eatOp(',')) c.next(); }
      else if (c.is('return')) { c.i++; f.body = 'select ' + c.text.slice(c.peek().s, c.stop()); f.bodyAt = null; f.language = 'sql'; c.i = c.k.length; }
      else if (c.is('begin', 'atomic')) { const s = c.peek(1).e; f.body = c.text.slice(s, c.stop()).replace(/end\s*$/i, ''); f.bodyAt = s; f.language = 'sql'; c.i = c.k.length; }
      else c.i++;
    }
  }

  function createFunction(c, m, st) {
    const name = c.name(), f = { schema: name.schema || 'public', name: name.name, key: keyOf(name), args: functionArgs(c), returns: null, language: 'sql', definer: false, searchPath: null, body: '', bodyAt: null, s: st.s, e: st.e };
    if (c.eat('returns')) { if (c.eat('table')) { f.returns = { name: 'table', array: false, setof: true, text: 'table' }; if (c.op('(')) c.skipGroup(); } else f.returns = c.type(); }
    functionOptions(c, f);
    f.signature = f.args.filter(a => a.mode !== 'out').map(a => a.type.text).join(', ');
    /* Anyone may run a new function unless that is taken away. Only the public schema is reachable from outside. */
    f.exposed = f.schema === 'public';
    f.callers = f.exposed ? Object.assign({}, m.defaults.fn) : { anon: true, authenticated: true };
    const old = m.functions.findIndex(x => x.key === f.key && x.signature === f.signature);
    if (old === -1) m.functions.push(f); else { f.callers = m.functions[old].callers; f.grants = m.functions[old].grants; m.functions[old] = f; }
  }

  function pickFunctions(c, m) {
    const name = c.name(); let sig = null;
    if (c.op('(')) { const a = functionArgs(c); sig = a.filter(x => x.mode !== 'out').map(x => x.type.text).join(', '); }
    const same = m.functions.filter(f => f.key === keyOf(name)), exact = sig == null ? same : same.filter(f => f.signature.replace(/\s/g, '') === sig.replace(/\s/g, ''));
    return exact.length ? exact : same;
  }

  function viewOptions(c, v) {
    if (!c.eatOp('(')) return;
    while (!c.done() && !c.eatOp(')')) {
      if (c.eatOp(',')) continue;
      const n = c.word(); let val = 'true'; if (c.eatOp('=')) val = String(c.next().v).toLowerCase();
      if (n === 'security_invoker') v.invoker = ['true', 'on', '1', 'yes'].includes(val);
    }
  }

  function createView(c, m, st, materialized) {
    c.eat('if', 'not', 'exists');
    const name = c.name(), key = keyOf(name), v = { kind: materialized ? 'matview' : 'view', schema: name.schema || 'public', name: name.name, key, invoker: false, query: null, cols: null, s: st.s, e: st.e,
      rights: { anon: Object.assign({}, (name.schema || 'public') === 'public' ? m.defaults.anon : allRights(false)), authenticated: Object.assign({}, (name.schema || 'public') === 'public' ? m.defaults.authenticated : allRights(false)) } };
    if (c.op('(')) { c.i++; v.cols = []; while (!c.done() && !c.eatOp(')')) { if (c.isName()) v.cols.push(c.word()); else c.i++; } }
    if (c.eat('with')) viewOptions(c, v);
    c.need('as'); v.queryAt = c.peek().s;
    try { v.query = MMA.expr.parseSelect(c); } catch (e) { if (!(e instanceof SqlProblem)) throw e; v.query = null; }
    v.queryText = c.text.slice(v.queryAt, st.e);
    m.views.set(key, v);
  }

  const asText = x => x && x.k === 'cast' ? asText(x.x) : x && x.k === 'lit' ? x.v : undefined;

  function buckets(c, m, st, verb) {
    if (verb === 'insert') {
      const cols = []; c.needOp('('); while (!c.done() && !c.eatOp(')')) { if (c.isName()) cols.push(c.word()); else c.i++; }
      if (!c.eat('values')) return c.fail('this way of adding a storage bucket is not read');
      const made = [];
      do {
        const row = { s: c.peek().s }; c.needOp('(');
        for (let i = 0; !c.done() && !c.op(')'); i++) { row[cols[i]] = asText(MMA.expr.parse(c)); if (!c.eatOp(',')) break; }
        c.needOp(')'); row.e = c.k[c.i - 1].e; made.push(row);
      } while (c.eatOp(','));
      let overwrite = false, flag;
      if (c.eat('on', 'conflict')) while (!c.done()) { if (c.is('public') && c.op('=', 1)) { overwrite = true; c.i += 2; const x = MMA.expr.parse(c); flag = asText(x); } else c.i++; }
      made.forEach(r => {
        const id = String(r.id == null ? r.name : r.id), old = m.buckets.get(id);
        if (old && !overwrite) return;
        m.buckets.set(id, { id, public: overwrite && typeof flag === 'boolean' ? flag : r.public === true || r.public === 'true' || r.public === 't', s: st.s, e: st.e });
      });
      return;
    }
    c.eat('as'); let to; const sets = c.eat('set'); if (!sets) return;
    do { const n = c.word(); c.needOp('='); const v = asText(MMA.expr.parse(c)); if (n === 'public') to = v === true || v === 'true'; } while (c.eatOp(','));
    let ids = null;
    if (c.eat('where')) { ids = []; while (!c.done()) { const k = c.next(); if (k.t === 'str') ids.push(k.v); } }
    if (to === undefined) return;
    m.buckets.forEach(b => { if (!ids || ids.includes(b.id)) { b.public = to; b.s = st.s; b.e = st.e; } });
    (ids || []).forEach(id => { if (!m.buckets.has(id)) m.buckets.set(id, { id, public: to, s: st.s, e: st.e }); });
  }

  /* GRANT and REVOKE on tables, columns and functions */
  function rights(c, m, on) {
    c.eat('grant', 'option', 'for');
    const verbs = [];
    if (c.eat('all')) { c.eat('privileges'); ACTIONS.concat('execute').forEach(a => verbs.push({ a, cols: null })); if (c.op('(')) c.skipGroup(); }
    else do {
      const a = c.word(), v = { a, cols: null };
      if (c.op('(')) { c.i++; v.cols = []; while (!c.done() && !c.eatOp(')')) { if (c.isName()) v.cols.push(c.word()); else c.i++; } }
      verbs.push(v);
    } while (c.eatOp(','));
    if (!c.eat('on')) return;                          /* role membership: not about tables */
    let tables = [], fns = [];
    if (c.eat('all', 'tables', 'in', 'schema')) { const s = []; do s.push(c.word()); while (c.eatOp(',')); m.tables.forEach(t => { if (s.includes(t.schema)) tables.push(t); }); m.views.forEach(t => { if (s.includes(t.schema)) tables.push(t); }); }
    else if (c.is('all', 'functions', 'in', 'schema') || c.is('all', 'routines', 'in', 'schema')) { c.i += 4; const s = []; do s.push(c.word()); while (c.eatOp(',')); fns = m.functions.filter(f => s.includes(f.schema)); }
    else if (c.eat('function') || c.eat('routine') || c.eat('procedure')) do fns = fns.concat(pickFunctions(c, m)); while (c.eatOp(','));
    else if (c.eat('schema')) { do m.schemas.add(c.word()); while (c.eatOp(',')); return; }
    else if (c.any('sequence', 'all', 'type', 'database', 'domain', 'language', 'foreign', 'tablespace', 'large')) return;
    else { c.eat('table'); do { const n = c.name(); tables.push(m.views.get(keyOf(n)) || findTable(m, n, true)); } while (c.eatOp(',')); }
    if (!c.eat(on ? 'to' : 'from')) return;
    const who = roleList(c), hit = ROLES.filter(r => who.includes(r) || (who.includes('public') && !on));
    if (who.includes('public') && on) hit.push(...ROLES.filter(r => !hit.includes(r)));
    hit.forEach(r => {
      tables.forEach(t => verbs.forEach(v => {
        if (!(v.a in t.rights[r])) return;
        const old = t.rights[r][v.a];
        if (on) t.rights[r][v.a] = v.cols ? (old === true ? true : [...new Set((old || []).concat(v.cols))]) : true;
        else if (!v.cols) t.rights[r][v.a] = false;
        /* taking away a column does nothing while the whole-table right is there, as in Postgres */
        else if (Array.isArray(old)) t.rights[r][v.a] = old.filter(x => !v.cols.includes(x));
      }));
    });
    if (verbs.some(v => v.a === 'execute')) fns.forEach(f => {
      f.grants = f.grants || { public: true, anon: f.callers.anon, authenticated: f.callers.authenticated };
      who.forEach(w => { if (w in f.grants) f.grants[w] = on; });
      ROLES.forEach(r => { f.callers[r] = f.grants.public || f.grants[r]; });
    });
  }

  function defaultRights(c, m) {
    let schemaOk = true;
    while (!c.done() && !c.any('grant', 'revoke')) { if (c.eat('in', 'schema')) { const s = []; do s.push(c.word()); while (c.eatOp(',')); schemaOk = s.includes('public'); } else c.i++; }
    const on = c.is('grant'); c.i++; const verbs = [];
    while (!c.done() && !c.is('on')) { const k = c.next(); if (k.t === 'id') verbs.push(k.v); }
    c.eat('on'); const what = c.done() ? '' : c.word(); c.i++; if (c.done() || !schemaOk) return;
    const who = roleList(c), all = verbs.includes('all');
    ROLES.filter(r => who.includes(r)).forEach(r => {
      if (what === 'tables') ACTIONS.forEach(a => { if (all || verbs.includes(a)) m.defaults[r][a] = on; });
      if (what === 'functions' || what === 'routines') m.defaults.fn[r] = on;
    });
  }

  /* DO $$ ... $$ blocks often wrap "create policy": read the statements inside. */
  const INSIDE = /\b(create\s+(?:table|policy|or\s+replace|type|function)|alter\s+(?:table|policy)|drop\s+(?:policy|table)|insert\s+into\s+storage\s*\.\s*buckets|grant|revoke)\b/gi;
  function doBlock(c, m, st) {
    const k = c.k.find(x => x.t === 'str'); if (!k) return;
    const at = k.body == null ? k.s + 1 : k.body, end = at + k.v.length;
    let hit, last = at; INSIDE.lastIndex = at;
    while ((hit = INSIDE.exec(c.text)) && hit.index < end) {
      if (hit.index < last) continue;
      const toks = []; let depth = 0, pos = hit.index;
      while ((pos = skipBlank(c.text, pos)) < end) { const q = readToken(c.text, pos); if (q.t === 'op' && q.v === ';' && depth <= 0) break; if (q.v === '(') depth++; if (q.v === ')') depth--; toks.push(q); pos = q.e; }
      last = pos; INSIDE.lastIndex = Math.max(pos, hit.index + 1);
      one({ s: hit.index, e: toks.length ? toks[toks.length - 1].e : pos, toks, ended: true, broken: null }, m, c.text);
    }
    if (/\bexecute\b/i.test(k.v)) m.notRead.push({ s: st.s, e: st.e, why: 'This block builds SQL while it runs, so the checker cannot see the result.' });
  }

  const HARMLESS = new Set(['comment', 'set', 'select', 'begin', 'commit', 'rollback', 'start', 'end', 'reset', 'notify', 'lock', 'call', 'refresh', 'copy', 'security', 'analyze', 'vacuum', 'reindex', 'truncate', 'with']);

  function one(st, m, text) {
    const c = new Cursor(st.toks, text); m.count.statements++;
    if (st.broken) m.problems.push({ s: st.broken.at, e: st.broken.at + 1, kind: 'broken', why: st.broken.why + '.' });
    if (c.eat('create')) {
      c.eat('or', 'replace'); while (c.any('global', 'local', 'temp', 'temporary', 'unlogged', 'recursive', 'constraint')) c.i++;
      if (c.eat('table')) return createTable(c, m, st);
      if (c.eat('policy')) return createPolicy(c, m, st);
      if (c.eat('function') || c.eat('procedure')) return createFunction(c, m, st);
      if (c.eat('view')) return createView(c, m, st, false);
      if (c.eat('materialized', 'view')) return createView(c, m, st, true);
      if (c.eat('type')) { const n = c.name(); if (c.eat('as', 'enum')) m.enums.set(n.name, c.k.slice(c.i).filter(k => k.t === 'str').map(k => k.v)); return; }
      if (c.eat('schema')) { c.eat('if', 'not', 'exists'); return; }
      return;
    }
    if (c.eat('alter')) {
      if (c.eat('table')) return alterTable(c, m, st);
      if (c.eat('policy')) return alterPolicy(c, m, st);
      if (c.eat('default', 'privileges')) return defaultRights(c, m);
      if (c.eat('function') || c.eat('routine')) { const hit = pickFunctions(c, m), at = c.i; hit.forEach(f => { c.i = at; functionOptions(c, f); }); return; }
      if (c.eat('view')) { c.eat('if', 'exists'); const v = m.views.get(keyOf(c.name())); if (v && c.eat('set')) viewOptions(c, v); else if (v && c.eat('reset')) v.invoker = false; return; }
      return;
    }
    if (c.eat('drop')) {
      const what = c.eat('materialized', 'view') ? 'view' : c.word(); c.eat('if', 'exists');
      if (what === 'policy') { const n = c.word(); c.need('on'); const t = findTable(m, c.name()); if (t) t.policies = t.policies.filter(p => p.name !== n); return; }
      if (what === 'table') do m.tables.delete(keyOf(c.name())); while (c.eatOp(','));
      if (what === 'view') do m.views.delete(keyOf(c.name())); while (c.eatOp(','));
      if (what === 'function') { const gone = pickFunctions(c, m); m.functions = m.functions.filter(f => !gone.includes(f)); }
      return;
    }
    if (c.eat('grant')) return rights(c, m, true);
    if (c.eat('revoke')) return rights(c, m, false);
    if (c.is('insert', 'into') || c.is('update')) {
      const verb = c.next().v; c.eat('into'); c.eat('only');
      if (keyOf(c.name()) === 'storage.buckets') buckets(c, m, st, verb);
      return;
    }
    if (c.eat('do')) return doBlock(c, m, st);
    if (c.is('delete') || HARMLESS.has(c.peek().v)) return;
    m.notRead.push({ s: st.s, e: st.e, why: 'The checker does not read this kind of statement.' });
  }

  /* Read everything. Returns the model described in newModel(). */
  function read(raw) {
    const text = tidy(raw), m = newModel(text), cut = statements(text);
    m.lineOf = lineFinder(text);
    cut.list.forEach(st => {
      try { one(st, m, text); }
      catch (e) {
        if (!(e instanceof SqlProblem)) throw e;
        m.problems.push({ s: st.s, e: st.e, at: e.at, kind: 'unread', why: e.message.replace(/^./, x => x.toUpperCase()) + '.' });
      }
    });
    m.prose = cut.prose;
    if ([...m.tables.values()].some(t => t.schema === 'storage') || m.buckets.size) findTable(m, { schema: 'storage', name: 'objects' }, true);
    return m;
  }

  /* The app's own function that a call means, if its text was pasted. */
  function hasFunction(m, x) {
    const fit = m.functions.filter(f => f.name === x.name && (x.schema ? f.schema === x.schema : true));
    return fit.find(f => f.args.filter(a => a.mode !== 'out').length === x.args.length) || fit[0] || null;
  }

  MMA.sql = { hasFunction, read, tidy, tokens, statements, Cursor, SqlProblem, keyOf, findTable, lineFinder, ROLES, ACTIONS };
  if (typeof module !== 'undefined' && module.exports) module.exports = MMA;
})(typeof window !== 'undefined' ? window : globalThis);
