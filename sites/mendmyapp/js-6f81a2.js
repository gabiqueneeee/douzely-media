/* findings.js */
/* findings.js
   Step 6 of the checker, part 2: say what is wrong, in order of danger.
   Each finding has: what a person could do (one sentence), why (the exact
   lines), and corrected SQL. The answers come from grid.js; this file only
   explains them. `like this` marks code in the texts. */
(function (root) {
  'use strict';
  const MMA = root.MMA || (root.MMA = {});
  const { walk } = MMA.expr, M = MMA.mend, G = MMA.grid, R = MMA.run;
  const LEVEL = {
    1: { name: 'Open to strangers', short: 'strangers' }, 2: { name: 'Open to other users', short: 'other users' },
    3: { name: 'Broken for your users', short: 'broken' }, 4: { name: 'Weak spot', short: 'weak' }, 5: { name: 'Check this is meant', short: 'check' }
  };
  /* columns that would hurt someone if a stranger read them */
  const PRIVATE = /pr[eé]nom|t[eé]l[eé]phone|num[eé]ro|^nom$|e_?mail|courriel|phone|mobile|telephone|address|adresse|street|post_?code|zip|door|access_code|pin$|birth|dob|naissance|ssn|passport|national_id|iban|card|salary|income|health|diagnos|medical|allerg|password|mot_de_passe|token|secret|api_key|private|gender|religion|stripe|customer_id|location|latitude|longitude|^lat$|^lng$|ip_address|message|body$|content$|notes?$|full_name|last_name|amount|total|invoice/i;
  const PUBLIC_NAME = /^(products?|posts?|articles?|blog\w*|categor(y|ies)|faqs?|pages?|pricing|plans?|countr(y|ies)|cities|tags?|events?|menu\w*|testimonials?|reviews?|courses?|lessons?|walkers?|public_\w+|listings?|features?|locations?|teams?_public|settings_public)$/i;
  const FORM_NAME = /contact|lead|waitlist|wait_list|signup|sign_up|subscriber|newsletter|feedback|enquir|inquir|rsvp/i;
  const SERVER_NAME = /log|event|webhook|audit|secret|job|queue|token|stripe|migration|internal|cron/i;
  const POWER_COL = /^(user_)?(role|roles|is_admin|admin|is_staff|is_superuser|permissions?|plan|tier|subscription\w*|credits?|balance|is_premium|is_pro|is_paid|paid|is_verified|verified|approved|is_approved|account_type)$/i;
  /* Tables whose rows give people power: nobody may write their own row there. */
  const POWER_TABLE = /(^|_)(roles?|members?|memberships?|permissions?|admins?|staff|subscriptions?|payments?|credits?|entitlements?|licen[cs]es?)$/i, PEOPLE = /^(profiles?|users?|user_profiles?|accounts?)$/i;
  const PRIVATE_FILES = /doc|invoice|contract|passport|id[-_]?card|licen[cs]e|medical|vet|record|receipt|private|statement|cv|resume|upload|kyc|report|health|scan/i;

  const code = s => '`' + s + '`';
  const list = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
  const VERB = { select: 'read', insert: 'add', update: 'change', delete: 'delete' };
  const yes = c => c.s === 'yes' || c.s === 'some';
  const acts = (cells, p) => G.ACTS.filter(a => yes(cells[p][a]));
  const team = c => c.replace(/_?(id|uuid)$/i, '').replace(/_/g, ' ') || 'team';
  const cap = s => s.replace(/^./, x => x.toUpperCase());

  function say(v) { return v === null || v === undefined ? 'empty' : v === true ? 'true' : v === false ? 'false' : v instanceof R.Time ? 'a certain date' : "'" + v + "'"; }
  /* "where `status` is 'published'" */
  function onlyWhen(cell, t) {
    const o = (cell.only || []).filter(x => x.good.length); if (!o.length) return '';
    const one = d => { const c = code((d.n.t && d.n.t !== t ? d.n.t.name + '.' : '') + (d.n.c || (d.n.path || []).join('.')) + (d.n.how === 'json' ? '.' + d.n.path.join('.') : '')); if (d.n.time) return c + ' falls in a certain time'; if (typeof d.good[0] === 'number') return c + ' has certain values'; return c + (d.good.length <= 3 ? ' is ' + d.good.map(say).join(' or ') : ' has certain values'); };
    return o.slice(0, 2).map(one).join(' and ');
  }

  /* Cells for a table when only one of its loose rules exists: which rule is to blame? */
  function alone(r, t, bucket) {
    const all = t.policies, was = t.rls, out = new Map(), base = bucket ? new Map([['storage.objects.bucket_id', bucket]]) : undefined;
    t.rls = true;
    all.filter(p => p.permissive).forEach(p => { t.policies = [p].concat(all.filter(q => !q.permissive)); out.set(p, G.judge(r.w, t, undefined, base)); });
    t.policies = all; t.rls = was; return out;
  }

  function reason(m, p, w, good) {
    const x = (p.using || p.check || {}).x, y = p.check && p.check.x, out = [];
    const lit = z => z && z.k === 'lit' && z.v === true, twin = w.twins.find(q => R.ruleTrees(p).some(z => { let hit = false; walk(z, n => { if (n.s === q.s && n.e === q.e && n.k === 'op') hit = true; }); return hit; }));
    let whoOnly = false; if (x) { const txt = (p.using || p.check).text; whoOnly = /auth\.role\(\)|auth\.uid\(\)\s*\)?\s*is\s+not\s+null/i.test(txt); }
    if (twin) out.push(`Inside the brackets, ${code(m.text.slice(twin.s, twin.e))} compares a column with itself, because the inner table has a column of the same name. That is always true, so the rule only asks "is this person in any team at all?".`);
    else if (lit(x) || lit(y)) out.push('`true` means yes to every request' + (p.saysRole && !p.roles.some(q => q === 'anon' || q === 'public') ? ' from anyone who is signed in.' : '.'));
    else if (whoOnly) out.push('This only asks whether someone is signed in. It never compares that person with the owner of the row.');
    else out.push('Nothing in this rule ties the row to the person who is asking.');
    if (good) out.push(`The rule "${good.name}" is stricter, but it does not help: Postgres adds rules together and the loosest one wins.`);
    return out.join(' ');
  }

  const privateColumns = t => t.columns.filter(c => PRIVATE.test(c.name) && !/^created|^updated/.test(c.name)).map(c => c.name);
  /* Tables and buckets that everyone may read: said so by the visitor, or plainly made for showing. */
  function meant(result, opt) {
    const open = new Set(opt.open || []), closed = new Set(opt.closed || []);
    result.panels.forEach(p => {
      if (closed.has(p.key) || open.has(p.key)) return;
      if (p.kind === 'table' && p.t.rls && PUBLIC_NAME.test(p.t.name) && !privateColumns(p.t).length && p.cells.stranger.select.s === 'yes') open.add(p.key);
      if (p.kind === 'files' && p.bucket && p.bucket.public && !PRIVATE_FILES.test(p.name)) open.add(p.key);
    });
    return open;
  }

  function explain(result, options) {
    const { m, w } = result, opt = { open: meant(result, options || {}) }, out = [];
    const gives = t => !PEOPLE.test(t.name) && (POWER_TABLE.test(t.name) || result.tricks.some(k => k.t === t && k.how !== 'update'));
    const at = (s, e) => ({ s, e, line: m.lineOf(s), end: m.lineOf(Math.max(s, e - 1)), text: m.text.slice(s, e) });
    const rule = p => at(p.s, p.e);
    const add = f => { f.why = (f.why || []).filter(Boolean); f.sql = (f.sql || []).filter(Boolean); f.rank = f.rank || 5; out.push(f); return f; };
    /* replacement owner rules already promised for a table, so two findings do not repeat them */
    const made = new Map(), madeFor = k => { if (!made.has(k)) made.set(k, { acts: new Set(), dropped: new Set(), held: new Set(), limit: new Set() }); return made.get(k); };

    /* Drop these rules and give owners back what they lose. */
    function repair(t, cells, bad, solo, bucket, want) {
      const st = madeFor(bucket ? 'files:' + bucket : t.key), key = bucket ? 'files:' + bucket : t.key, sql = [], notes = [];
      bad.forEach(p => { if (!st.dropped.has(p) || bucket) { sql.push(M.drop(t, p.name)); st.dropped.add(p); } });
      const left = t.policies.filter(p => p.permissive && !st.dropped.has(p));
      const rank = c => c.s === 'yes' ? 2 : c.s === 'some' ? 1 : 0;
      const has = a => st.acts.has(a) || left.some(p => solo && solo.get(p) && rank(solo.get(p).owner[a]) >= Math.max(1, rank(cells.owner[a])));
      let missed = false; const keepRead = opt.open.has(key);
      G.ACTS.forEach(a => {
        if (!want.includes(a) && !yes(cells.owner[a]) && !(cells.owner[a].s === 'na' && yes(cells.other[a]))) return;
        if (a === 'select' && keepRead) { if (!left.some(p => solo && solo.get(p) && solo.get(p).stranger.select.s === 'yes') && !st.acts.has('public')) { st.acts.add('public'); sql.push(...M.PUBLIC_READ(t)); } return; }
        if (has(a)) return;
        if (a !== 'select' && !bucket && gives(t)) { if (!notes.length) notes.push(`Rows in \`${t.name}\` give people rights, so only your server or dashboard can write them after this.`); return; }
        const s = M.ownerPolicy(w, t, a, bucket); if (s) { sql.push(...s); st.acts.add(a); } else missed = true;
      });
      sql.push(...holdBack(t, st, bucket));
      if (missed) notes.push(keepRead ? 'No column says who owns a row, so nobody can add, change or delete from the app after this. Your dashboard and server still can.' : 'No column says who owns a row, so the rules cannot tell people apart. This SQL locks the table for the app. Add an owner column, or tell the checker that everyone may read it.');
      return { sql, notes };
    }

    /* An owner may change her row, but not the columns that give rights. */
    function holdBack(t, st, bucket) {
      if (bucket || !['insert', 'update'].some(a => st.acts.has(a))) return [];
      const held = t.columns.filter(c => POWER_COL.test(c.name)).map(c => c.name); return held.length ? rightsFix(t, held) : [];
    }
    /* Column rights are written once per table, with everything that must be held back. */
    function rightsFix(t, held, only) {
      const st = madeFor(t.key), a = only || (t.policies.some(p => p.cmd === 'insert' || p.cmd === 'all') || st.acts.has('insert') ? ['insert', 'update'] : ['update']);
      held.forEach(h => st.held.add(h)); a.forEach(x => st.limit.add(x)); return [{ rights: t }];
    }

    const privateCols = privateColumns;
    const including = (t, a) => { const c = privateCols(t).slice(0, 4); return a.includes('select') && c.length ? ', including ' + list(c.map(code)) : ''; };
    const things = (t, bucket) => bucket ? `files in ${code(bucket)}` : `rows in ${code(t.name)}`;
    const phrase = (cells, p, t, bucket) => {
      const a = acts(cells, p), full = a.filter(x => cells[p][x].s === 'yes'), use = full.length ? full : a, v = use.map(x => VERB[x]);
      if (use.length === 1 && use[0] === 'insert') return bucket ? `upload files to ${code(bucket)}` : `add rows to ${code(t.name)}`;
      return `${list(v)} ${full.length ? (bucket ? 'every file' : 'every row') : 'some ' + (bucket ? 'files' : 'rows')} in ${code(bucket || t.name)}`;
    };

    result.panels.forEach(pn => {
      const { t, cells, key } = pn, bucket = pn.kind === 'files' ? pn.name : null, open = opt.open.has(key);
      if (pn.kind === 'view') return view(pn);
      if (pn.hidden) return;
      let known = null; const solo = { get: p => (known = known || alone(result, t, bucket)).get(p) }, good = (p, a) => t.policies.find(q => q.permissive && q !== p && solo.get(q) && a.some(x => (q.cmd === x || q.cmd === 'all') && solo.get(q).owner[x].s === 'yes') && !G.ACTS.some(a => yes(solo.get(q).stranger[a]) || yes(solo.get(q).other[a])));
      const loop = G.PEOPLE.map(p => G.ACTS.map(a => cells[p][a]).find(c => c.s === 'err')).find(Boolean);
      let S = acts(cells, 'stranger'), O = acts(cells, 'other').filter(a => !S.includes(a) || (cells.other[a].s === 'yes' && cells.stranger[a].s === 'some'));
      const link = bucket && pn.bucket && pn.bucket.public;
      if (link) { S = S.filter(a => a !== 'select' || (cells.stranger.select.rule && yes({ s: cells.stranger.select.rule }))); O = O.filter(a => a !== 'select'); }

      if (open && cells.stranger.select.s === 'yes') { const said = (options && options.open && new Set(options.open).has(key)); add({ id: 'meant:' + key, level: 5, rank: 7, key, toggle: true, meant: true, title: `Everyone can read ${bucket ? 'the files in ' : ''}${code(bucket || t.name)}`, what: said ? 'You said this is meant to be public. The SQL leaves reading open.' : 'The checker takes this as meant, because it looks like something you show to everyone. If it is private, untick "Everyone may read this" and the SQL will change.', why: [], sql: [] }); }

      /* a public bucket: files have open web addresses */
      if (link && !open) {
        const sql = [`update storage.buckets set public = false where id = ${M.str(bucket)};`];
        if (!t.policies.some(p => solo.get(p) && yes(solo.get(p).owner.select))) { sql.push(...M.ownerPolicy(w, t, 'select', bucket)); madeFor(key).acts.add('select'); }
        add({ id: 'bucket:' + bucket, level: 1, rank: 3, key, toggle: true, title: `Every file in ${code(bucket)} has a public web address`, what: 'Anyone who gets or guesses the address of a file can open it, without an account. Rules on files are not asked.', why: [{ text: 'The bucket is marked public here.', at: at(pn.bucket.s, pn.bucket.e) }], sql, note: 'After this, the app must ask for a signed link each time it shows a file. Files must sit in a folder named after the user\'s id.' });
      }

      /* rules that call themselves, or name a forbidden table */
      if (loop) {
        const e = loop.err, l = e.loop, b = e.bar, p = l ? (l.first || l.rule) : b.rule, home = l && l.table ? m.tables.get(l.table) : t, mine = home.policies.find(q => q === (l && l.rule)) || p, on = home.policies.includes(mine) ? home : t;
        const id = 'loop:' + (l ? on.key + mine.name : t.key + b.table); if (out.some(f => f.id === id)) { out.find(f => f.id === id).also.push(pn.name); }
        else if (l) add({ id, also: [], level: 3, rank: 1, key: on.key, title: `The rules on ${code(on.name)} go round in a circle`, what: 'Postgres stops with "infinite recursion" and the request fails. Your users see empty screens or errors. Nothing leaks.', why: [{ text: l.fn ? `This rule calls ${code(l.fn.name + '()')}, which reads a table whose own rule calls the same function again.` : `To answer this rule, Postgres has to look into ${code(on.name)} or a table that leads back to it, which asks the same rule again.`, at: rule(mine) }],
          sql: l.fn ? [`alter function ${M.signature(l.fn)} security definer set search_path = public, pg_temp;`] : [].concat(...on.policies.map((q, i) => ({ q, i })).filter(({ q }) => R.ruleTrees(q).some(x => { let hit = false; walk(x, n => { if (R.isQuery(n) && n.q.from.length) hit = true; }); return hit; })).map(({ q, i }) => M.helper(m, on, q, i + 1))), note: 'The question moves into a small helper function that is allowed to look for itself, so the circle is broken. The rule still means the same.' });
        else { const bt = m.tables.get(b.table), byMail = b.table === 'auth.users'; add({ id, also: [], level: 3, rank: 2, key, title: `A rule on ${code(t.name)} looks into ${code(b.table)}, which the app may not read`, what: 'Postgres answers "permission denied" and the whole request fails, for everybody.', why: [{ text: byMail ? 'The table `auth.users` belongs to the sign-in system and is closed to the app.' : `The right to read ${code(bt.name)} was taken away from this kind of user.`, at: rule(b.rule) }], sql: t.policies.includes(b.rule) ? M.helper(m, t, b.rule, t.policies.indexOf(b.rule) + 1) : [] }); }
      }

      /* switched off altogether */
      if (!t.rls && S.length) {
        const st = madeFor(key), sql = [M.enable(t)], bad = t.policies.filter(p => p.permissive && G.ACTS.some(a => (yes(solo.get(p).stranger[a]) || yes(solo.get(p).other[a])) && !(a === 'select' && open)));
        const fix = repair(t, cells, bad, solo, bucket, G.ACTS); sql.push(...fix.sql); st.enabled = true;
        const none = !m.saysRules, pub = PUBLIC_NAME.test(t.name) && !privateCols(t).length && !open;
        add({ id: 'off:' + key, level: 1, rank: 1, key, toggle: true, kind: 'off', title: `Strangers can ${phrase(cells, 'stranger', t)}`, what: `Anyone can copy your app's public key out of the page and ask the database directly, without an account${including(t, S)}.`,
          why: [t.policies.length ? { text: `There ${t.policies.length === 1 ? 'is 1 rule' : `are ${t.policies.length} rules`} for this table, but the rules are switched off. No line says ${code('enable row level security')}.`, at: rule(t.policies[0]) } : { text: t.rls === false && t.rlsAt ? 'This line switches the rules off.' : `The table is created here, and no line switches rules on for it.${none ? ' Your text has no rule for any table. If it is not complete, ask for the row level security settings and policies too.' : ''}`, at: t.rlsAt ? at(t.rlsAt.s, t.rlsAt.e) : head(t) }], sql, note: fix.notes[0] || (pub ? 'If everyone may read this table, tell the checker and the SQL will change.' : null) });
        return after(pn);
      }

      /* Postgres mixes halves: "using" from one rule can pair with "with check" from another. */
      const blame = (p, a) => {
        const hit = new Set(t.policies.filter(q => q.permissive && a.some(x => yes(solo.get(q)[p][x]))));
        if (a.includes('update') && ![...hit].some(q => yes(solo.get(q)[p].update))) {
          const live = t.policies.filter(q => q.permissive && (q.cmd === 'update' || q.cmd === 'all')), keep = live.map(q => q.check);
          live.forEach(q => { q.check = { x: { k: 'lit', v: true }, text: 'true' }; }); const loose = alone(result, t, bucket); live.forEach((q, i) => { q.check = keep[i]; });
          const l = live.filter(q => yes(loose.get(q)[p].update)); (l.length ? l : live).forEach(q => hit.add(q));
        }
        return t.policies.filter(q => hit.has(q));
      };
      const row = (cell) => { const t2 = onlyWhen(cell, t); return t2 ? ` That is only for rows where ${t2}.` : ''; };

      /* strangers */
      const readOpen = S.includes('select') && open; let sActs = readOpen ? S.filter(a => a !== 'select') : S;
      const partial = sActs.includes('select') && cells.stranger.select.s === 'some' && cells.stranger.select.only && cells.stranger.select.only.length;
      if (partial) {
        const priv = privateCols(t); sActs = sActs.filter(a => a !== 'select');
        if (!open) add({ id: 'some:' + key, level: 5, rank: 5, key, toggle: true, title: `Strangers can read some rows in ${code(t.name)}`, what: `Those where ${onlyWhen(cells.stranger.select, t)}. That is normal for things you publish.${priv.length ? ` They get every column of those rows, including ${list(priv.slice(0, 4).map(code))}.` : ''}`, why: blame('stranger', ['select']).slice(0, 2).map(p => ({ text: 'This rule lets them in.', at: rule(p) })), sql: [] });
      }
      const form = sActs.length === 1 && sActs[0] === 'insert' && FORM_NAME.test(t.name) && !bucket;
      if (form) { add({ id: 'form:' + key, level: 5, rank: 6, key, title: `Strangers can add rows to ${code(t.name)}`, what: 'That is normal for a form anyone may fill in. Expect junk entries, and limit how often it can be sent.', why: blame('stranger', ['insert']).map(p => ({ text: '', at: rule(p) })), sql: [] }); sActs = []; }
      if (sActs.length) {
        const bad = blame('stranger', sActs), fix = repair(t, cells, bad, solo, bucket, sActs.filter(a => !(bucket && a !== 'select' && !yes(cells.owner[a])))), g = bad.length === 1 && good(bad[0], sActs), only = Object.assign({}, cells, { stranger: Object.fromEntries(G.ACTS.map(a => [a, sActs.includes(a) ? cells.stranger[a] : { s: 'no' }])) });
        const unread = !S.includes('select') && (S.includes('update') || S.includes('delete'));
        add({ id: 'stranger:' + key, level: 1, rank: 2, key, toggle: S.includes('select'), title: `Strangers can ${phrase(only, 'stranger', t, bucket)}`,
          what: (bucket ? (sActs.includes('insert') && sActs.length === 1 ? 'Anyone can put any file in your storage, without an account. You pay for the space and answer for the content.' : 'Anyone can reach these files without an account.') : sActs.includes('select') ? `Anyone can copy your app's public key out of the page and ask the database for all of it, without an account${including(t, sActs)}.` : sActs.length === 1 && sActs[0] === 'insert' ? 'Anyone can fill this table with anything, without an account.' : 'Anyone can damage this data without an account.') + (sActs.length === 1 ? row(cells.stranger[sActs[0]]) : '') + (unread ? ' They cannot list the rows first, which makes it harder, but the rule itself lets them.' : ''),
          why: bad.map(p => ({ text: reason(m, p, w, g), at: rule(p) })), sql: fix.sql, note: fix.notes[0] });
      }

      /* other signed-in users */
      let oActs = O.filter(a => !(a === 'select' && open));
      const oPart = oActs.includes('select') && cells.other.select.s === 'some' && (S.includes('select') || (cells.other.select.only && cells.other.select.only.length));
      if (oPart) { oActs = oActs.filter(a => a !== 'select'); if (!S.includes('select') && !open) add({ id: 'osome:' + key, level: 5, rank: 5, key, toggle: true, title: `Any signed-in person can read some rows in ${code(t.name)}`, what: `Those where ${onlyWhen(cells.other.select, t) || 'a condition is met'}. Make sure that is what you want.`, why: blame('other', ['select']).slice(0, 2).map(p => ({ text: 'This rule lets them in.', at: rule(p) })), sql: [] }); }
      if (form) oActs = oActs.filter(a => a !== 'insert');
      if (oActs.length) {
        const bad = blame('other', oActs).filter(p => !madeFor(key).dropped.has(p)), g = bad.length === 1 && good(bad[0], oActs), none = pn.owner.kind === 'none', onlyAdd = oActs.length === 1 && oActs[0] === 'insert';
        const twin = bad.find(p => w.twins.some(q => q.s >= p.s && q.e <= p.e));
        const rest = twin ? bad.filter(p => p !== twin) : bad, fix = rest.length ? repair(t, cells, rest, solo, bucket, twin ? [] : oActs.filter(a => !(bucket && !yes(cells.owner[a])))) : { sql: [], notes: [] };
        if (twin) fix.sql.unshift(...twinFix(t, twin));
        const only = Object.assign({}, cells, { other: Object.fromEntries(G.ACTS.map(a => [a, oActs.includes(a) ? cells.other[a] : { s: 'no' }])) });
        if (bad.length || !S.length) add({ id: 'other:' + key, level: 2, rank: onlyAdd ? 5 : 3, key, toggle: oActs.includes('select'), title: onlyAdd && !none && !bucket ? `Signed-in people can add rows to ${code(t.name)} in someone else's name` : `Any signed-in person can ${phrase(only, 'other', t, bucket)}`,
          what: (onlyAdd && !none ? (bucket ? 'Not only into their own folder. One person can overwrite or plant files that seem to belong to another.' : 'The database does not compare the owner column with the person who is adding.') : `Not only their own${including(t, oActs)}. Anyone can open an account and do this.`) + (oActs.length === 1 ? row(cells.other[oActs[0]]) : ''),
          why: bad.map(p => ({ text: reason(m, p, w, g), at: rule(p) })), sql: fix.sql, note: fix.notes[0] });
      }
      after(pn);
    });

    function head(t) { const e = m.text.indexOf('\n', t.s == null ? 0 : t.s); return at(t.s || 0, Math.min(t.e || 0, e === -1 ? t.e || 0 : e)); }
    function twinFix(t, p) { const twin = w.twins.filter(q => q.s >= p.s && q.e <= p.e); const fixText = c => { if (!c) return null; const ed = []; twin.filter(q => q.s >= c.s && q.e <= c.e).forEach(q => { const side = q.a.path.length === 1 ? q.a : q.b; ed.push({ s: side.s, e: side.e, to: M.id(t.name) + '.' + M.id(side.path[side.path.length - 1]) }); }); return M.swap(c.text, c.s, ed); }; return M.rewrite(t, p, fixText(p.using), fixText(p.check)); }

    /* smaller things about one table */
    function after(pn) {
      const { t, cells, key } = pn; if (pn.kind !== 'table') return dontKnow(pn);
      if (t.rls && !t.policies.length && !t.known) {
        const srv = SERVER_NAME.test(t.name), sql = []; const st = madeFor(key); G.ACTS.forEach(a => { if (a !== 'select' && gives(t)) return; const s = M.ownerPolicy(w, t, a); if (s) { sql.push(...s); st.acts.add(a); } }); sql.push(...holdBack(t, st));
        const refused = m.problems.some(p => p.kind === 'refused' && p.table === t.key);
        if (!refused) add({ id: 'empty:' + key, level: srv ? 5 : 3, rank: 4, key, title: `Nobody can reach ${code(t.name)} from the app`, what: srv ? 'Rules are on, but there is none. That is right if only your server uses this table.' : 'Rules are on, but there is none, so lists come back empty and saving fails. Nothing leaks. The app just looks broken.', why: [t.rlsAt ? { text: 'Rules are switched on here, and no rule follows for this table.', at: at(t.rlsAt.s, t.rlsAt.e) } : null], sql, note: sql.length ? (gives(t) ? `Rows in ${code(t.name)} give people rights, so this lets them read their own and nothing more.` : null) : 'No column says who owns a row, so the checker cannot write the rule for you.' });
      }
      t.policies.filter(p => p.cmd === 'insert' && !p.check).forEach(p => { const s = M.ownerPolicy(w, t, 'insert'); add({ id: 'nocheck:' + key + p.name, level: 3, rank: 5, key, title: `The rule for adding to ${code(t.name)} has no condition`, what: 'Without `with check`, Postgres refuses every new row. The form in your app fails.', why: [{ text: '', at: rule(p) }], sql: s ? [M.drop(t, p.name), ...s] : [] }); });
      if (t.rls && pn.owner.kind !== 'none' && !yes(cells.owner.select) && cells.owner.select.s === 'no') {
        const roleOk = a => t.rights.authenticated[a] && t.policies.some(p => (p.cmd === a || p.cmd === 'all') && p.permissive && R.rulesFor(t, a, 'authenticated').includes(p));
        if ((roleOk('update') || roleOk('delete')) && t.rights.authenticated.select && !out.some(f => f.key === key && f.level === 1)) { const p = t.policies.find(q => q.cmd === 'update' || q.cmd === 'delete' || q.cmd === 'all'); add({ id: 'unread:' + key, level: 3, rank: 3, key, title: `Saving in ${code(t.name)} quietly does nothing`, what: 'People have a rule for changing their rows but none for reading them. Postgres needs both, so a save finds nothing and gives no error.', why: [{ text: 'This rule exists, but no rule lets the owner read.', at: rule(p) }], sql: M.ownerPolicy(w, t, 'select') || [] }); }
      }
      const give = result.give.get(key);
      if (give && !yes(cells.other.update)) { const p = t.policies.find(q => (q.cmd === 'update' || q.cmd === 'all') && q.check); const x = M.ownerTest(w, t); if (p && x && !madeFor(key).dropped.has(p)) add({ id: 'give:' + key, level: 4, rank: give.seen ? 2 : 4, key, title: `People can change who owns a row in ${code(t.name)}`, what: `The column ${code(give.col)} can be set to somebody else, so a person can put their rows under another person's name.${give.seen ? '' : ' Today the reading rule happens to stop it. That protection is luck.'}`, why: [{ text: `${code('with check')} decides what a row may look like after the change. Here it does not ask for the same owner.`, at: rule(p) }], sql: [`alter policy "${p.name.replace(/"/g, '""')}" on ${M.full(t)}\n  with check (${x});`] }); }
      if (t.assumed) add({ id: 'assumed:' + key, level: 5, rank: 2, key, title: `Are the rules on ${code(t.name)} switched on?`, what: 'Your text has rules for this table, but not the line that switches them on. The grid takes them as on. If they are off, everything here is open.', why: [], sql: [M.enable(t)], note: 'This line is safe to run even if they are on already.' });
      power(pn); dontKnow(pn);
    }

    /* columns that give power, on a row its owner may change */
    function power(pn) {
      const { t, cells, owner, key } = pn; if (!t.rls || owner.kind !== 'direct' || !yes(cells.owner.update) || yes(cells.other.update)) return;
      if (result.tricks.some(k => k.t === t && k.kind === 'level')) return;
      const right = t.rights.authenticated.update, held = t.columns.filter(c => POWER_COL.test(c.name) && (right === true || right.includes(c.name))).map(c => c.name); if (!held.length) return;
      const strong = held.some(h => /role|admin|staff|super|permission/i.test(h)), p = t.policies.find(q => (q.cmd === 'update' || q.cmd === 'all') && q.permissive);
      add({ id: 'power:' + key, level: strong ? 2 : 4, rank: strong ? 4 : 1, key, title: `People can change their own ${list(held.map(code))} in ${code(t.name)}`, what: strong ? 'A signed-in person can give themselves more rights. The rule protects the row, not the columns in it.' : 'A signed-in person can set this to any value, for example to get something without paying. The rule protects the row, not the columns in it.', why: [p && { text: 'This rule lets people change their whole row.', at: rule(p) }], sql: rightsFix(t, held), note: 'After this, only your server or dashboard can change ' + list(held.map(code)) + '.' });
    }

    function dontKnow(pn) {
      const hits = []; ['stranger', 'other'].forEach(p => G.ACTS.forEach(a => { if (pn.cells[p][a].s === 'dk') hits.push([p, a, pn.cells[p][a].why]); })); if (!hits.length) return;
      const why = [...new Set(hits.map(h => h[2]).filter(Boolean))];
      add({ id: 'dk:' + pn.key, level: 5, rank: 3, key: pn.key, title: `The checker cannot tell who can ${list([...new Set(hits.map(h => VERB[h[1]]))])} in ${code(pn.name)}`, what: `The answer depends on ${list(why.map(x => x.replace(/([\w.]+\(\))/, '`$1`')))}. ${why.some(x => /function/.test(x)) ? 'Paste the text of that function too and check again.' : 'A person has to read this one.'}`, why: [], sql: [] });
    }

    function view(pn) {
      const { v, cells, key } = pn, S = acts(cells, 'stranger'), O = acts(cells, 'other'); if (opt.open.has(key) || v.invoker) return;
      const bases = [...(v.bag || [])].filter(x => x.startsWith('table:')).map(x => result.cells.get(x.slice(6))).filter(Boolean);
      const base = p => bases.length && bases.every(c => c[p].select.s === 'yes');
      const p = S.length && !base('stranger') ? 'stranger' : O.length && !S.length && !base('other') ? 'other' : null; if (!p) return;
      const a = acts(cells, p), cols = Object.keys(v.outs || {}).filter(c => PRIVATE.test(c)).slice(0, 4), names = [...(v.bag || [])].filter(x => x.startsWith('table:')).map(x => code(x.slice(6).replace(/^public\./, '')));
      add({ id: 'view:' + key, level: p === 'stranger' ? 1 : 2, rank: 3, key, toggle: true, title: `The view ${code(v.name)} skips the rules of ${list(names) || 'its tables'}`, what: `${p === 'stranger' ? 'Strangers' : 'All signed-in people'} can ${list(a.map(x => VERB[x]))} through it${cols.length ? ', including ' + list(cols.map(code)) : ''}, whatever the table's own rules say.`, why: [{ text: 'A view runs with the rights of its maker unless it says `security_invoker`.', at: at(v.s, v.e) }], sql: v.kind === 'matview' ? [`revoke all on ${M.id(v.schema)}.${M.id(v.name)} from anon, authenticated;`] : [`alter view ${M.id(v.schema)}.${M.id(v.name)} set (security_invoker = on);`], note: v.kind === 'matview' ? 'This kind of view stores a copy and cannot have rules, so the app loses access to it.' : 'The view then follows the rules of the tables behind it. Check the screens that use it.' });
    }

    /* drop every rule that lets people write such rows, and keep what else those rules allowed */
    function shut(k) { const c = result.cells.get(k.t.key); return repair(k.t, c, k.rules, alone(result, k.t), null, []).sql; }

    /* tricks that worked in the simulation */
    result.tricks.forEach(k => {
      const got = list(k.gains.map(g => `${list(g.acts.map(a => VERB[a]))} other people's ${code(g.t.name)}`));
      if (k.kind === 'meta') {
        const ps = []; m.tables.forEach(t => t.policies.forEach(p => { if (p.bag && p.bag.has(k.n.id)) ps.push({ t, p }); }));
        add({ id: 'meta:' + k.n.id, level: 2, rank: 1, key: ps[0] && ps[0].t.key, title: 'A rule trusts a detail that people can edit themselves', what: `Any signed-in person can write their own ${code('user_metadata')}${k.value !== null ? `, for example ${code(k.n.path[k.n.path.length - 1])} = ${say(k.value)}` : ''}, and then ${got}.`, why: ps.map(({ p }) => ({ text: '`user_metadata` belongs to the user. `app_metadata` can only be set by your server.', at: rule(p) })), sql: [].concat(...ps.map(({ t, p }) => { const f = c => c && c.text.replace(/user_metadata/g, 'app_metadata'); return M.rewrite(t, p, f(p.using), f(p.check)); })), note: 'Your server must write this detail into `app_metadata` for the people who need it. Until then nobody passes this rule.' });
      }
      if (k.kind === 'level') {
        const p = k.rules[0];
        add({ id: 'level:' + k.t.key + k.n.c, level: 2, rank: 1, key: k.t.key, title: `Any signed-in person can give themselves ${code(k.n.c)} = ${say(k.value)}`, what: `They ${k.how === 'update' ? 'change their own row' : 'add a row for themselves'} in ${code(k.t.name)}. After that they can ${got}. The checker tried it and it worked.`, why: [p ? { text: `This rule checks whose row it is, but not what is written in ${code(k.n.c)}.`, at: rule(p) } : { text: 'Rules are switched off for this table.', at: head(k.t) }],
          sql: k.how === 'update' || k.how === 'first' ? rightsFix(k.t, [k.n.c]) : shut(k), note: k.how === 'update' || k.how === 'first' ? `After this, only your server or dashboard can change ${code(k.n.c)}.` : 'After this, only your server or dashboard can hand out roles.' });
      }
      if (k.kind === 'team') {
        const p = k.rules[0];
        add({ id: 'team:' + k.t.key + k.n.c, level: 2, rank: 2, key: k.t.key, title: `Any signed-in person can add themselves to someone else's ${team(k.n.c)}`, what: `They ${k.how === 'update' ? 'change' : 'add'} a row in ${code(k.t.name)} with their own id and the other person's ${code(k.n.c)}. After that they can ${got}. The checker tried it and it worked.`, why: [p ? { text: 'This rule asks "is it your own row?". It does not ask whether you were invited.', at: rule(p) } : { text: 'Rules are switched off for this table.', at: head(k.t) }],
          sql: k.how === 'update' || k.how === 'first' ? rightsFix(k.t, [k.n.c]) : shut(k), note: 'After this, only your server or dashboard can add people. If your app lets people join by invitation, that step needs a small server function that checks the invitation.' });
      }
    });

    /* functions that run as their owner */
    m.functions.filter(f => f.definer).forEach(f => {
      const here = [{ text: '', at: at(f.s, f.e) }], name = code(f.name + '()'), trigger = f.returns && /trigger/.test(f.returns.name), asks = /auth\s*\.\s*(uid|jwt|role|email)|current_setting/i.test(f.body), yesno = f.returns && /^bool/.test(f.returns.name) && !f.returns.setof;
      const hits = [...m.tables.values()].filter(t => t.schema === 'public' && new RegExp('\\b(from|join|into|update)\\s+(only\\s+)?("?public"?\\.)?"?' + t.name.replace(/[^\w]/g, '\\$&') + '"?\\b', 'i').test(f.body)), writes = /\b(insert\s+into|update\s+[\w."]+\s+set|delete\s+from)\b/i.test(f.body);
      if (f.exposed && !trigger && !asks && !(yesno && !writes) && hits.length && (f.callers.anon || f.callers.authenticated)) {
        const s = f.callers.anon;
        add({ id: 'definer:' + f.key + f.signature, level: s ? 1 : 2, rank: 4, title: `${s ? 'Strangers' : 'All signed-in people'} can run ${name}, which skips every rule`, what: `It runs with the owner's rights and ${writes ? 'changes' : 'reads'} ${list(hits.map(t => code(t.name)))} without asking who is calling.`, why: [{ text: '`security definer` means: run as the owner. Any function in the public schema can be called from outside.', at: at(f.s, f.e) }], sql: [`revoke execute on function ${M.signature(f)} from public, anon, authenticated;`], note: 'After this, only your server can run it. If signed-in people need it, it must check who is asking first.' });
      }
      if (f.searchPath == null) add({ id: 'path:' + f.key + f.signature, level: 4, rank: 6, title: `${name} does not say where to look for its tables`, what: 'It runs with the owner\'s rights but takes the search order from the caller. Someone who can create objects in your database could make it use theirs.', why: here.map(h => ({ text: 'There is no `set search_path` here.', at: h.at })), sql: [`alter function ${M.signature(f)} set search_path = public, pg_temp;`] });
    });

    /* rules that Postgres refused */
    m.problems.filter(p => p.kind === 'refused').forEach(p => {
      const t = m.tables.get(p.table), q = p.policy, fixCheck = q.cmd === 'insert' ? { u: null, c: (q.check || q.using).text } : { u: (q.using || q.check).text, c: null };
      add({ id: 'refused:' + p.s, level: 3, rank: 2, key: p.table, title: `Your database refused the rule "${q.name}" on ${code(t.name)}`, what: p.why, why: [{ text: '', at: at(p.s, p.e) }], sql: /^\(*true\)*$/i.test(fixCheck.c || fixCheck.u) ? (M.ownerPolicy(w, t, q.cmd === 'insert' ? 'insert' : q.cmd) || []) : M.rewrite(t, q, fixCheck.u, fixCheck.c) });
    });

    out.sort((a, b) => a.level - b.level || a.rank - b.rank || (a.why[0] && b.why[0] && a.why[0].at && b.why[0].at ? a.why[0].at.s - b.why[0].at.s : 0));
    out.forEach(f => { f.sql = [].concat(...f.sql.map(x => { if (typeof x === 'string') return [x]; const st = madeFor(x.rights.key); return M.columnRights(x.rights, ['insert', 'update'].filter(a => st.limit.has(a)), [...st.held]); })); });
    return out;
  }

  /* One file with every correction, each piece once. Items grouped by finding, in order. */
  function script(result, found, date) {
    let seen = new Set(), round = 0, count = 0; const out = ['-- Corrected SQL, written by the MendMyApp checker' + (date ? ', ' + date : ''), '-- Read it before you run it. Try it on a copy of your database first.', '-- It keeps your own rules that are right and replaces only the ones named here.', '', 'begin;', ''];
    found.filter(f => f.sql.length).sort((a, b) => (a.round || 0) - (b.round || 0)).forEach(f => {
      if ((f.round || 0) !== round) { round = f.round; seen = new Set(); }        /* a later round may undo an earlier line */
      /* a drop or a revoke belongs to the line that follows it: skip a pair only when both were written already */
      const lines = f.sql.filter((s, k) => { if (f.sql[k + 1] && ((/^drop policy/.test(s) && /^create policy/.test(f.sql[k + 1])) || (/^revoke/.test(s) && /^grant/.test(f.sql[k + 1])))) return !seen.has(f.sql[k + 1]); return !seen.has(s); });
      if (!lines.length) return; lines.forEach(s => seen.add(s)); count += lines.length;
      out.push(`-- ${f.title.replace(/`/g, '')}`); if (f.note) wrap('Note: ' + f.note.replace(/`/g, '')).forEach(l => out.push('-- ' + l)); out.push(...lines, '');
    });
    out.push('commit;', ''); return count ? out.join('\n') : '';
  }
  function wrap(t) { const o = []; let l = ''; t.split(' ').forEach(x => { if ((l + ' ' + x).length > 86) { o.push(l); l = x; } else l = l ? l + ' ' + x : x; }); if (l) o.push(l); return o; }

  /* Everything at once: grid, findings, SQL, and the grid after running that SQL. */
  function full(text, options) {
    const base = MMA.sql.tidy(text), now = MMA.check(text), found = explain(now, options), date = options && options.date;
    let sql = script(now, found, date), then = sql ? MMA.check(base + '\n;\n' + sql) : now;
    /* Some holes hide behind an error. Look again after the correction, at most five times. */
    for (let i = 0; i < 5 && sql; i++) {
      const more = explain(then, options).filter(f => f.level <= 3 && f.sql.length); if (!more.length) break;
      more.forEach(f => { f.later = true; f.round = i + 1; f.again = found.some(g => g.title === f.title); f.id += ':later' + i; f.why.forEach(w => { if (w.at && w.at.s >= base.length) w.at.line = null; }); found.push(f); });
      sql = script(now, found, date); then = MMA.check(base + '\n;\n' + sql);
    }
    found.sort((a, b) => a.level - b.level || a.rank - b.rank || (a.later ? 1 : 0) - (b.later ? 1 : 0));
    return { now, found, sql, then, open: meant(now, options || {}) };
  }

  MMA.LEVEL = LEVEL; MMA.privateColumns = privateColumns; MMA.explain = explain; MMA.script = script; MMA.full = full; MMA.onlyWhen = onlyWhen; MMA.cap = cap; MMA.PRIVATE = PRIVATE;
  if (typeof module !== 'undefined' && module.exports) module.exports = MMA;
})(typeof window !== 'undefined' ? window : globalThis);
;
/* samples.js */
/* samples.js
   Three invented apps and one piece of invented front-end code.
   Nothing here belongs to a real person or company. */
(function (root) {
  'use strict';
  const MMA = root.MMA || (root.MMA = {});

  const walks = `-- Dog-walking app (invented). Written the way an AI app builder writes it.

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  phone text,
  role text not null default 'customer'
);
alter table public.profiles enable row level security;

create policy "Users can view own profile" on public.profiles
  for select using (auth.uid() = id);
create policy "Users can update own profile" on public.profiles
  for update using (auth.uid() = id);

create table public.bookings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id),
  dog_name text not null,
  address text not null,
  door_code text,
  walk_on date not null,
  status text not null default 'requested'
);
alter table public.bookings enable row level security;

create policy "Users can view own bookings" on public.bookings
  for select using (auth.uid() = user_id);
create policy "Enable read access for all users" on public.bookings
  for select using (true);
create policy "Users can create bookings" on public.bookings
  for insert to authenticated with check (true);
create policy "Users can update own bookings" on public.bookings
  for update using (auth.uid() = user_id);
create policy "Admins manage all bookings" on public.bookings
  for all using (
    exists (
      select 1 from public.profiles
      where profiles.id = auth.uid() and profiles.role = 'admin'
    )
  );

create table public.messages (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references public.bookings (id),
  sender_id uuid not null references auth.users (id),
  body text not null,
  created_at timestamptz not null default now()
);

create table public.walkers (
  id uuid primary key default gen_random_uuid(),
  display_name text not null,
  area text not null,
  price_per_walk numeric not null
);
alter table public.walkers enable row level security;

create policy "Anyone can see walkers" on public.walkers
  for select using (true);

insert into storage.buckets (id, name, public)
values ('vet-records', 'vet-records', true);

create policy "Owners upload vet records" on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'vet-records'
    and (storage.foldername(name))[1] = auth.uid()::text
  );
`;

  const invoices = `-- Invoice tool for small teams (invented).

create table public.teams (
  id uuid primary key default gen_random_uuid(),
  name text not null
);
create table public.members (
  team_id uuid not null references public.teams (id),
  user_id uuid not null references auth.users (id),
  role text not null default 'member',
  primary key (team_id, user_id)
);
create table public.invoices (
  id uuid primary key default gen_random_uuid(),
  team_id uuid not null references public.teams (id),
  client_name text not null,
  client_email text,
  total numeric not null,
  status text not null default 'draft'
);
create table public.settings (
  id uuid primary key default gen_random_uuid(),
  team_id uuid not null references public.teams (id),
  bank_iban text
);

alter table public.teams enable row level security;
alter table public.members enable row level security;
alter table public.invoices enable row level security;
alter table public.settings enable row level security;

create policy "Members see their team" on public.teams
  for select to authenticated using (
    exists (select 1 from public.members m
            where m.team_id = teams.id and m.user_id = auth.uid())
  );

create policy "See own membership" on public.members
  for select to authenticated using (user_id = auth.uid());
create policy "Join a team" on public.members
  for insert to authenticated with check (user_id = auth.uid());

-- Looks right. It is not: team_id inside the brackets means members.team_id.
create policy "Members see team invoices" on public.invoices
  for select to authenticated using (
    exists (select 1 from public.members
            where members.team_id = team_id and members.user_id = auth.uid())
  );
create policy "Signed in users edit invoices" on public.invoices
  for update using (auth.role() = 'authenticated');

create policy "Admins see settings" on public.settings
  for select to authenticated using (
    (auth.jwt() -> 'user_metadata' ->> 'role') = 'admin'
  );

create function public.team_totals()
returns table (team_id uuid, total numeric)
language sql security definer
as $$
  select team_id, sum(total) from public.invoices group by team_id;
$$;
`;

  const course = `-- Course notes app (invented). Mostly done right.

create table public.courses (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  summary text
);
alter table public.courses enable row level security;
create policy "Everyone can read courses" on public.courses
  for select to anon, authenticated using (true);

create table public.notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id),
  course_id uuid not null references public.courses (id),
  body text not null
);
alter table public.notes enable row level security;
create policy "Read own notes" on public.notes
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Add own notes" on public.notes
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Change own notes" on public.notes
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
create policy "Delete own notes" on public.notes
  for delete to authenticated using ((select auth.uid()) = user_id);

create table public.progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id),
  course_id uuid not null references public.courses (id),
  done_lessons int not null default 0
);
alter table public.progress enable row level security;
`;

  /* Fake keys, put together here so that no key-like text is stored in a file.
     The localStorage line below is sample text, never run, so there is nothing to catch. */
  const b64 = o => btoa(JSON.stringify(o)).replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_');
  const token = role => [b64({ alg: 'none' }), b64({ role }), 'sample'].join('.');
  function frontend() {
    return `// Front-end code of the invented dog-walking app
import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  "https://sample-project.example.com",
  "${token('anon')}"
);

// "Temporary" client for the admin page
const admin = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  "${token('service_role')}"
);

const stripe = loadStripe("${['pk', 'live', 'SAMPLE0000'].join('_')}");
const pay = { key: "${['sk', 'live', 'SAMPLE0000'].join('_')}" };

if (localStorage.getItem("isAdmin") === "true") {
  showAllBookings();
}
`;
  }

  MMA.samples = {
    list: [
      { id: 'walks', name: 'Dog-walking app', about: 'Several doors open', sql: walks },
      { id: 'invoices', name: 'Invoice tool for teams', about: 'Looks right, is not', sql: invoices },
      { id: 'course', name: 'Course notes app', about: 'Mostly right', sql: course }
    ],
    frontend,
    /* what the two phones show */
    people: {
      ana: { dog_name: 'Biscuit', address: '14 Example Street, flat 3B', door_code: '4417', walk_on: 'Mon 08:30', status: 'requested' },
      ben: { dog_name: 'Pickle', address: '3 Sample Road', door_code: '9052', walk_on: 'Tue 17:00', status: 'requested' }
    }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = MMA;
})(typeof window !== 'undefined' ? window : globalThis);
;
/* common.js */
/* common.js: small helpers used by the public page and the tool. */
(function () {
  'use strict';
  const MMA = window.MMA || (window.MMA = {});
  const $ = (s, el) => (el || document).querySelector(s), $$ = (s, el) => [...(el || document).querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  /* plain text where `x` marks code */
  const rich = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>');
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  function say(text) { const l = $('#live'); if (l) { l.textContent = ''; setTimeout(() => { l.textContent = text; }, 40); } }
  async function copy(text, btn, done) {
    let ok = false;
    try { await navigator.clipboard.writeText(text); ok = true; } catch (e) {
      const t = document.createElement('textarea'); t.value = text; t.style.cssText = 'position:fixed;top:0;left:0;opacity:0'; document.body.appendChild(t); t.select();
      try { ok = document.execCommand('copy'); } catch (x) { ok = false; } t.remove();
    }
    say(ok ? 'Copied' : 'Copying is blocked here. Select the text and copy it by hand.');
    if (btn) { const old = btn.dataset.old || btn.textContent; btn.dataset.old = old; btn.textContent = ok ? (done || 'Copied') : 'Could not copy'; clearTimeout(btn._t); btn._t = setTimeout(() => { btn.textContent = old; }, 1800); }
    return ok;
  }
  function save(name, text, type) {
    const a = document.createElement('a'), u = URL.createObjectURL(new Blob([text], { type: type || 'text/plain;charset=utf-8' }));
    a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); say('Downloaded ' + name);
  }

  /* The address is put together here so that robots do not collect it. */
  const address = () => ['gleplingardquenette', ['gmail', 'com'].join('.')].join(String.fromCharCode(64));
  const mail = (subject, body) => 'mailto:' + address() + '?subject=' + encodeURIComponent(subject) + (body ? '&body=' + encodeURIComponent(body) : '');
  function wireContact(el) {
    $$('[data-mail]', el).forEach(a => { a.href = mail(a.dataset.mail, a.dataset.body); });
    $$('[data-copy-mail]', el).forEach(b => { b.onclick = () => copy(address(), b, 'Address copied'); });
  }

  /* three kinds of people: unknown (dashed), known (outline), owner (solid) */
  const person = kind => `<svg class="who" viewBox="0 0 22 24" aria-hidden="true"><g fill="${kind === 'owner' ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"${kind === 'stranger' ? ' stroke-dasharray="3 2.4"' : ''}><circle cx="11" cy="7" r="5"/><path d="M 2 22 C 2 15 6 14 11 14 C 16 14 20 15 20 22 Z"/></g></svg>`;

  MMA.ui = { $, $$, esc, rich, still, say, copy, save, address, mail, wireContact, person };
  document.addEventListener('DOMContentLoaded', () => wireContact(document));
})();
;