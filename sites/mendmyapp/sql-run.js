/* sql-run.js
   Step 3 of the checker: work out what a rule says for one person and one row.
   It follows Postgres: unknown (null) values, rules inside rules, permissions,
   functions that run as their owner, and rules that call themselves.
   When something is missing from the paste it answers "can't tell" (a Dont error),
   never a guess. */
(function (root) {
  'use strict';
  const MMA = root.MMA || (root.MMA = {});
  const { keyOf } = MMA.sql, { walk } = MMA.expr;

  /* "Can't tell": something the paste does not show. */
  class Dont extends Error { constructor(what) { super(what); this.what = what; } }
  /* The database itself would answer with an error. kind: loop, denied, error */
  class Stop extends Error { constructor(kind, msg, table) { super(msg); this.kind = kind; this.table = table; } }

  class Json { constructor(v) { this.v = v; } }
  class Time { constructor(ms) { this.ms = ms; } }
  class Span { constructor(months, ms) { this.months = months; this.ms = ms; } }

  const DAY = 864e5;
  const NOW = root.MMA_NOW || Date.UTC(2026, 0, 15, 12);               /* a fixed "now", so answers never depend on the clock */

  /* ------------------------------------------------------------------ */
  /* Values                                                               */
  /* ------------------------------------------------------------------ */
  function toTime(v) {
    if (v instanceof Time) return v;
    const s = String(v).trim();
    if (s === 'now' || s === 'today') return new Time(NOW);
    if (s === 'infinity') return new Time(8e15); if (s === '-infinity') return new Time(-8e15);
    let ms = Date.parse(/[zZ]|[+-]\d\d(:?\d\d)?$/.test(s) && /:/.test(s) ? s.replace(' ', 'T').replace(/([+-]\d\d)$/, '$1:00') : s.replace(' ', 'T') + (/[T ]\d/.test(s) ? 'Z' : 'T00:00:00Z'));
    if (Number.isNaN(ms)) throw new Dont('a date written as ' + s);
    return new Time(ms);
  }
  const UNITS = { year: [12, 0], mon: [1, 0], month: [1, 0], week: [0, 7 * DAY], day: [0, DAY], hour: [0, 36e5], hr: [0, 36e5], minute: [0, 6e4], min: [0, 6e4], second: [0, 1e3], sec: [0, 1e3] };
  function toSpan(v) {
    if (v instanceof Span) return v;
    const out = new Span(0, 0); let any = false;
    String(v).replace(/(-?[\d.]+)\s*([a-z]+)/gi, (_, n, u) => { const q = UNITS[u.toLowerCase().replace(/s$/, '')]; if (q) { out.months += n * q[0]; out.ms += n * q[1]; any = true; } });
    const hms = String(v).match(/(-?)(\d+):(\d\d)(?::(\d\d))?/); if (hms) { out.ms += (hms[1] ? -1 : 1) * (hms[2] * 36e5 + hms[3] * 6e4 + (hms[4] || 0) * 1e3); any = true; }
    if (!any) throw new Dont('a length of time written as ' + v);
    return out;
  }
  const spanMs = s => s.months * 30 * DAY + s.ms;
  function shift(t, s, sign) { const d = new Date(t.ms); d.setUTCMonth(d.getUTCMonth() + sign * s.months); return new Time(d.getTime() + sign * s.ms); }

  function toBool(v) {
    if (v === null || typeof v === 'boolean') return v;
    if (v instanceof Json && typeof v.v === 'boolean') return v.v;
    const s = String(v instanceof Json ? v.v : v).trim().toLowerCase();
    if (['t', 'true', 'yes', 'y', 'on', '1'].includes(s)) return true;
    if (['f', 'false', 'no', 'n', 'off', '0'].includes(s)) return false;
    throw new Stop('error', `"${v}" is not a yes/no value`);
  }
  const plain = j => j === undefined || j === null ? null : typeof j === 'string' ? j : typeof j === 'object' ? stable(j) : String(j);
  function stable(j) { return Array.isArray(j) ? '[' + j.map(stable).join(', ') + ']' : j && typeof j === 'object' ? '{' + Object.keys(j).sort().map(k => JSON.stringify(k) + ': ' + stable(j[k])).join(', ') + '}' : JSON.stringify(j); }
  function toText(v) {
    if (v === null) return null;
    if (v instanceof Json) return stable(v.v);
    if (v instanceof Time) return new Date(v.ms).toISOString().replace('T', ' ').replace(/\.\d+Z$/, '+00');
    if (Array.isArray(v)) return '{' + v.map(toText).join(',') + '}';
    return String(v);
  }
  function toArray(v) {
    if (Array.isArray(v)) return v;
    if (typeof v === 'string' && /^\{[\s\S]*\}$/.test(v)) { const s = v.slice(1, -1).trim(); return s ? s.split(',').map(x => x.trim().replace(/^"|"$/g, '')) : []; }
    throw new Dont('a list written as ' + toText(v));
  }
  function toJson(v) {
    if (v instanceof Json) return v;
    if (typeof v === 'string') { try { return new Json(JSON.parse(v)); } catch (e) { throw new Stop('error', 'invalid JSON'); } }
    return new Json(v);
  }
  const UUID = /^[0-9a-f]{8}-?[0-9a-f]{4}-?[0-9a-f]{4}-?[0-9a-f]{4}-?[0-9a-f]{12}$/i;

  function cast(v, type) {
    if (v === null) return null;
    if (type.array) return Array.isArray(v) ? v.map(x => cast(x, { name: type.name })) : toArray(v).map(x => cast(x, { name: type.name }));
    switch (type.name) {
      case 'text': case 'varchar': case 'character': case 'char': case 'citext': case 'name': case 'bpchar': return toText(v);
      case 'uuid': if (!UUID.test(toText(v))) throw new Stop('error', `"${toText(v)}" is not a valid id`); return toText(v).toLowerCase();
      case 'boolean': case 'bool': return toBool(v);
      case 'int': case 'int2': case 'int4': case 'int8': case 'integer': case 'bigint': case 'smallint': case 'numeric': case 'decimal': case 'real': case 'float': case 'float4': case 'float8': case 'double': {
        const n = typeof v === 'boolean' ? +v : Number(toText(v)); if (Number.isNaN(n)) throw new Stop('error', `"${toText(v)}" is not a number`);
        return /int/.test(type.name) ? Math.round(n) : n;
      }
      case 'json': case 'jsonb': return toJson(v);
      case 'timestamp': case 'timestamptz': return toTime(v);
      case 'date': return new Time(Math.floor(toTime(v).ms / DAY) * DAY);
      case 'interval': return toSpan(v);
      default: return v;                                /* own types (enums) keep their text */
    }
  }

  /* -1, 0, 1, or null when a side is empty */
  function compare(a, b) {
    if (a === null || b === null) return null;
    if (a instanceof Time || b instanceof Time) return Math.sign(toTime(a).ms - toTime(b).ms);
    if (a instanceof Span || b instanceof Span) return Math.sign(spanMs(toSpan(a)) - spanMs(toSpan(b)));
    if (a instanceof Json || b instanceof Json) { const x = stable(toJson(a).v), y = stable(toJson(b).v); return x < y ? -1 : x > y ? 1 : 0; }
    if (Array.isArray(a) || Array.isArray(b)) { const x = toArray(a), y = toArray(b); for (let i = 0; i < Math.min(x.length, y.length); i++) { const c = compare(x[i], y[i]); if (c) return c; } return Math.sign(x.length - y.length); }
    if (typeof a === 'boolean' || typeof b === 'boolean') return Math.sign(+toBool(a) - +toBool(b));
    if (typeof a === 'number' || typeof b === 'number') {
      const x = Number(a), y = Number(b); if (Number.isNaN(x) || Number.isNaN(y)) throw new Stop('error', 'a number is compared with text'); return Math.sign(x - y);
    }
    if (UUID.test(a) && UUID.test(b)) { a = a.toLowerCase(); b = b.toLowerCase(); }
    return a < b ? -1 : a > b ? 1 : 0;
  }
  function test(op, a, b) {
    const c = compare(a, b); if (c === null) return null;
    return op === '=' ? c === 0 : op === '<>' ? c !== 0 : op === '<' ? c < 0 : op === '>' ? c > 0 : op === '<=' ? c <= 0 : c >= 0;
  }
  function like(s, pat, ci, similar) {
    if (s === null || pat === null) return null;
    let r = '';
    for (let i = 0; i < pat.length; i++) { const ch = pat[i]; if (ch === '\\') { r += pat[++i] ? pat[i].replace(/[^\w\s]/g, '\\$&') : ''; } else if (ch === '%') r += '[\\s\\S]*'; else if (ch === '_') r += '[\\s\\S]'; else r += similar && '|()[]+*?{}'.includes(ch) ? ch : ch.replace(/[^\w\s]/g, '\\$&'); }
    return new RegExp('^(?:' + r + ')$', ci ? 'i' : '').test(s);
  }
  function contains(a, b) {                              /* jsonb @> jsonb */
    if (Array.isArray(a)) return (Array.isArray(b) ? b : [b]).every(y => a.some(x => contains(x, y)));
    if (a && typeof a === 'object') return !!b && typeof b === 'object' && !Array.isArray(b) && Object.keys(b).every(k => k in a && contains(a[k], b[k]));
    return a === b;
  }

  /* ------------------------------------------------------------------ */
  /* Names: which column does a word mean?                                */
  /* The innermost query wins, exactly as in Postgres. That is what makes */
  /* "team_id = members.team_id" compare a column with itself.            */
  /* ------------------------------------------------------------------ */
  function find(path, sc) {
    const col = path[path.length - 1], of = path.length > 1 ? path[path.length - 2] : null;
    for (let f = sc; f; f = f.up) {
      const hit = f.rels.filter(r => (of ? r.alias === of : true) && col in r.row);
      if (hit.length > 1 && !of) throw new Stop('error', `it is not clear which "${col}" is meant`);
      if (hit.length) {
        /* plpgsql stops when a word could be both a column and a value of the function */
        if (!of && !hit[0].vars) for (let g = f.up; g; g = g.up) if (g.rels.some(r => r.vars && col in r.row)) throw new Stop('error', `"${col}" could mean a column or a value of the function`);
        return { rel: hit[0], col };
      }
      if (of && f.rels.some(r => r.alias === of)) break;
    }
    return null;
  }

  /* ------------------------------------------------------------------ */
  /* Working out a condition                                              */
  /* ------------------------------------------------------------------ */
  /* Three answers (true, false, null) plus "can't tell". */
  function both(x, sc, cx, stopOn) {
    let a, b, dont = null;
    try { a = toBool(val(x.a, sc, cx)); } catch (e) { if (!(e instanceof Dont)) throw e; dont = e; }
    if (!dont && a === stopOn) return stopOn;
    try { b = toBool(val(x.b, sc, cx)); } catch (e) { if (!(e instanceof Dont)) throw e; if (!dont) dont = e; b = undefined; }
    if (b === stopOn) return stopOn;
    if (dont) throw dont;
    return a === null || b === null ? null : !stopOn;
  }

  function val(x, sc, cx) {
    switch (x.k) {
      case 'lit': return x.v;
      case 'param': if (cx.args && cx.args.length >= x.n) return cx.args[x.n - 1]; throw new Dont('the value ' + x.n + ' of a function');
      case 'col': {
        const f = find(x.path, sc);
        if (f) return f.rel.row[f.col];
        throw new Dont('the column ' + x.path.join('.'));
      }
      case 'and': return both(x, sc, cx, false);
      case 'or': return both(x, sc, cx, true);
      case 'not': { const v = toBool(val(x.x, sc, cx)); return v === null ? null : !v; }
      case 'neg': { const v = val(x.x, sc, cx); return v === null ? null : v instanceof Span ? new Span(-v.months, -v.ms) : -Number(v); }
      case 'is': { const v = val(x.x, sc, cx); if (!['null', 'true', 'false'].includes(x.what)) throw new Dont('"is ' + x.what + '"'); const r = x.what === 'null' ? v === null : v !== null && toBool(v) === (x.what === 'true'); return x.not ? !r : r; }
      case 'distinct': { const a = val(x.a, sc, cx), b = val(x.b, sc, cx), same = a === null || b === null ? a === b : compare(a, b) === 0; return x.not ? same : !same; }
      case 'cast': return cast(val(x.x, sc, cx), x.type);
      case 'op': return binary(x.op, val(x.a, sc, cx), val(x.b, sc, cx));
      case 'like': { const v = like(toText(val(x.x, sc, cx)), toText(val(x.pat, sc, cx)), x.ci, x.similar); return v === null ? null : x.not ? !v : v; }
      case 'between': {
        const v = val(x.x, sc, cx); let lo = val(x.lo, sc, cx), hi = val(x.hi, sc, cx);
        if (x.sym && compare(lo, hi) > 0) [lo, hi] = [hi, lo];
        const a = test('>=', v, lo), b = test('<=', v, hi), r = a === false || b === false ? false : a === null || b === null ? null : true;
        return r === null ? null : x.not ? !r : r;
      }
      case 'in': return any('=', val(x.x, sc, cx), x.list.map(y => val(y, sc, cx)), x.not);
      case 'inq': return anyRow('=', x.x, x.q, sc, cx, x.not);
      case 'many': {
        if (x.q) { const r = anyRow(x.every ? flip(x.op) : x.op, x.a, x.q, sc, cx, false); return x.every ? (r === null ? null : !r) : r; }
        const a = val(x.a, sc, cx), list = val(x.list, sc, cx); if (list === null) return null;
        if (!x.every) return any(x.op, a, toArray(list), false);
        const r = any(flip(x.op), a, toArray(list), false); return r === null ? null : !r;
      }
      case 'exists': { let maybe = null; for (const r of rows(x.q, sc, cx)) { if (r.sure) return true; maybe = r.dont; } if (maybe) throw maybe; return false; }
      case 'query': {
        const r = rows(x.q, sc, cx), odd = r.find(y => !y.sure); if (odd) throw odd.dont;
        if (r.length > 1) throw new Stop('error', 'a query that should give one value gives several');
        return r.length ? r[0].vals[0] : null;
      }
      case 'arrayq': { const r = rows(x.q, sc, cx), odd = r.find(y => !y.sure); if (odd) throw odd.dont; return r.map(y => y.vals[0]); }
      case 'array': return x.items.map(y => val(y, sc, cx));
      case 'index': { const v = val(x.x, sc, cx), i = val(x.i, sc, cx); if (v === null || i === null) return null; if (v instanceof Json) { const y = v.v == null ? undefined : v.v[i]; return y === undefined ? null : new Json(y); } const a = toArray(v); return i >= 1 && i <= a.length ? a[i - 1] : null; }
      case 'slice': { const v = val(x.x, sc, cx); if (v === null) return null; const a = toArray(v), lo = x.i.lo ? val(x.i.lo, sc, cx) : 1, hi = x.i.hi ? val(x.i.hi, sc, cx) : a.length; return a.slice(Math.max(lo, 1) - 1, hi); }
      case 'case': {
        for (const w of x.whens) if (x.arg ? test('=', val(x.arg, sc, cx), val(w.w, sc, cx)) : toBool(val(w.w, sc, cx))) return val(w.t, sc, cx);
        return x.other ? val(x.other, sc, cx) : null;
      }
      case 'zone': return val(x.x, sc, cx);
      case 'fn': return call(x, sc, cx);
      default: throw new Dont('this part of a rule');
    }
  }

  const flip = op => ({ '=': '<>', '<>': '=', '<': '>=', '>': '<=', '<=': '>', '>=': '<' })[op] || (() => { throw new Dont('"' + op + ' all"'); })();

  function any(op, a, list, not) {
    let empty = false, hit = false;
    for (const b of list) { const r = binary(op, a, b); if (r === true) { hit = true; break; } if (r === null) empty = true; }
    const r = hit ? true : empty ? null : false;
    return r === null ? null : not ? !r : r;
  }
  function anyRow(op, left, q, sc, cx, not) {
    const a = left.k === 'row' ? left.items.map(y => val(y, sc, cx)) : [val(left, sc, cx)];
    let empty = false, dont = null, hit = false;
    for (const r of rows(q, sc, cx)) {
      if (!r.sure) { dont = r.dont; continue; }
      let ok = true; a.forEach((v, i) => { const t = binary(op, v, r.vals[i] === undefined ? null : r.vals[i]); if (t === null && ok) ok = null; if (t === false) ok = false; });
      if (ok) { hit = true; break; } if (ok === null) empty = true;
    }
    if (!hit && dont) throw dont;
    const r = hit ? true : empty ? null : false;
    return r === null ? null : not ? !r : r;
  }

  function binary(op, a, b) {
    if (['=', '<>', '<', '>', '<=', '>='].includes(op)) return test(op, a, b);
    if (a === null || b === null) return null;
    switch (op) {
      case '||': if (Array.isArray(a) || Array.isArray(b)) return [].concat(a, b); if (a instanceof Json && b instanceof Json) return new Json(Array.isArray(a.v) ? a.v.concat(b.v) : Object.assign({}, a.v, b.v)); return toText(a) + toText(b);
      case '->': case '->>': { const j = toJson(a).v, i = typeof b === 'number' && Array.isArray(j) && b < 0 ? j.length + b : b, v = j === null || typeof j !== 'object' ? undefined : j[i]; return v === undefined ? null : op === '->' ? new Json(v) : plain(v); }
      case '#>': case '#>>': { let v = toJson(a).v; for (const p of toArray(b)) v = v === null || typeof v !== 'object' ? undefined : v[p]; return v === undefined ? null : op === '#>' ? new Json(v) : plain(v); }
      case '@>': case '<@': { if (op === '<@') [a, b] = [b, a]; if (a instanceof Json || b instanceof Json) return contains(toJson(a).v, toJson(b).v); const x = toArray(a); return toArray(b).every(y => x.some(z => compare(z, y) === 0)); }
      case '&&': { const x = toArray(a); return toArray(b).some(y => x.some(z => compare(z, y) === 0)); }
      case '?': case '?|': case '?&': { const j = toJson(a).v, has = k => Array.isArray(j) ? j.includes(k) : j && typeof j === 'object' ? k in j : j === k, ks = op === '?' ? [toText(b)] : toArray(b); return op === '?&' ? ks.every(has) : ks.some(has); }
      case '~': case '~*': case '!~': case '!~*': { let re; try { re = new RegExp(toText(b), op.endsWith('*') ? 'i' : ''); } catch (e) { throw new Dont('a text pattern'); } const r = re.test(toText(a)); return op[0] === '!' ? !r : r; }
      case '~~': return like(toText(a), toText(b)); case '~~*': return like(toText(a), toText(b), true);
      case '!~~': return !like(toText(a), toText(b)); case '!~~*': return !like(toText(a), toText(b), true);
      case '+': case '-': {
        const s = op === '+' ? 1 : -1;
        if (a instanceof Time && b instanceof Time) return new Span(0, a.ms - b.ms);
        if (a instanceof Time) return typeof b === 'number' ? new Time(a.ms + s * b * DAY) : shift(a, toSpan(b), s);
        if (b instanceof Time) return shift(b, toSpan(a), 1);
        if (a instanceof Span || b instanceof Span) { const x = toSpan(a), y = toSpan(b); return new Span(x.months + s * y.months, x.ms + s * y.ms); }
        return cast(a, { name: 'numeric' }) + s * cast(b, { name: 'numeric' });
      }
      case '*': if (a instanceof Span) return new Span(a.months * b, a.ms * b); if (b instanceof Span) return new Span(b.months * a, b.ms * a); return a * b;
      case '/': if (Number(b) === 0) throw new Stop('error', 'division by zero'); return Number.isInteger(+a) && Number.isInteger(+b) ? Math.trunc(a / b) : a / b;
      case '%': return a % b;
      case '^': return Math.pow(a, b);
      default: throw new Dont('the sign ' + op);
    }
  }

  /* ------------------------------------------------------------------ */
  /* Functions                                                            */
  /* ------------------------------------------------------------------ */
  const GROUPERS = { count: 1, sum: 1, min: 1, max: 1, avg: 1, bool_or: 1, bool_and: 1, every: 1, array_agg: 1 };
  const nn = f => a => a.some(v => v === null) ? null : f(...a);
  const BUILT = {
    lower: nn(s => toText(s).toLowerCase()), upper: nn(s => toText(s).toUpperCase()), length: nn(s => [...toText(s)].length), char_length: nn(s => [...toText(s)].length),
    btrim: nn((s, c) => strip(toText(s), c, 3)), ltrim: nn((s, c) => strip(toText(s), c, 1)), rtrim: nn((s, c) => strip(toText(s), c, 2)),
    split_part: nn((s, d, n) => { const p = toText(s).split(d); return p[n < 0 ? p.length + n : n - 1] || ''; }),
    substring: nn((s, a, n) => { s = toText(s); if (typeof a === 'string') { const m = s.match(new RegExp(a)); return m ? (m[1] !== undefined ? m[1] : m[0]) : null; } const from = Math.max(a - 1, 0); return n === undefined ? s.slice(from) : s.slice(from, a - 1 + n); }),
    left: nn((s, n) => n < 0 ? toText(s).slice(0, n) : toText(s).slice(0, n)), right: nn((s, n) => n === 0 ? '' : toText(s).slice(-n)),
    replace: nn((s, a, b) => toText(s).split(a).join(b)), strpos: nn((s, p) => toText(s).indexOf(p) + 1), starts_with: nn((s, p) => toText(s).startsWith(p)),
    concat: a => a.map(v => v === null ? '' : toText(v)).join(''), concat_ws: a => a.slice(1).filter(v => v !== null).map(toText).join(a[0]),
    coalesce: a => { const v = a.find(x => x !== null); return v === undefined ? null : v; }, nullif: a => compare(a[0], a[1]) === 0 ? null : a[0],
    greatest: a => a.filter(v => v !== null).reduce((x, y) => x === null || compare(y, x) > 0 ? y : x, null), least: a => a.filter(v => v !== null).reduce((x, y) => x === null || compare(y, x) < 0 ? y : x, null),
    array_length: nn((a, d) => d === 1 && toArray(a).length ? toArray(a).length : null), cardinality: nn(a => toArray(a).length),
    array_position: a => { if (a[0] === null) return null; const i = toArray(a[0]).findIndex(x => compare(x, a[1]) === 0); return i < 0 ? null : i + 1; },
    array_append: a => (a[0] === null ? [] : toArray(a[0])).concat([a[1]]), array_remove: a => a[0] === null ? null : toArray(a[0]).filter(x => compare(x, a[1]) !== 0),
    string_to_array: nn((s, d) => s === '' ? [] : toText(s).split(d)), array_to_string: nn((a, d) => toArray(a).filter(v => v !== null).map(toText).join(d)),
    jsonb_extract_path_text: a => binary('#>>', a[0], a.slice(1)), jsonb_extract_path: a => binary('#>', a[0], a.slice(1)), json_extract_path_text: a => binary('#>>', a[0], a.slice(1)),
    to_jsonb: nn(v => new Json(v instanceof Json ? v.v : v instanceof Time ? toText(v) : v)), to_json: nn(v => new Json(v instanceof Json ? v.v : v)), jsonb_exists: nn((j, k) => binary('?', j, k)), jsonb_array_length: nn(j => Array.isArray(j.v) ? j.v.length : (() => { throw new Stop('error', 'not a JSON list'); })()),
    jsonb_typeof: nn(j => j.v === null ? 'null' : Array.isArray(j.v) ? 'array' : typeof j.v),
    abs: nn(Math.abs), floor: nn(Math.floor), ceil: nn(Math.ceil), ceiling: nn(Math.ceil), mod: nn((a, b) => a % b), round: nn((a, d) => { const p = Math.pow(10, d || 0); return Math.round(a * p) / p; }),
    date_trunc: nn((u, t) => { const d = new Date(toTime(t).ms), y = d.getUTCFullYear(), m = d.getUTCMonth(), g = d.getUTCDate(); if (u === 'year') return new Time(Date.UTC(y, 0)); if (u === 'month') return new Time(Date.UTC(y, m)); if (u === 'day') return new Time(Date.UTC(y, m, g)); if (u === 'hour') return new Time(Math.floor(d / 36e5) * 36e5); if (u === 'week') return new Time(Date.UTC(y, m, g - (d.getUTCDay() + 6) % 7)); throw new Dont('date_trunc(' + u + ')'); }),
    date_part: nn((u, t) => { if (t instanceof Span) { if (u === 'epoch') return spanMs(t) / 1e3; if (u === 'day') return Math.trunc(t.ms / DAY); throw new Dont('part of a length of time'); } const ms = toTime(t).ms, d = new Date(ms), q = { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate(), hour: d.getUTCHours(), minute: d.getUTCMinutes(), dow: d.getUTCDay(), epoch: ms / 1e3 }; if (!(u in q)) throw new Dont('date part ' + u); return q[u]; }),
    age: nn((a, b) => b === undefined ? new Span(0, Math.floor(NOW / DAY) * DAY - toTime(a).ms) : new Span(0, toTime(a).ms - toTime(b).ms)),
    now: () => new Time(NOW), current_timestamp: () => new Time(NOW), localtimestamp: () => new Time(NOW), statement_timestamp: () => new Time(NOW), clock_timestamp: () => new Time(NOW), transaction_timestamp: () => new Time(NOW), current_date: () => new Time(Math.floor(NOW / DAY) * DAY),
    timezone: a => a[1]
  };
  function strip(s, set, side) { const c = set == null ? ' ' : set; let a = 0, b = s.length; if (side & 1) while (a < b && c.includes(s[a])) a++; if (side & 2) while (b > a && c.includes(s[b - 1])) b--; return s.slice(a, b); }
  const STORAGE = {
    foldername: nn(n => n.split('/').slice(0, -1)), filename: nn(n => n.split('/').pop()), extension: nn(n => n.split('/').pop().split('.').pop())
  };

  function claims(cx) { return cx.who.claims; }

  function call(x, sc, cx) {
    const n = x.name, s = x.schema;
    if (x.window) throw new Dont('a running total inside a rule');
    if (s === 'auth') {
      const c = claims(cx);
      if (n === 'uid') return c.sub || null; if (n === 'role') return c.role || null; if (n === 'email') return c.email || null; if (n === 'jwt') return new Json(c);
      throw new Dont('the function auth.' + n + '()');
    }
    if (!s && GROUPERS[n] && cx.group) return total(x, cx);
    if ((!s || s === 'pg_catalog') && !MMA.sql.hasFunction(cx.m, x)) {
      if (n === 'current_user' || n === 'user' || n === 'current_role') return cx.bypass ? 'postgres' : cx.who.role;
      if (n === 'session_user') return 'authenticator'; if (n === 'current_schema') return 'public';
      if (n === 'current_setting') {
        const k = val(x.args[0], sc, cx), c = claims(cx);
        if (k === 'request.jwt.claims') return stable(c);
        const m = /^request\.jwt\.claim\.(\w+)$/.exec(k); if (m) return plain(c[m[1]]);
        if (k === 'role') return cx.who.role;
        throw new Dont('the setting ' + k);
      }
      if (n === 'coalesce') { for (const a of x.args) { const v = val(a, sc, cx); if (v !== null) return v; } return null; }
      if (BUILT[n]) return BUILT[n](x.args.map(a => val(a, sc, cx)));
    }
    if (s === 'storage' && STORAGE[n]) return STORAGE[n](x.args.map(a => val(a, sc, cx)));
    const f = MMA.sql.hasFunction(cx.m, x);
    if (f) return own(f, x.args.map(a => ({ v: val(a, sc, cx), n: a.arg })), cx);
    throw new Dont('the function ' + (s ? s + '.' : '') + n + '()');
  }

  function total(x, cx) {
    const g = cx.group, inner = Object.assign({}, cx, { group: null });
    if (g.dont) throw g.dont;
    let list = g.scopes; if (x.filter) list = list.filter(sc => toBool(val(x.filter, sc, inner)));
    if (x.args[0] && x.args[0].k === 'star' || !x.args.length) return list.length;
    let v = list.map(sc => val(x.args[0], sc, inner)).filter(y => y !== null || x.name === 'array_agg');
    if (x.distinct) v = v.filter((a, i) => v.findIndex(b => compare(a, b) === 0) === i);
    switch (x.name) {
      case 'count': return v.length;
      case 'sum': return v.length ? v.reduce((a, b) => a + b, 0) : null; case 'avg': return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null;
      case 'min': return v.length ? v.reduce((a, b) => compare(b, a) < 0 ? b : a) : null; case 'max': return v.length ? v.reduce((a, b) => compare(b, a) > 0 ? b : a) : null;
      case 'bool_or': return v.length ? v.some(toBool) : null; case 'array_agg': return v.length ? v : null;
      default: return v.length ? v.every(toBool) : null;
    }
  }

  /* Functions the app wrote itself. "security definer" ones run as the owner and skip the row rules. */
  function own(f, args, cx) {
    if (!cx.bypass && !f.callers[cx.who.role]) throw new Stop('denied', `permission denied for function ${f.name}`);
    if (cx.depth > 12) throw new Stop('loop', `the function ${f.name}() and a row rule keep calling each other`, null);
    const ins = f.args.filter(a => a.mode !== 'out'), row = {}, list = [];
    ins.forEach((a, i) => {
      const g = args.find(y => y.n && y.n === a.name) || (args[i] && !args[i].n ? args[i] : null);
      let v = g ? g.v : a.def ? val(a.def, { rels: [] }, cx) : null;
      if (v !== null && a.type) v = cast(v, a.type);
      if (a.name) row[a.name] = v; list.push(v);
    });
    const cx2 = Object.assign({}, cx, { depth: cx.depth + 1, args: list, group: null, bypass: f.definer ? true : cx.bypass });
    const sc = { rels: [{ alias: f.name, row, vars: f.language === 'plpgsql' }] };
    if (!f.body) throw new Dont('the inside of the function ' + f.name + '()');
    if (!treeOf(f)) throw new Dont('the inside of the function ' + f.name + '()');
    if (f.returns && f.returns.setof) throw new Dont('the list given by ' + f.name + '()');
    let v;
    if (f.language === 'sql') { const r = rows(f.tree, sc, cx2), odd = r[0] && !r[0].sure; if (odd) throw r[0].dont; v = r.length ? r[0].vals[0] : null; }
    else if (f.language === 'plpgsql') { const out = steps(f.tree, sc, cx2); if (!out) throw new Stop('error', `the function ${f.name}() ends without an answer`); v = out.v; }
    else throw new Dont('the function ' + f.name + '(), written in ' + f.language);
    return v !== null && f.returns ? cast(v, f.returns) : v;
  }
  function treeOf(f) {
    if (f.tree === undefined) try { f.tree = f.language === 'sql' ? MMA.expr.fromText(lastPart(f.body), true) : f.language === 'plpgsql' ? MMA.expr.fromBody(f.body) : null; }
    catch (e) { if (!(e instanceof MMA.sql.SqlProblem)) throw e; f.tree = null; }
    return f.tree;
  }
  const lastPart = b => { const st = MMA.sql.statements(b).list; return st.length ? b.slice(st[st.length - 1].s, st[st.length - 1].e) : b; };

  /* The few plpgsql steps that access functions use. */
  function steps(list, sc, cx) {
    for (const st of list) {
      if (st.k === 'return') return { v: st.x ? val(st.x, sc, cx) : null };
      if (st.k === 'set') { sc.rels[0].row[st.name] = val(st.x, sc, cx); continue; }
      if (st.k === 'into') { const r = rows(st.q, sc, cx), odd = r.find(y => !y.sure); if (odd) throw odd.dont; st.names.forEach((n, i) => { sc.rels[0].row[n] = r.length ? r[0].vals[i] : null; }); sc.rels[0].row.found = r.length > 0; continue; }
      if (st.k === 'if') { let hit = st.arms.find(a => toBool(val(a.w, sc, cx))); hit = hit ? hit.body : st.other; if (hit) { const r = steps(hit, sc, cx); if (r) return r; } continue; }
      if (st.k === 'raise') throw new Stop('error', st.text);
      if (st.k === 'skip') continue;
      throw new Dont('a step inside a function');
    }
    return null;
  }

  /* ------------------------------------------------------------------ */
  /* Queries: a plain nested loop over a handful of invented rows          */
  /* ------------------------------------------------------------------ */
  function expand(f, sc, cx, up) {                       /* -> list of {rels, sure, dont} for one FROM item */
    if (f.k === 'join') {
      const out = [], left = expand(f.l, sc, cx, up), right = f.r.lateral || f.r.k === 'func' ? null : expand(f.r, sc, cx, up), usedR = new Set(); let blankR = null;
      if (/natural/.test(f.type)) throw new Dont('a natural join');
      for (const l of left) {
        let met = false;
        const rs = right || expand(f.r, { rels: l.rels, up: sc.up, ctes: sc.ctes }, cx, up);
        rs.forEach((r, i) => {
          const s = { rels: l.rels.concat(r.rels), up: sc.up, ctes: sc.ctes }; let ok = true, dont = l.dont || r.dont || null;
          try {
            if (f.on) ok = toBool(val(f.on, s, cx));
            if (f.using) ok = f.using.every(c => { const a = l.rels.find(q => c in q.row), b = r.rels.find(q => c in q.row); if (!a || !b) throw new Dont('the column ' + c); return test('=', a.row[c], b.row[c]); });
          } catch (e) { if (!(e instanceof Dont)) throw e; dont = e; }
          if (ok) { met = true; usedR.add(i); out.push({ rels: s.rels, dont, sure: !dont }); }
        });
        if (!met && /left|full/.test(f.type)) { blankR = blankR || blank(f.r, cx); out.push({ rels: l.rels.concat(blankR), sure: l.sure, dont: l.dont }); }
      }
      if (/right|full/.test(f.type) && right) right.forEach((r, i) => { if (!usedR.has(i)) out.push({ rels: blank(f.l, cx).concat(r.rels), sure: r.sure, dont: r.dont }); });
      return out;
    }
    if (f.k === 'sub') return rows(f.q, { rels: f.lateral ? sc.rels : [], up: f.lateral ? sc.up : up, ctes: sc.ctes }, cx).map(r => ({ rels: [{ alias: f.alias, row: named(r, f.cols) }], sure: r.sure, dont: r.dont }));
    if (f.k === 'func') {
      const a = f.alias || f.fn.name, one = f.cols ? f.cols[0] : a, arg = () => val(f.fn.args[0], { rels: sc.rels, up: sc.up || up, ctes: sc.ctes }, cx);
      const give = l => l.map(v => ({ rels: [{ alias: a, row: { [one]: v } }], sure: true }));
      if (f.fn.name === 'unnest') { const v = arg(); return v === null ? [] : give(toArray(v)); }
      if (/^jsonb?_array_elements(_text)?$/.test(f.fn.name)) { const v = arg(); if (v === null) return []; const l = toJson(v).v; if (!Array.isArray(l)) throw new Stop('error', 'not a JSON list'); const t = /_text$/.test(f.fn.name); if (!f.cols && !f.alias) return l.map(y => ({ rels: [{ alias: a, row: { value: t ? plain(y) : new Json(y) } }], sure: true })); return l.map(y => ({ rels: [{ alias: a, row: { [one]: t ? plain(y) : new Json(y), value: t ? plain(y) : new Json(y) } }], sure: true })); }
      if (f.fn.name === 'regexp_split_to_table' || f.fn.name === 'string_to_table') { const v = arg(); return v === null ? [] : give(toText(v).split(val(f.fn.args[1], sc, cx))); }
      return give([call(f.fn, { rels: sc.rels, up: sc.up || up, ctes: sc.ctes }, cx)]);
    }
    /* a common table expression, a view, or a real table */
    if (!f.schema) for (let s = sc; s; s = s.up) if (s.ctes && s.ctes[f.name]) return s.ctes[f.name].map(r => ({ rels: [{ alias: f.alias || f.name, row: named(r, f.cols) }], sure: r.sure, dont: r.dont }));
    const key = keyOf(f), v = cx.m.views.get(key);
    if (v) return viewRows(v, cx).map(r => ({ rels: [{ alias: f.alias || f.name, row: named(r, f.cols) }], sure: r.sure, dont: r.dont }));
    const t = cx.m.tables.get(key); if (!t || !cx.data[key]) throw new Dont('the table ' + f.name);
    return seen(t, cx).map(r => ({ rels: [{ alias: f.alias || f.name, row: r.row }], sure: r.sure, dont: r.dont }));
  }
  function named(r, cols) { const o = {}; r.names.forEach((n, i) => { o[(cols && cols[i]) || n] = r.vals[i]; }); return o; }
  function blank(f, cx) {
    if (f.k === 'join') return blank(f.l, cx).concat(blank(f.r, cx));
    const t = f.k === 'table' && cx.m.tables.get(keyOf(f)); if (!t) throw new Dont('an outer join');
    const row = {}; t.columns.forEach(c => { row[c.name] = null; }); return [{ alias: f.alias || f.name, row }];
  }

  function viewRows(v, cx) {
    if (!cx.bypass && !v.rights[cx.who.role].select) throw new Stop('denied', `permission denied for view ${v.name}`);
    if (!v.query) throw new Dont('the query of the view ' + v.name);
    if (cx.depth > 12) throw new Stop('loop', `the view ${v.name} calls itself`);
    const r = rows(v.query, { rels: [] }, Object.assign({}, cx, { bypass: v.invoker ? cx.bypass : true, depth: cx.depth + 1, group: null }));
    if (v.cols) r.forEach(y => { y.names = y.names.map((n, i) => v.cols[i] || n); });
    return r;
  }

  const hasTotal = x => { let hit = false; walk(x, n => { if (n.k === 'fn' && !n.schema && GROUPERS[n.name] && !n.window) hit = true; return !['query', 'exists', 'inq', 'arrayq'].includes(n.k); }); return hit; };

  /* Run a query. Each result row: {names, vals, sure}. sure = false means "this row may or may not be there". */
  function rows(q, sc, cx) {
    const home = { rels: [], up: sc, ctes: {} };
    for (const w of q.ctes || []) { const r = rows(w.q, home, cx); if (w.cols) r.forEach(y => { y.names = w.cols; }); home.ctes[w.name] = r; }
    let out = simple(q, home, cx, true);
    for (const s of q.sets || []) {
      const b = simple(s.q, home, cx), same = (x, y) => x.vals.every((v, i) => v === null || y.vals[i] === null ? v === y.vals[i] : compare(v, y.vals[i]) === 0), odd = out.concat(b).find(r => !r.sure);
      if (s.kind === 'union') out = out.concat(b); else { if (odd) throw odd.dont; out = out.filter(x => b.some(y => same(x, y)) === (s.kind === 'intersect')); }
      if (!s.all) out = out.filter((x, i) => !x.sure || out.findIndex(y => y.sure && same(x, y)) === i);
    }
    if (q.limit) { const n = val(q.limit, home, cx); if (n !== null) { if (out.length > n && n > 0 && !out.every(r => r.vals.every((v, i) => compare(v, out[0].vals[i]) === 0))) throw new Dont('which row comes first'); out = out.slice(0, n); } }
    return out;
  }

  function simple(q, home, cx, top) {
    if (!top && q.k === 'select') return rows(q, home, cx);
    if (q.values) return q.values.map(r => ({ names: r.map((_, i) => 'column' + (i + 1)), vals: r.map(x => val(x, home, cx)), sure: true }));
    let list = [{ rels: [], sure: true }];
    for (const f of q.from) { const next = []; for (const l of list) for (const r of expand(f, { rels: l.rels, up: home.up, ctes: home.ctes }, cx, home.up)) next.push({ rels: l.rels.concat(r.rels), sure: l.sure && r.sure, dont: l.dont || r.dont }); list = next; if (list.length > 4000) throw new Dont('a very large query'); }
    list.forEach(l => { l.up = home.up; l.ctes = home.ctes; });
    if (q.where) list = list.filter(l => { try { return toBool(val(q.where, l, cx)) === true; } catch (e) { if (!(e instanceof Dont)) throw e; l.sure = false; l.dont = e; return true; } });
    if (q.odd) throw new Dont('an unusual query');
    if (q.group || q.having || q.items.some(i => hasTotal(i.x))) {
      const sets = new Map(), dont = (list.find(l => !l.sure) || {}).dont;
      if (q.group) list.forEach(l => { const key = q.group.map(g => toText(val(g, l, cx))).join('\u0001'); if (!sets.has(key)) sets.set(key, []); sets.get(key).push(l); }); else sets.set('', list);
      const out = [];
      sets.forEach(g => { const c = Object.assign({}, cx, { group: { scopes: g, dont } }), s = g[0] || home; if (q.having && !toBool(val(q.having, s, c))) return; out.push(line(q, s, c, true)); });
      return out;
    }
    let out = list.map(l => { try { return line(q, l, cx, l.sure, l.dont); } catch (e) { if (!(e instanceof Dont)) throw e; return { names: [], vals: [], sure: false, dont: e, real: l.sure }; } });
    if (q.distinct && out.every(r => r.sure)) out = out.filter((x, i) => out.findIndex(y => x.vals.every((v, k) => v === null || y.vals[k] === null ? v === y.vals[k] : compare(v, y.vals[k]) === 0)) === i);
    return out;
  }
  function line(q, l, cx, sure, dont) {
    const names = [], vals = [];
    for (const it of q.items) {
      if (it.x.k === 'star') { l.rels.filter(r => !it.x.of || r.alias === it.x.of).forEach(r => Object.keys(r.row).forEach(c => { names.push(c); vals.push(r.row[c]); })); continue; }
      names.push(it.as || (it.x.k === 'col' ? it.x.path[it.x.path.length - 1] : it.x.k === 'fn' ? it.x.name : '?column?')); vals.push(val(it.x, l, cx));
    }
    return { names, vals, sure, dont, scope: l };
  }

  /* ------------------------------------------------------------------ */
  /* Row rules                                                            */
  /* ------------------------------------------------------------------ */
  const forRole = (p, role) => p.roles.includes('public') || p.roles.includes(role);
  const rulesFor = (t, cmd, role) => t.policies.filter(p => (p.cmd === cmd || p.cmd === 'all') && forRole(p, role));

  /* Do the rules let this row through? part: "using" for rows that exist, "check" for new ones.
     Loose rules add up (one yes is enough); restrictive ones must all say yes. */
  function passes(t, cmd, part, row, cx) {
    const list = rulesFor(t, cmd, cx.who.role).map(p => ({ p, x: part === 'using' ? p.using : p.check || p.using })).filter(r => r.x), sc = { rels: [{ alias: t.name, row }] };
    if (!list.some(r => r.p.permissive)) return false;   /* no rule says yes: Postgres stops here */
    let dont = null, ok = false;
    const ask = r => { try { return toBool(val(r.x.x, sc, cx)) === true; } catch (e) { if (!(e instanceof Dont)) throw e; dont = e; return null; } };
    const strict = list.filter(r => !r.p.permissive).map(ask);
    if (strict.includes(false)) return false;
    const strictDont = strict.includes(null) ? dont : null; dont = null;
    for (const r of list.filter(y => y.p.permissive)) { if (ask(r)) { ok = true; break; } }
    if (!ok && dont) throw dont;
    if (!ok) return false;
    if (strictDont) throw strictDont;
    return true;
  }

  /* The rows of a table that this person gets back. */
  function seen(t, cx) {
    const all = cx.data[t.key];
    if (cx.bypass) return all.map(row => ({ row, sure: true }));
    if (!t.rights[cx.who.role].select) throw new Stop('denied', `permission denied for table ${t.name}`, t.key);
    if (!t.rls) return all.map(row => ({ row, sure: true }));
    if (cx.depth > 12) throw new Stop('loop', `the rules on ${t.name} keep calling themselves`, t.key);
    const deeper = Object.assign({}, cx, { depth: cx.depth + 1, group: null }), out = [];
    all.forEach(row => { try { if (passes(t, 'select', 'using', row, deeper)) out.push({ row, sure: true }); } catch (e) { if (!(e instanceof Dont)) throw e; out.push({ row, sure: false, dont: e }); } });
    return out;
  }

  /* Postgres refuses a whole request when rules lead back to a table already being worked out. */
  const QUERY = { query: 1, exists: 1, inq: 1, arrayq: 1 };
  const isQuery = n => QUERY[n.k] || (n.k === 'many' && n.q);
  function ruleTrees(p) { return [p.using && p.using.x, p.check && p.check.x].filter(Boolean); }
  const half = (p, cmd) => (cmd === 'insert' ? [p.check || p.using] : cmd === 'update' ? [p.using, p.check || p.using] : [p.using]).filter(Boolean);
  function loops(m, t, cmds, role) { return queryLoop(m, t, cmds, role, []) || callLoop(m, t, cmds, role, []); }

  /* Postgres checks permissions on every table a rule names before it starts,
     so one forbidden table inside a rule makes the whole request fail. */
  function barred(m, t, cmds, role) {
    const done = new Set();
    const visit = (u, acts) => {
      if (!u.rls || done.has(u.key + acts)) return null; done.add(u.key + acts); let hit = null;
      const inside = (tree, rule) => walk(tree, n => {
        if (hit) return false;
        if (n.k === 'table' && !m.views.get(keyOf(n))) { const v = m.tables.get(keyOf(n)); if (v && !v.rights[role].select) hit = { table: v.key, rule }; else if (v) hit = visit(v, ['select']); }
        if (n.k === 'fn') { const f = MMA.sql.hasFunction(m, n); if (f && !f.definer && !done.has(f)) { done.add(f); if (treeOf(f)) inside(f.tree, rule); } }
      });
      acts.forEach(cmd => { const all = rulesFor(u, cmd, role); if (!all.some(q => q.permissive && half(q, cmd).length)) return; all.forEach(p => half(p, cmd).forEach(c => { if (!hit) inside(c.x, p); })); });
      return hit;
    };
    return visit(t, cmds);
  }

  /* A rule that calls a function, which reads a table, whose rule calls the function again. */
  function callLoop(m, t, cmds, role, trail) {
    if (!t || !t.rls || trail.length > 12) return null;
    const inside = (tree, rule) => {
      let hit = null;
      walk(tree, n => {
        if (hit) return false;
        if (n.k === 'table' && !m.views.get(keyOf(n)) && m.tables.get(keyOf(n)) && !trail.some(x => x === keyOf(n))) { trail.push(keyOf(n)); const u = m.tables.get(keyOf(n)); hit = trail.some(x => typeof x !== 'string') ? queryLoop(m, u, ['select'], role, []) : null; if (hit) hit.fn = trail.find(x => typeof x !== 'string'); hit = hit || callLoop(m, u, ['select'], role, trail); trail.pop(); }
        if (n.k === 'fn') {
          const f = MMA.sql.hasFunction(m, n); if (!f || f.definer || (n.schema && n.schema !== f.schema)) return;
          if (trail.includes(f)) { hit = { table: t.key, fn: f, rule }; return; }
          trail.push(f); const keep = trail.filter(x => typeof x === 'string'); keep.forEach(k => trail.splice(trail.indexOf(k), 1));
          if (treeOf(f)) hit = inside(f.tree, rule); trail.splice(trail.indexOf(f), 1); trail.push(...keep);
        }
      });
      return hit;
    };
    for (const cmd of cmds) { const all = rulesFor(t, cmd, role); if (!all.some(q => q.permissive && half(q, cmd).length)) continue; for (const p of all) for (const c of half(p, cmd)) { const hit = inside(c.x, p); if (hit) { hit.first = p; return hit; } } }
    return null;
  }

  function queryLoop(m, t, cmds, role, active) {
    if (!t || !t.rls) return null;
    /* Reading and deleting use the "using" half, adding uses "with check", changing uses both. */
    const inner = []; let nested = false;
    cmds.forEach(cmd => rulesFor(t, cmd, role).forEach((p, _, all) => {
      const need = half(p, cmd); if (!need.length || !all.some(q => q.permissive && half(q, cmd).length)) return;
      ruleTrees(p).forEach(x => walk(x, n => { if (isQuery(n)) nested = true; }));
      need.forEach(c => walk(c.x, n => { if (isQuery(n)) inner.push({ q: n.q, p }); }));
    }));
    if (!nested) return null;
    if (active.includes(t.key)) return { table: t.key, path: active.concat(t.key), rule: inner.length ? inner[0].p : null };
    const next = active.concat(t.key);
    for (const { q, p } of inner) {
      let hit = null;
      walk(q, n => { if (n.k === 'table' && !hit) { const v = m.views.get(keyOf(n)); const u = m.tables.get(keyOf(n)); if (!v && u) hit = queryLoop(m, u, ['select'], role, next); } });
      if (hit) { hit.first = hit.first || p; hit.first = p; return hit; }
    }
    return null;
  }

  MMA.run = { val, rows, passes, seen, loops, barred, rulesFor, viewRows, treeOf, compare, cast, toBool, toText, toJson, stable, Dont, Stop, Json, Time, Span, NOW, DAY, isQuery, ruleTrees };
  if (typeof module !== 'undefined' && module.exports) module.exports = MMA;
})(typeof window !== 'undefined' ? window : globalThis);
