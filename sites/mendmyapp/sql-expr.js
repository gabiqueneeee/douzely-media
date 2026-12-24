/* sql-expr.js
   Step 2 of the checker: read the conditions inside rules.
   Turns  auth.uid() = user_id  or  exists (select ...)  into a small tree that
   sql-run.js can work out. Follows the operator order of Postgres.
   Every node keeps its place in the text (s = start, e = end). */
(function (root) {
  'use strict';
  const MMA = root.MMA || (root.MMA = {});
  const problem = (msg, at) => { throw new MMA.sql.SqlProblem(msg, at); };

  /* How tightly each operator holds, from loose to tight. */
  const OR = 1, AND = 2, NOT = 3, IS = 4, COMPARE = 5, LIKE = 6, OTHER = 7, ADD = 8, TIMES = 9, POWER = 10, ZONE = 11, SIGN = 13;
  const COMPARES = ['=', '<>', '<', '>', '<=', '>='];
  const OTHERS = ['||', '->', '->>', '#>', '#>>', '@>', '<@', '?', '?|', '?&', '&&', '~', '~*', '!~', '!~*', '~~', '~~*', '!~~', '!~~*', '|', '&', '#', '<<', '>>', '@@', '#-'];
  /* Words that end an expression or a table name inside a query. */
  const STOP = new Set(['from', 'where', 'group', 'having', 'order', 'limit', 'offset', 'fetch', 'for', 'window', 'union', 'intersect', 'except', 'on', 'using', 'join', 'inner', 'left', 'right', 'full', 'cross', 'natural', 'as', 'and', 'or', 'then', 'when', 'else', 'end', 'returning', 'into', 'tablesample', 'with', 'asc', 'desc', 'nulls', 'set', 'is', 'in', 'not', 'like', 'ilike', 'between', 'similar', 'collate', 'at', 'isnull', 'notnull']);

  const lastEnd = c => c.k[c.i - 1].e;

  function parse(c, min) {
    min = min || 0;
    let x = prefix(c);
    for (;;) {
      const k = c.peek(), s = x.s;
      if (k.t === 'id') {
        if (k.v === 'or' && OR > min) { c.i++; const b = parse(c, OR); x = { k: 'or', a: x, b, s, e: b.e }; continue; }
        if (k.v === 'and' && AND > min) { c.i++; const b = parse(c, AND); x = { k: 'and', a: x, b, s, e: b.e }; continue; }
        if (k.v === 'is' && IS > min) { x = isTest(c, x); continue; }
        if ((k.v === 'isnull' || k.v === 'notnull') && IS > min) { c.i++; x = { k: 'is', x, what: 'null', not: k.v === 'notnull', s, e: k.e }; continue; }
        const not = k.v === 'not' && ['in', 'like', 'ilike', 'between', 'similar'].includes(c.peek(1).v) ? 1 : 0, w = c.peek(not).v;
        if (LIKE > min && (not || k.v !== 'not') && c.peek(not).t === 'id') {
          if (w === 'in') { c.i += not + 1; x = inList(c, x, !!not); continue; }
          if (w === 'like' || w === 'ilike' || (w === 'similar' && c.peek(not + 1).v === 'to')) {
            c.i += not + (w === 'similar' ? 2 : 1);
            const m = many(c); if (m) { x = Object.assign({ k: 'many', op: w === 'like' ? '~~' : '~~*', a: x, s, e: lastEnd(c) }, m); if (not) x = { k: 'not', x, s, e: x.e }; continue; }
            const pat = parse(c, LIKE); let esc = null; if (c.eat('escape')) esc = parse(c, LIKE);
            x = { k: 'like', x, pat, not: !!not, ci: w === 'ilike', similar: w === 'similar', esc, s, e: lastEnd(c) }; continue;
          }
          if (w === 'between') { c.i += not + 1; const sym = c.eat('symmetric'); const lo = parse(c, LIKE); c.need('and'); const hi = parse(c, LIKE); x = { k: 'between', x, lo, hi, not: !!not, sym, s, e: hi.e }; continue; }
        }
        if (k.v === 'at' && c.peek(1).v === 'time' && ZONE > min) { c.i += 3; const z = parse(c, ZONE); x = { k: 'zone', x, z, s, e: z.e }; continue; }
        if (k.v === 'collate') { c.i++; c.name(); x.e = lastEnd(c); continue; }
        return x;
      }
      if (k.t !== 'op') return x;
      if (k.v === '::') { c.i++; const type = c.type(); x = { k: 'cast', x, type, s, e: type.e }; continue; }
      if (k.v === '[') {
        c.i++; let i = null, slice = false;
        if (!c.op(':')) i = parse(c);
        if (c.eatOp(':')) { slice = true; if (!c.op(']')) i = { lo: i, hi: parse(c) }; else i = { lo: i, hi: null }; }
        c.needOp(']'); x = { k: slice ? 'slice' : 'index', x, i, s, e: lastEnd(c) }; continue;
      }
      if (k.v === '.' && c.isName(1) && x.k !== 'col') { c.i++; const f = c.word(); x = { k: 'field', x, f, s, e: lastEnd(c) }; continue; }
      const level = COMPARES.includes(k.v) ? COMPARE : OTHERS.includes(k.v) ? OTHER : k.v === '+' || k.v === '-' ? ADD : k.v === '*' || k.v === '/' || k.v === '%' ? TIMES : k.v === '^' ? POWER : 0;
      if (!level || level <= min) return x;
      c.i++;
      const m = many(c);
      if (m) { x = Object.assign({ k: 'many', op: k.v, a: x, s, e: lastEnd(c) }, m); continue; }
      const b = parse(c, level);
      x = { k: 'op', op: k.v, a: x, b, s, e: b.e };
    }
  }

  /* any (...) / all (...) after an operator */
  function many(c) {
    if (!(c.any('any', 'some', 'all') && c.op('(', 1))) return null;
    const every = c.next().v === 'all'; c.i++;
    c.i--; const q = tryQuery(c); if (q) return { every, q };
    c.i++; const list = parse(c); c.needOp(')');
    return { every, list };
  }

  function isTest(c, x) {
    const s = x.s; c.i++; const not = c.eat('not');
    if (c.eat('distinct', 'from')) { const b = parse(c, IS); return { k: 'distinct', a: x, b, not, s, e: b.e }; }
    const w = c.word();
    if (!['null', 'true', 'false', 'unknown', 'json', 'document', 'normalized'].includes(w)) problem(`"is ${w}" is not something Postgres knows`, lastEnd(c));
    return { k: 'is', x, what: w === 'unknown' ? 'null' : w, not, s, e: lastEnd(c) };
  }

  function inList(c, x, not) {
    if (!c.op('(')) c.fail('expected "("');
    const q = tryQuery(c); if (q) return { k: 'inq', x, q, not, s: x.s, e: lastEnd(c) };
    c.i++; const list = []; do list.push(parse(c)); while (c.eatOp(',')); c.needOp(')');
    return { k: 'in', x, list, not, s: x.s, e: lastEnd(c) };
  }

  /* does a query start here, possibly behind extra brackets? */
  function startsQuery(c) { let n = 0; while (c.op('(', n)) n++; const k = c.peek(n); return k.t === 'id' && (k.v === 'select' || k.v === 'with' || (k.v === 'values' && c.op('(', n + 1))); }

  /* ( select ... ), or null when the brackets turn out to hold a condition,
     as in ((select auth.uid()) = user_id). The cursor stands on "(". */
  function tryQuery(c) {
    if (!startsQuery(c)) return null;
    const at = c.i;
    try { c.i++; const q = parseSelect(c); c.needOp(')'); return q; }
    catch (e) { if (!c.op('(', at + 1 - c.i) || !(e instanceof MMA.sql.SqlProblem)) throw e; c.i = at; return null; }
  }

  function prefix(c) {
    const k = c.peek(), s = k.s;
    if (k.t === 'end') c.fail('expected a condition');
    if (k.t === 'num') { c.i++; return { k: 'lit', v: k.v, s, e: k.e }; }
    if (k.t === 'str') { c.i++; return { k: 'lit', v: k.v, s, e: k.e }; }
    if (k.t === 'param') { c.i++; return { k: 'param', n: Number(k.v.slice(1)), s, e: k.e }; }
    if (k.t === 'op') {
      if (k.v === '-' || k.v === '+') { c.i++; const x = parse(c, SIGN); return k.v === '-' ? { k: 'neg', x, s, e: x.e } : x; }
      if (k.v === '(') {
        const q = tryQuery(c);
        if (q) return { k: 'query', q, s, e: lastEnd(c) };
        c.i++; const x = parse(c);
        if (c.op(',')) { const items = [x]; while (c.eatOp(',')) items.push(parse(c)); c.needOp(')'); return { k: 'row', items, s, e: lastEnd(c) }; }
        c.needOp(')'); return Object.assign({}, x, { s, e: lastEnd(c), wrapped: true });
      }
      if (k.v === '*') { c.i++; return { k: 'star', s, e: k.e }; }
      c.fail('expected a condition');
    }
    if (k.t === 'bad') c.fail('there is a sign here that SQL does not use');
    if (k.t === 'id') {
      const w = k.v, call = c.op('(', 1);
      if (w === 'not') { c.i++; const x = parse(c, NOT - 0.5); return { k: 'not', x, s, e: x.e }; }
      if (w === 'null' || w === 'true' || w === 'false') { c.i++; return { k: 'lit', v: w === 'null' ? null : w === 'true', s, e: k.e }; }
      if (w === 'exists' && call) { c.i += 2; const q = parseSelect(c); c.needOp(')'); return { k: 'exists', q, s, e: lastEnd(c) }; }
      if (w === 'case') return caseOf(c, s);
      if (w === 'cast' && call) { c.i += 2; const x = parse(c); c.need('as'); const type = c.type(); c.needOp(')'); return { k: 'cast', x, type, s, e: lastEnd(c) }; }
      if (w === 'array') {
        if (c.op('[', 1)) { c.i++; return arrayOf(c, s); }
        if (call) { c.i += 2; const q = parseSelect(c); c.needOp(')'); return { k: 'arrayq', q, s, e: lastEnd(c) }; }
      }
      if (w === 'row' && call) { c.i += 2; const items = []; if (!c.op(')')) do items.push(parse(c)); while (c.eatOp(',')); c.needOp(')'); return { k: 'row', items, s, e: lastEnd(c) }; }
      if (['date', 'timestamp', 'timestamptz', 'time', 'interval', 'uuid', 'text', 'json', 'jsonb'].includes(w) && c.peek(1).t === 'str') {
        c.i++; const v = c.next(); if (w === 'interval') while (c.any('year', 'month', 'day', 'hour', 'minute', 'second', 'to')) c.i++;
        return { k: 'cast', x: { k: 'lit', v: v.v, s: v.s, e: v.e }, type: { name: w, array: false }, s, e: lastEnd(c) };
      }
      if (w === 'extract' && call) { c.i += 2; const f = c.next().v; c.need('from'); const x = parse(c); c.needOp(')'); return { k: 'fn', name: 'date_part', schema: null, args: [{ k: 'lit', v: f, s, e: s }, x], s, e: lastEnd(c) }; }
      if (w === 'position' && call) { c.i += 2; const a = parse(c, LIKE); c.need('in'); const b = parse(c); c.needOp(')'); return { k: 'fn', name: 'strpos', schema: null, args: [b, a], s, e: lastEnd(c) }; }
      if (w === 'substring' && call) {
        c.i += 2; const args = [parse(c)];
        if (c.eat('from')) { args.push(parse(c)); if (c.eat('for')) args.push(parse(c)); } else if (c.eat('for')) args.push({ k: 'lit', v: 1, s, e: s }, parse(c)); else while (c.eatOp(',')) args.push(parse(c));
        c.needOp(')'); return { k: 'fn', name: 'substring', schema: null, args, s, e: lastEnd(c) };
      }
      if (w === 'trim' && call) {
        c.i += 2; let side = 'btrim', set = null; if (c.eat('leading')) side = 'ltrim'; else if (c.eat('trailing')) side = 'rtrim'; else c.eat('both');
        let x = c.eat('from') ? parse(c) : parse(c); if (c.eat('from')) { set = x; x = parse(c); }
        c.needOp(')'); return { k: 'fn', name: side, schema: null, args: set ? [x, set] : [x], s, e: lastEnd(c) };
      }
      if (['current_user', 'session_user', 'current_role', 'user', 'current_date', 'current_timestamp', 'localtimestamp', 'current_time', 'localtime', 'current_schema'].includes(w) && !c.op('.', 1)) {
        c.i++; if (c.op('(')) c.skipGroup(); return { k: 'fn', name: w, schema: null, args: [], s, e: lastEnd(c) };
      }
      if (STOP.has(w)) c.fail('expected a condition');
    }
    /* a name: column, table.column or function call */
    const path = [c.word()], quoted = [k.t === 'qid'];
    while (c.op('.') && (c.isName(1) || c.op('*', 1))) { c.i++; if (c.eatOp('*')) return { k: 'star', of: path[path.length - 1], s, e: lastEnd(c) }; quoted.push(c.peek().t === 'qid'); path.push(c.word()); }
    if (c.op('(')) return callOf(c, path, s);
    return { k: 'col', path, quoted, s, e: lastEnd(c) };
  }

  function arrayOf(c, s) {
    c.needOp('['); const items = [];
    while (!c.op(']')) { items.push(c.op('[') ? arrayOf(c, c.peek().s) : parse(c)); if (!c.eatOp(',')) break; }
    c.needOp(']'); return { k: 'array', items, s, e: lastEnd(c) };
  }

  function caseOf(c, s) {
    c.i++; const arg = c.is('when') ? null : parse(c), whens = []; let other = null;
    while (c.eat('when')) { const w = parse(c); c.need('then'); whens.push({ w, t: parse(c) }); }
    if (c.eat('else')) other = parse(c);
    c.need('end'); return { k: 'case', arg, whens, other, s, e: lastEnd(c) };
  }

  function callOf(c, path, s) {
    c.i++; const f = { k: 'fn', name: path[path.length - 1], schema: path.length > 1 ? path[path.length - 2] : null, args: [], s };
    if (c.eat('distinct')) f.distinct = true; else c.eat('all');
    while (!c.done() && !c.op(')')) {
      if (c.is('order', 'by')) { c.skipItem(); while (c.eatOp(',')) c.skipItem(); break; }
      c.eat('variadic');
      if (c.isName() && (c.op('=>', 1) || c.op(':=', 1))) { const n = c.word(); c.i++; const x = parse(c); x.arg = n; f.args.push(x); }
      else f.args.push(parse(c));
      if (!c.eatOp(',')) { if (c.is('order', 'by')) continue; break; }
    }
    c.needOp(')');
    if (c.eat('within', 'group')) { c.skipGroup(); f.window = true; }
    if (c.is('filter') && c.op('(', 1)) { c.i += 2; c.need('where'); f.filter = parse(c); c.needOp(')'); }
    if (c.is('over') && (c.op('(', 1) || c.isName(1))) { c.i++; if (c.op('(')) c.skipGroup(); else c.i++; f.window = true; }
    f.e = lastEnd(c); return f;
  }

  /* ------------------------------------------------------------------ */
  /* Queries                                                              */
  /* ------------------------------------------------------------------ */
  function parseSelect(c) {
    const s = c.peek().s, q = { k: 'select', ctes: [], sets: [], s };
    if (c.eat('with')) {
      c.eat('recursive');
      do {
        const w = { name: c.word(), cols: null };
        if (c.op('(')) { c.i++; w.cols = []; while (!c.done() && !c.eatOp(')')) { if (c.isName()) w.cols.push(c.word()); else c.i++; } }
        c.need('as'); if (c.eat('not')) c.need('materialized'); else c.eat('materialized');
        c.needOp('('); w.q = parseSelect(c); c.needOp(')'); q.ctes.push(w);
      } while (c.eatOp(','));
    }
    Object.assign(q, core(c));
    while (c.any('union', 'intersect', 'except')) { const kind = c.next().v, all = c.eat('all'); c.eat('distinct'); q.sets.push({ kind, all, q: core(c) }); }
    if (c.eat('order', 'by')) { q.order = true; do { parse(c); c.eat('asc'); c.eat('desc'); if (c.eat('nulls')) c.i++; if (c.eat('using')) c.i++; } while (c.eatOp(',')); }
    for (;;) {
      if (c.eat('limit')) { if (c.eat('all')) continue; q.limit = parse(c); continue; }
      if (c.eat('offset')) { q.offset = parse(c); c.eat('rows'); c.eat('row'); continue; }
      if (c.eat('fetch')) { c.i++; q.limit = c.any('row', 'rows') ? { k: 'lit', v: 1 } : parse(c); while (c.any('row', 'rows', 'only', 'with', 'ties')) c.i++; continue; }
      if (c.eat('for')) { while (c.any('no', 'key', 'update', 'share', 'of', 'nowait', 'skip', 'locked')) c.i++; continue; }
      break;
    }
    q.e = lastEnd(c); return q;
  }

  function core(c) {
    if (c.eatOp('(')) { const q = parseSelect(c); c.needOp(')'); return q; }
    if (c.eat('values')) { const rows = []; do { c.needOp('('); const r = []; do r.push(parse(c)); while (c.eatOp(',')); c.needOp(')'); rows.push(r); } while (c.eatOp(',')); return { items: [], from: [], values: rows }; }
    c.need('select');
    const q = { items: [], from: [], where: null, group: null, having: null, distinct: false };
    if (c.eat('distinct')) { q.distinct = true; if (c.eat('on')) c.skipGroup(); } else c.eat('all');
    if (!c.done() && !c.any('from', 'where', 'union', 'limit') && !c.op(')')) do {
      const x = parse(c); let as = null;
      if (c.eat('as')) as = c.word(); else if (c.isName() && !(c.peek().t === 'id' && STOP.has(c.peek().v))) as = c.word();
      q.items.push({ x, as });
    } while (c.eatOp(','));
    if (c.eat('into')) { c.eat('strict'); q.into = []; do q.into.push(c.word()); while (c.eatOp(',')); }
    if (c.eat('from')) do q.from.push(source(c)); while (c.eatOp(','));
    if (c.eat('where')) q.where = parse(c);
    if (c.eat('group', 'by')) { q.group = []; do { if (c.any('rollup', 'cube') && c.op('(', 1)) { c.i++; c.skipGroup(); q.odd = true; } else q.group.push(parse(c)); } while (c.eatOp(',')); }
    if (c.eat('having')) q.having = parse(c);
    if (c.eat('window')) { q.odd = true; while (!c.done() && !c.any('order', 'limit', 'union') && !c.op(')')) { if (c.op('(')) c.skipGroup(); else c.i++; } }
    return q;
  }

  function alias(c, f) {
    if (c.eat('as')) f.alias = c.word(); else if (c.isName() && !(c.peek().t === 'id' && STOP.has(c.peek().v))) f.alias = c.word();
    if (f.alias && c.op('(')) { c.i++; f.cols = []; while (!c.done() && !c.eatOp(')')) { if (c.isName()) f.cols.push(c.word()); if (!c.op(')') && !c.eatOp(',')) c.i++; } }
    return f;
  }

  function source(c) {
    let left = one(c);
    for (;;) {
      const s = left.s; let type = null;
      if (c.eat('cross', 'join')) type = 'cross';
      else {
        const natural = c.eat('natural'), at = c.i;
        if (c.eat('join') || c.eat('inner', 'join')) type = 'inner';
        else if (c.any('left', 'right', 'full')) { type = c.next().v; c.eat('outer'); c.need('join'); }
        if (!type) { c.i = natural ? at - 1 : at; return left; }
        if (natural) type = 'natural ' + type;
      }
      const right = one(c), j = { k: 'join', type, l: left, r: right, on: null, using: null, s };
      if (c.eat('on')) j.on = parse(c);
      else if (c.eat('using')) { j.using = []; c.needOp('('); while (!c.done() && !c.eatOp(')')) { if (c.isName()) j.using.push(c.word()); else c.i++; } }
      left = j;
    }
  }

  function one(c) {
    const s = c.peek().s; const lateral = c.eat('lateral'); c.eat('only');
    if (c.op('(')) {
      if (startsQuery(c)) { c.i++; const q = parseSelect(c); c.needOp(')'); return alias(c, { k: 'sub', q, alias: null, lateral, s }); }
      c.i++; const j = source(c); c.needOp(')'); return alias(c, j);
    }
    const n = c.name();
    if (c.op('(')) { const fn = callOf(c, n.schema ? [n.schema, n.name] : [n.name], n.s); const ord = c.eat('with', 'ordinality'); return alias(c, { k: 'func', fn, ord, alias: null, s }); }
    c.eatOp('*');
    const f = alias(c, { k: 'table', schema: n.schema, name: n.name, alias: null, s, e: n.e });
    if (c.eat('tablesample')) { c.word(); c.skipGroup(); }
    return f;
  }

  /* Read an expression or a query from a piece of text of its own. */
  function fromText(text, query, offset) {
    const c = new MMA.sql.Cursor(MMA.sql.tokens(text), text), out = query ? parseSelect(c) : parse(c);
    c.eatOp(';'); if (!c.done()) c.fail('something unexpected');
    if (offset) walk(out, n => { n.s += offset; n.e += offset; });
    return out;
  }

  /* Visit every node, queries included. `visit` may return false to stay out of a branch. */
  function walk(x, visit) {
    if (!x || typeof x !== 'object') return;
    if (Array.isArray(x)) { x.forEach(y => walk(y, visit)); return; }
    if (x.k && visit(x) === false) return;
    for (const key of Object.keys(x)) { if (key === 'type' || key === 'path' || key === 'quoted') continue; const v = x[key]; if (v && typeof v === 'object') walk(v, visit); }
  }

  /* The steps inside a plpgsql function: declare, if, select into, assignment, return. */
  function fromBody(text) {
    const c = new MMA.sql.Cursor(MMA.sql.tokens(text), text), out = [];
    if (c.eat('declare')) while (!c.done() && !c.is('begin')) {
      const name = c.word(); c.eat('constant'); c.type(); let x = { k: 'lit', v: null }; if (c.eat('not')) c.need('null');
      if (c.eatOp(':=') || c.eatOp('=') || c.eat('default')) x = parse(c);
      c.needOp(';'); out.push({ k: 'set', name, x });
    }
    c.need('begin'); out.push(...block(c)); return out;
  }
  function block(c) {
    const out = [], semi = () => { while (!c.done() && !c.eatOp(';')) c.i++; };
    while (!c.done() && !c.any('end', 'elsif', 'elseif', 'else', 'exception')) {
      if (c.eatOp(';')) continue;
      if (c.eat('return')) { if (c.any('query', 'next')) { out.push({ k: 'other' }); semi(); continue; } const x = c.op(';') || c.done() ? null : parse(c); out.push({ k: 'return', x }); c.eatOp(';'); continue; }
      if (c.eat('if')) {
        const st = { k: 'if', arms: [], other: null };
        do { const w = parse(c); c.need('then'); st.arms.push({ w, body: block(c) }); } while (c.eat('elsif') || c.eat('elseif'));
        if (c.eat('else')) st.other = block(c);
        c.need('end', 'if'); c.eatOp(';'); out.push(st); continue;
      }
      if (c.is('select') || c.is('with')) { const q = parseSelect(c); out.push(q.into ? { k: 'into', q, names: q.into } : { k: 'other' }); c.eatOp(';'); continue; }
      if (c.eat('raise')) { const bad = !c.any('notice', 'warning', 'info', 'log', 'debug'); out.push(bad ? { k: 'raise', text: 'the function stops with an error' } : { k: 'skip' }); semi(); continue; }
      if (c.eat('perform') || c.eat('null')) { out.push({ k: 'skip' }); semi(); continue; }
      if (c.isName() && (c.op(':=', 1) || c.op('=', 1))) { const name = c.word(); c.i++; out.push({ k: 'set', name, x: parse(c) }); c.eatOp(';'); continue; }
      out.push({ k: 'other' }); semi();
    }
    return out;
  }

  MMA.expr = { fromBody, parse, parseSelect, fromText, walk };
  if (typeof module !== 'undefined' && module.exports) module.exports = MMA;
})(typeof window !== 'undefined' ? window : globalThis);
