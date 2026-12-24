/* board.js */
/* board.js: draws the fuse box (one box per table) and the list of findings. */
(function () {
  'use strict';
  const MMA = window.MMA, { esc, rich, person } = MMA.ui, G = MMA.grid;
  const HEAD = { select: 'Read', insert: 'Add', update: 'Change', delete: 'Delete' }, VERB = { select: 'read', insert: 'add', update: 'change', delete: 'delete' };
  const NAME = { stranger: 'Stranger', other: 'Other user', owner: 'Owner' };

  /* What one switch shows. bad = open to someone it should not be open to. */
  function face(panel, p, a, open) {
    const c = panel.cells[p][a], meant = open.has(panel.key) && a === 'select', bad = p !== 'owner' && (c.s === 'yes' || c.s === 'some') && !meant;
    const f = { yes: ['Yes', ''], some: ['Some', 'half'], no: ['No', 'no'], dk: ['?', 'odd'], err: ['Error', 'odd'], na: ['', 'no'] }[c.s];
    return { word: f[0], cls: f[1], bad, meant: meant && c.s !== 'no', c };
  }

  /* One sentence for one switch, shown when it is pressed. */
  function tell(panel, p, a) {
    const c = panel.cells[p][a], n = panel.kind === 'files' ? 'files in this bucket' : 'rows', whom = { stranger: 'A stranger without an account', other: 'Someone who is signed in', owner: 'The owner' }[p];
    const mine = p === 'owner' ? 'their own ' + n : p === 'other' ? (panel.owner.kind === 'none' ? n : (a === 'insert' ? n + ' in someone else\'s name' : 'other people\'s ' + n)) : n, act = VERB[a];
    const only = MMA.onlyWhen(c, panel.t);
    if (c.s === 'yes') return `${whom} can ${act} ${a === 'insert' || p !== 'stranger' ? mine : 'every ' + (panel.kind === 'files' ? 'file' : 'row')}${c.link ? ', through its public web address' : ''}.${c.cols ? ' Only these columns: ' + c.cols.map(x => '`' + x + '`').join(', ') + '.' : ''}`;
    if (c.s === 'some') return `${whom} can ${act} some ${mine.replace(/^rows$/, 'rows')}${only ? ': only where ' + only : ''}.`;
    if (c.s === 'no') return `${whom} cannot ${act} ${mine}.`;
    if (c.s === 'dk') return `The checker cannot tell. The answer depends on ${c.why || 'something that is not in your text'}.`;
    if (c.s === 'err') return 'Postgres answers with an error, so this request fails for everybody.';
    return 'No column says who owns a row.';
  }

  /* The sentence under a box when no switch is pressed. */
  function sum(panel, open) {
    const c = panel.cells, yes = (p, l) => G.ACTS.filter(a => (c[p][a].s === 'yes' || c[p][a].s === 'some') && !(open.has(panel.key) && a === 'select')).map(a => VERB[a]), join = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' and ' + l[l.length - 1];
    if (G.PEOPLE.some(p => G.ACTS.some(a => c[p][a].s === 'err'))) return 'Requests to this table fail with an error.';
    const s = yes('stranger'), o = yes('other').filter(v => !s.includes(v)), base = open.has(panel.key) ? 'Everyone can read this. That is taken as meant.' : '';
    if (s.length) return `Strangers can ${join(s)} here${o.length ? `, and any signed-in person can also ${join(o)}` : ''}.`;
    if (o.length) return o.join() === 'add' && panel.owner.kind !== 'none' ? `${base} Signed-in people can add rows in someone else's name.`.trim() : `${base} Any signed-in person can ${join(o)} other people's rows here.`.trim();
    const w = yes('owner'); if (base) return base + (panel.owner.kind === 'none' ? ' Nobody can write from the app.' : '');
    if (panel.owner.kind === 'none') return 'Nobody can reach this from the app.';
    return w.length ? 'Only the owner gets through.' : 'Nobody gets through, not even the owner.';
  }

  function box(panel, open, i) {
    const cells = p => G.ACTS.map(a => { const f = face(panel, p, a, open); return `<td><button class="sw${f.bad ? ' bad' : ''}${f.bad && f.c.s === 'some' ? ' part' : ''}" data-p="${p}" data-a="${a}" aria-label="${esc(NAME[p])}, ${VERB[a]}: ${f.word === '?' ? 'cannot tell' : f.word}"><span class="br ${f.cls}"><i></i></span><b>${f.word}</b></button></td>`; }).join('');
    const none = panel.owner.kind === 'none' && panel.cells.owner.select.s === 'na';
    const canRead = ['yes', 'some'].includes(panel.cells.stranger.select.s), toggle = canRead || open.has(panel.key);
    return `<article class="box" data-key="${esc(panel.key)}" style="--n:${i}">
      <header><h3 class="strip">${esc(panel.name)}</h3><span class="kind">${panel.kind === 'files' ? 'Files' : panel.kind === 'view' ? 'View' : ''}</span></header>
      <table><caption class="sr">Who can do what with ${esc(panel.name)}</caption><thead><tr><td></td>${G.ACTS.map(a => `<th scope="col">${HEAD[a]}</th>`).join('')}</tr></thead><tbody>
      ${['stranger', 'other'].map(p => `<tr><th scope="row">${person(p)}<span>${NAME[p]}</span></th>${cells(p)}</tr>`).join('')}
      <tr><th scope="row">${person('owner')}<span>${NAME.owner}</span></th>${none ? '<td colspan="4" class="none">No column says who owns a row.</td>' : cells('owner')}</tr></tbody></table>
      <p class="tell" aria-live="polite">${esc(sum(panel, open))}</p>
      ${toggle ? `<label class="meant"><input type="checkbox" data-meant="${esc(panel.key)}"${open.has(panel.key) ? ' checked' : ''}><span>Everyone may read this</span></label>` : ''}
    </article>`;
  }

  /* boxes with open doors come first */
  function order(panels, open) { const w = p => Math.min(...['stranger', 'other'].map((q, i) => G.ACTS.some(a => face(p, q, a, open).bad) ? i : 9)); return panels.filter(p => !p.hidden).map((p, i) => ({ p, i, w: w(p) })).sort((a, b) => a.w - b.w || a.i - b.i).map(x => x.p); }

  /* lines of code with their numbers */
  function lines(at, all, max) {
    let l = at.text.split('\n'); const first = at.line, cut = l.length > max; if (cut) l = l.slice(0, max);
    return `<pre class="why" tabindex="0" aria-label="The lines in question">${l.map((t, i) => `<span${first ? ` data-n="${first + i}"` : ''}>${esc(t) || ' '}</span>`).join('')}${cut ? '<span class="more">and more lines</span>' : ''}</pre>`;
  }
  function finding(f, i) {
    const L = MMA.LEVEL[f.level];
    return `<details class="job l${f.level}" id="f${i}" data-key="${esc(f.key || '')}"${i === 0 ? ' open' : ''}>
      <summary><span class="lab l${f.level}">${L.name}</span><span class="jt">${rich(f.title)}</span></summary>
      <div class="jb"><p>${rich(f.what)}</p>${f.also && f.also.length ? `<p>It also breaks ${f.also.map(x => `<code>${esc(x)}</code>`).join(', ')}.</p>` : ''}
      ${f.later ? '<p class="fine">This one was hidden behind another problem. It shows once that is repaired.</p>' : ''}
      ${f.why.length ? '<h4>Why</h4>' : ''}${f.why.map(w => `${w.text ? `<p>${rich(w.text)}</p>` : ''}${w.at ? lines(w.at, null, 14) + (w.at.line ? `<button class="plain jump" data-s="${w.at.s}" data-e="${w.at.e}">Show ${w.at.end > w.at.line ? `lines ${w.at.line} to ${w.at.end}` : `line ${w.at.line}`} in the SQL</button>` : '') : ''}`).join('')}
      ${f.sql.length ? `<h4>Corrected SQL</h4>${f.note ? `<p>${rich(f.note)}</p>` : ''}<pre class="fix" tabindex="0" aria-label="Corrected SQL">${esc(f.sql.join('\n'))}</pre><button class="btn small line" data-copy="${i}">Copy this SQL</button>` : f.note ? `<p>${rich(f.note)}</p>` : ''}</div>
    </details>`;
  }

  MMA.board = { box, order, finding, tell, sum, face, NAME, HEAD, VERB };
})();
;
/* home.js */
/* home.js: the drawing's switch, one live fuse box, and the copy buttons. */
(function () {
  'use strict';
  const MMA = window.MMA, { $, $$, rich, copy } = MMA.ui, B = MMA.board;
  const CAP = {
    open: 'A stranger does not need your screens. They ask the database directly. With no rule in the way, it hands them every row.',
    safe: 'The stranger still goes past your screens. The rule stops them, and the data stays where it is.'
  };
  $$('[data-fig]').forEach(b => { b.onclick = () => { const k = b.dataset.fig; $('#fig').classList.toggle('safe', k === 'safe'); $('#cap').textContent = CAP[k]; $$('[data-fig]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); }; });

  /* the same check as the tool, on the sample's bookings table */
  const res = MMA.full(MMA.samples.list[0].sql); let view = 'now';
  const panel = () => (view === 'now' ? res.now : res.then).panels.find(p => p.name === 'bookings');
  $('#mini').innerHTML = `<div class="flip" role="group" aria-label="Rules now or after the fix"><button data-v="now" aria-pressed="true">Now</button><button data-v="after" aria-pressed="false">After the fix</button></div>` + B.box(panel(), res.open, 0);
  const meant = $('#mini .meant'); if (meant) meant.remove();
  $('#mini').style.display = 'grid'; $('#mini').style.gap = '14px'; $('#mini').style.justifyItems = 'start';
  $('#mini').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const p = panel();
    if (b.dataset.v) { view = b.dataset.v; $$('[data-v]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); const q = panel(); $$('#mini .sw').forEach(s => { const f = B.face(q, s.dataset.p, s.dataset.a, res.open); s.className = 'sw' + (f.bad ? ' bad' : ''); $('.br', s).className = 'br ' + f.cls; $('b', s).textContent = f.word; s.setAttribute('aria-label', `${B.NAME[s.dataset.p]}, ${B.VERB[s.dataset.a]}: ${f.word}`); }); $('#mini .tell').textContent = B.sum(q, res.open); return; }
    $$('#mini .sw').forEach(s => s.classList.toggle('on', s === b)); $('#mini .tell').innerHTML = rich(B.tell(p, b.dataset.p, b.dataset.a));
  });
  $('#copyPerm').onclick = e => copy($('#perm').textContent, e.target);
})();
;