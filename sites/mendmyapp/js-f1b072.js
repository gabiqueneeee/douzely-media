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
/* dump.js */
/* dump.js
   A read-only query for the visitor's own SQL editor. It prints every table,
   rule, function, view, bucket and permission as SQL text for the checker.
   It reads the structure only, never the rows. */
(function (root) {
  'use strict';
  const MMA = root.MMA || (root.MMA = {});
  MMA.dumpQuery = `-- Prints the structure of your database. Reads no rows, changes nothing.
select string_agg(line, E'\\n' order by part, line) as copy_this from (
  select 1 as part, format('create table %I.%I (%s);', n.nspname, c.relname,
    (select string_agg(format('%I %s%s%s', a.attname, format_type(a.atttypid, a.atttypmod),
        case when a.attnotnull then ' not null' else '' end,
        case when a.attidentity = '' and a.attgenerated = '' and d.adbin is not null
             then ' default ' || pg_get_expr(d.adbin, d.adrelid) else '' end), ', ' order by a.attnum)
     from pg_attribute a left join pg_attrdef d on d.adrelid = a.attrelid and d.adnum = a.attnum
     where a.attrelid = c.oid and a.attnum > 0 and not a.attisdropped)) as line
  from pg_class c join pg_namespace n on n.oid = c.relnamespace
  where c.relkind in ('r', 'p') and n.nspname = 'public'
  union all
  select 0, format('create type %I.%I as enum (%s);', n.nspname, t.typname, string_agg(quote_literal(e.enumlabel), ', ' order by e.enumsortorder))
  from pg_type t join pg_enum e on e.enumtypid = t.oid join pg_namespace n on n.oid = t.typnamespace
  where n.nspname = 'public' group by n.nspname, t.typname
  union all
  select 2, format('alter table %s add constraint %I %s;', k.conrelid::regclass, k.conname, pg_get_constraintdef(k.oid))
  from pg_constraint k join pg_namespace n on n.oid = k.connamespace
  where k.contype in ('p', 'f') and n.nspname = 'public' and k.conrelid <> 0
  union all
  select 3, format('alter table %I.%I %s row level security;', n.nspname, c.relname, case when c.relrowsecurity then 'enable' else 'disable' end)
  from pg_class c join pg_namespace n on n.oid = c.relnamespace
  where c.relkind in ('r', 'p') and n.nspname = 'public'
  union all
  select 4, pg_get_functiondef(p.oid) || ';'
  from pg_proc p join pg_namespace n on n.oid = p.pronamespace
  where n.nspname in ('public', 'private') and p.prokind = 'f'
    and not exists (select 1 from pg_depend x where x.objid = p.oid and x.deptype = 'e')
  union all
  select 5, format('create policy %I on %I.%I as %s for %s to %s%s%s;', policyname, schemaname, tablename, permissive, cmd,
    array_to_string(roles, ', '), ' using (' || qual || ')', ' with check (' || with_check || ')')
  from pg_policies where schemaname in ('public', 'storage')
  union all
  select 6, format('create %sview %I.%I %sas %s', case c.relkind when 'm' then 'materialized ' else '' end, n.nspname, c.relname,
    case when c.reloptions::text ~* 'security_invoker=(true|on|1)' then 'with (security_invoker = on) ' else '' end, pg_get_viewdef(c.oid))
  from pg_class c join pg_namespace n on n.oid = c.relnamespace
  where c.relkind in ('v', 'm') and n.nspname = 'public'
  union all
  select 7, format('insert into storage.buckets (id, name, public) values (%L, %L, %s);', id, name, case when public then 'true' else 'false' end)
  from storage.buckets
  union all
  select 8, format('revoke %s on %I.%I from %I;', lower(v), n.nspname, c.relname, r)
  from pg_class c join pg_namespace n on n.oid = c.relnamespace
    cross join unnest(array['anon', 'authenticated']) r cross join unnest(array['SELECT', 'INSERT', 'UPDATE', 'DELETE']) v
  where c.relkind in ('r', 'p', 'v', 'm') and n.nspname = 'public' and not has_table_privilege(r, c.oid, v)
  union all
  select 9, format('grant %s (%s) on %I.%I to %I;', lower(g.privilege_type), string_agg(format('%I', g.column_name), ', '), g.table_schema, g.table_name, g.grantee)
  from information_schema.column_privileges g
  where g.table_schema = 'public' and g.grantee in ('anon', 'authenticated') and g.privilege_type in ('SELECT', 'INSERT', 'UPDATE')
    and not has_table_privilege(g.grantee::text, format('%I.%I', g.table_schema, g.table_name), g.privilege_type)
  group by g.privilege_type, g.table_schema, g.table_name, g.grantee
  union all
  select 10, format('revoke execute on function %s from public, %I;', p.oid::regprocedure, r)
  from pg_proc p join pg_namespace n on n.oid = p.pronamespace cross join unnest(array['anon', 'authenticated']) r
  where n.nspname = 'public' and p.prokind = 'f' and not has_function_privilege(r, p.oid, 'execute')
    and not exists (select 1 from pg_depend x where x.objid = p.oid and x.deptype = 'e')
) all_lines;`;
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
/* people.js */
/* people.js: the two-person test.
   Two phones show what the database really sends to Ana and to Ben. The rows are
   invented, the answers come from the same engine as the fuse box. */
(function () {
  'use strict';
  const MMA = window.MMA, { $, esc, rich, person } = MMA.ui, W = MMA.world, R = MMA.run, G = MMA.grid;
  const V = { after: false, table: null }; let S = null;
  const HIDE = /^(id|uuid|created_at|updated_at)$/;

  function tables() { return S.res ? S.res.now.panels.filter(p => p.kind === 'table') : []; }
  function pick() { const l = tables(), own = l.filter(p => p.owner.kind !== 'none'); return l.find(p => p.key === V.table) || own.find(p => p.name === 'bookings') || own.find(p => ['yes', 'some'].includes(p.cells.other.select.s)) || own[0] || l[0]; }

  /* the same rows, asked under the rules as they are or as corrected */
  function world(panel) {
    const res = V.after ? S.res.then : S.res.now, w = res.w, t = res.m.tables.get(panel.key), d = W.data(w);
    if (S.sample === 'walks' && panel.name === 'bookings') ['ana', 'ben'].forEach((p, i) => Object.assign(d[t.key][i], MMA.samples.people[p]));
    return { w, t, d };
  }
  function gets(x, p) {
    const cx = G.ctx(x.w, x.d, p), role = cx.who.role;
    if (x.t.rls && R.loops(x.w.m, x.t, ['select'], role)) return { err: 'The database answers with an error.' };
    if (x.t.rls && R.barred(x.w.m, x.t, ['select'], role)) return { err: 'The database answers "permission denied".' };
    const a = G.ask(() => R.seen(x.t, cx)); if (a.err) return { err: 'The database answers with an error.' }; if (a.dont) return { err: 'The checker cannot tell. ' + a.dont + ' is missing.' };
    const odd = a.find(r => !r.sure); if (odd) return { err: 'The checker cannot tell: it depends on ' + odd.dont.what + '.' };
    return { rows: a.map(r => ({ row: r.row, of: x.d[x.t.key].indexOf(r.row) ? 'ben' : 'ana' })) };
  }
  function show(v, c) { if (v === null) return 'empty'; if (v instanceof R.Time) return new Date(v.ms).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }); if (typeof v === 'boolean') return v ? 'yes' : 'no'; return R.toText(v); }
  function card(x, r, viewer) {
    const mine = r.of === viewer, cols = x.t.columns.filter(c => !HIDE.test(c.name) && !/uuid/.test(c.type.name)).slice(0, 5), title = r.of === 'ana' ? "Ana's row" : "Ben's row";
    return `<div class="card${mine ? '' : ' leak'}"><p class="of">${mine ? 'Own row' : title}</p><dl>${cols.map(c => `<div><dt>${esc(c.name.replace(/_/g, ' '))}</dt><dd>${esc(show(r.row[c.name], c))}</dd></div>`).join('') || '<div><dt>row</dt><dd>only ids</dd></div>'}</dl></div>`;
  }
  function phone(x, p) {
    const g = gets(x, p === 'ana' ? 'owner' : 'other'), n = p === 'ana' ? 'Ana' : 'Ben';
    return `<figure class="phone" data-who="${p}"><figcaption>${person(p === 'ana' ? 'owner' : 'other')}${n}'s phone</figcaption><div class="screen">${g.err ? `<p class="none">${esc(g.err)}</p>` : g.rows.length ? [...g.rows].sort(r => r.of === p ? -1 : 1).map(r => card(x, r, p)).join('') : '<p class="none">Nothing comes back.</p>'}</div></figure>`;
  }

  const TRY = [['select', 'Read Ana\'s row'], ['insert', 'Add a row in Ana\'s name'], ['update', 'Change Ana\'s row'], ['delete', 'Delete Ana\'s row']];
  function attempts(x) {
    const own = x.w.owner.get(x.t.key), nodes = G.movers(x.w, x.t).filter(n => n.t === x.t && n.how !== 'claim');
    return TRY.map(([a, label]) => {
      const o = G.drafts(x.w, x.t, 'other', x.d, nodes), r = G.tryOne(x.w, x.t, a, 'other', x.d, undefined, o), bad = r === true;
      return `<li class="${bad ? 'leak' : ''}"><span class="br ${bad ? '' : r === false ? 'no' : 'odd'}"><i></i></span><span><b>${label.replace('Add a row in Ana\'s name', own.kind === 'none' ? 'Add a row' : 'Add a row in Ana\'s name')}</b><span>${bad ? 'Done. The database lets him.' : r === false ? 'Refused.' : r.err ? 'Fails with an error.' : 'The checker cannot tell.'}</span></span></li>`;
    }).join('');
  }

  function refresh(state, force) {
    S = state; const el = $('#p-people'); if (el.hidden && !force) return;
    const p = S.res && pick();
    if (!p) { el.innerHTML = '<div class="empty"><h2>No table to test yet</h2><p>Paste your SQL in the first tab, or open a sample there.</p></div>'; return; }
    V.table = p.key; const x = world(p), l = tables(), fixed = !!S.res.sql, g = gets(x, 'stranger');
    if (!fixed) V.after = false;
    el.innerHTML = `<div class="pintro"><h2>One app, two people</h2><p>Ana and Ben are invented. Each has one row in <code>${esc(p.name)}</code>. Both phones send the same request, and this is what the database sends back.</p></div>
      <div class="pbar"><label for="ptable">Table</label><select id="ptable">${l.map(q => `<option value="${esc(q.key)}"${q === p ? ' selected' : ''}>${esc(q.name)}</option>`).join('')}</select>
      ${fixed ? `<div class="flip" role="group" aria-label="Rules now or after the fix"><button data-pv="0" aria-pressed="${!V.after}">Before</button><button data-pv="1" aria-pressed="${V.after}">After the fix</button></div>` : ''}</div>
      <p class="tag">${S.sample ? 'Sample data, invented' : 'Your rules, invented rows'}</p>
      <p class="ask req">select * from ${esc(MMA.mend.full(x.t))};</p>
      <div class="pgrid"><div class="phones">${phone(x, 'ana')}${phone(x, 'ben')}</div>
      <div class="tries"><div><h3>Ben tries more</h3><ul>${attempts(x)}</ul></div>
      <div><h3>And a stranger, without an account</h3><p class="str${g.rows && g.rows.length ? ' leak' : ''}">${person('stranger')}<span>${g.err ? esc(g.err) : g.rows.length ? `gets ${g.rows.length === 2 ? 'both rows' : 'one row'}, without opening the app at all.` : 'gets nothing.'}</span></p></div></div></div>`;
    $('#ptable').onchange = e => { V.table = e.target.value; refresh(S, true); $('#ptable').focus(); };
    el.querySelectorAll('[data-pv]').forEach(b => { b.onclick = () => { V.after = b.dataset.pv === '1'; refresh(S, true); el.querySelector(`[data-pv="${V.after ? 1 : 0}"]`).focus({ preventScroll: true }); }; });
    void rich;
  }
  MMA.people = { refresh, set: o => { Object.assign(V, o); refresh(S, true); }, V, gets, world, pick };
})();
;
/* report.js */
/* report.js: the printed report. Built only when asked, shown only on paper. */
(function () {
  'use strict';
  const MMA = window.MMA, { $, esc, rich } = MMA.ui, B = MMA.board, G = MMA.grid;
  function build(S) {
    const r = S.res, v = MMA.app.verdict(r), list = r.found.filter(f => !f.again), s = MMA.samples.list.find(x => x.id === S.sample);
    $('#report').innerHTML = `<header><p class="rm">MendMyApp</p><p>${esc(MMA.app.today())}</p></header>
      <h1>Who can read the data?</h1><p class="rs">${s ? `Sample data: ${esc(s.name)}, invented. ` : ''}<b>${esc(v.h)}.</b> ${esc(v.p)}</p>
      <table class="rg"><thead><tr><th rowspan="2">Table</th>${G.PEOPLE.map(p => `<th colspan="4">${B.NAME[p]}</th>`).join('')}</tr><tr>${G.PEOPLE.map(() => G.ACTS.map(a => `<th>${B.HEAD[a]}</th>`).join('')).join('')}</tr></thead>
      <tbody>${B.order(r.now.panels, r.open).map(p => `<tr><th>${esc(p.name)}</th>${G.PEOPLE.map(q => G.ACTS.map(a => { const f = B.face(p, q, a, r.open); return `<td class="${f.bad ? 'bad' : ''}">${f.word || 'n/a'}</td>`; }).join('')).join('')}</tr>`).join('')}</tbody></table>
      ${list.length ? `<h2>What to repair, worst first</h2><ol>${list.map(f => `<li><b>${rich(f.title)}.</b> <i>${MMA.LEVEL[f.level].name}${f.why[0] && f.why[0].at && f.why[0].at.line ? `, line ${f.why[0].at.line}` : ''}.</i> ${rich(f.what.replace(/ If it is private.*$/, ''))}</li>`).join('')}</ol>` : ''}
      <p class="rl"><b>What this check cannot see.</b> It reads the pasted text with fixed rules. It does not touch the running app, server functions or settings made by hand. "Nothing found" is not proof that the app is safe.</p>`;
  }
  MMA.report = { build, print(S) { if (!S.res) return; build(S); window.print(); } };
  window.addEventListener('beforeprint', () => { if (MMA.app && MMA.app.S.res) build(MMA.app.S); });
})();
;
/* app.js */
/* app.js: joins the checker to the page. */
(function () {
  'use strict';
  const MMA = window.MMA, { $, $$, esc, rich, say, copy, save, mail, still } = MMA.ui, B = MMA.board, KEEP = 'mendmyapp.sql';
  const S = { sample: 'walks', text: '', open: new Set(), closed: new Set(), view: 'now', res: null, sqlShown: false };
  const sql = $('#sql'), out = $('#out'), wide = () => matchMedia('(min-width: 1000px)').matches;
  const today = () => new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

  /* ---------- the editor ---------- */
  function paintEditor() {
    const n = sql.value.split('\n').length; $('#gut').textContent = Array.from({ length: n }, (_, i) => i + 1).join('\n');
    sql.style.height = 'auto'; sync();
  }
  function sync() { $('#gut').style.transform = `translateY(${-sql.scrollTop}px)`; $('#marks').style.transform = `translateY(${-sql.scrollTop}px)`; }
  function lineHeight() { return parseFloat(getComputedStyle(sql).lineHeight); }
  function markLines(a, b) { const h = lineHeight(); $('#marks').innerHTML = a ? `<i style="top:${(a - 1) * h + 12}px;height:${(b - a + 1) * h}px"></i>` : ''; }
  function jump(s, e) {
    const L = MMA.sql.lineFinder(sql.value), a = L(s), b = L(Math.max(s, e - 1)); showSql(true); markLines(a, b);
    sql.scrollTop = Math.max(0, (a - 3) * lineHeight()); sql.scrollLeft = 0; sync();
    if (!wide()) $('#edBox').scrollIntoView({ behavior: still() ? 'auto' : 'smooth', block: 'start' });
  }
  function showSql(on) { S.sqlShown = on; $('#edBox').classList.toggle('shut', !on && !!S.sample); const b = $('#showSql'); b.setAttribute('aria-expanded', String(on)); b.textContent = on ? 'Hide the SQL' : 'Show the SQL'; }

  function source() {
    const s = MMA.samples.list.find(x => x.id === S.sample);
    $('#srcTag').textContent = s ? `Sample data: ${s.name}, invented` : 'Your own SQL'; $('#srcTag').classList.toggle('mine', !s);
    $('#srcActs').hidden = !s; $('#kept').hidden = !!s || !sql.value; if (!s) $('#edBox').classList.remove('shut');
    $('#samples').innerHTML = MMA.samples.list.map(x => `<button data-sample="${x.id}" aria-pressed="${x.id === S.sample}"><b>${esc(x.name)}</b><span>${esc(x.about)}</span></button>`).join('');
  }
  function load(id) { S.sample = id; S.open.clear(); S.closed.clear(); S.view = 'now'; sql.value = MMA.samples.list.find(x => x.id === id).sql; markLines(); paintEditor(); showSql(false); source(); check(); }

  /* ---------- checking ---------- */
  function check() {
    S.text = sql.value; S.error = null;
    try { S.res = S.text.trim() ? MMA.full(S.text, { open: S.open, closed: S.closed, date: today() }) : null; }
    catch (e) { S.res = null; S.error = e; if (window.console) console.info('The checker stopped:', e.message); }
    draw();
  }
  const plural = (n, a, b) => `${n} ${n === 1 ? a : b || a + 's'}`;

  function verdict(r) {
    const f = r.found.filter(x => !x.again), n = l => f.filter(x => x.level === l).length, bad = f.filter(x => x.level <= 4).length;
    if (!bad) return { h: 'No open door found', p: `The checker looked at ${plural(r.now.panels.length, 'table')} and found nothing that lets the wrong people in. That is a good sign, not proof.` };
    const parts = [n(1) && `${n(1)} open to strangers`, n(2) && `${n(2)} open to other users`, n(3) && `${n(3)} broken for your users`, n(4) && plural(n(4), 'weak spot')].filter(Boolean);
    return { h: plural(bad, 'thing') + ' to fix', p: parts.join(', ') + '.', worst: f[0] };
  }

  function draw() {
    const r = S.res;
    if (S.error) { out.innerHTML = '<div class="empty"><h2>The checker could not read this</h2><p>Something in the text stopped it. Try one table and its rules at a time. If it happens again, write to me and I will look.</p></div>'; return; }
    if (!r) { out.innerHTML = '<div class="empty"><h2>Nothing to check yet</h2><p>Paste your SQL, or open one of the samples to see how it works.</p></div>'; return; }
    if (!r.now.panels.length) {
      out.innerHTML = `<div class="empty"><h2>No tables or rules in this text</h2><p>The checker looks for lines that start with <code>create table</code> or <code>create policy</code>. It found none.</p><p>Open "How to get your SQL" and copy the sentence into your app builder.</p></div>${unread(r)}`; return;
    }
    const v = verdict(r), after = S.view === 'after', shown = after ? r.then : r.now, list = r.found.filter(f => !f.again), left = after ? MMA.explain(r.then, { open: S.open, closed: S.closed }).filter(f => f.level <= 2) : [];
    out.innerHTML = `<div class="verdict"><h2>${esc(v.h)}</h2><p>${esc(v.p)}</p></div>
      ${r.now.m.saysRules ? '' : '<p class="warn">Your text has tables but not a single rule. Either nothing protects them, or the text is not complete. Ask your builder for the row level security settings and policies too, then check again.</p>'}
      <section class="boxes" id="boxes" aria-label="Who can do what">
        <div class="boxhead"><h2>Who gets through</h2>${r.sql ? `<div class="flip" role="group" aria-label="Show the rules as they are, or after the corrected SQL"><button data-view="now" aria-pressed="${!after}">Now</button><button data-view="after" aria-pressed="${after}">After the fix</button></div>` : ''}</div>
        <p class="key"><span class="k bad"></span>Open to people who should not get through. <span class="nb">Press a switch to read more.</span></p>
        ${left.length ? `<p class="warn">After the corrected SQL, ${plural(left.length, 'thing is', 'things are')} still open: ${left.map(f => rich(f.title)).join('. ')}. This needs a person.</p>` : ''}
        <div class="grid">${B.order(r.now.panels, r.open).map(p => shown.panels.find(q => q.key === p.key)).filter(Boolean).map((p, i) => B.box(p, r.open, i)).join('')}</div>
      </section>
      ${list.length ? `<section class="jobs" id="jobs"><h2>What to repair, worst first</h2>${list.map((f, i) => B.finding(f, i)).join('')}</section>` : ''}
      <section class="take" id="take"><h2>Take it with you</h2><div class="row">${r.sql ? '<button class="btn" id="dlSql">Download the corrected SQL</button>' : ''}<button class="btn line" id="print">Print or save the report</button></div>
        ${r.sql ? '<p class="fine">Read the SQL before you run it, and try it on a copy first. It can switch off parts of your app that relied on an open door.</p>' : ''}</section>
      ${unread(r)}
      <section class="limits"><h2>What this check cannot see</h2><ul><li>It reads what you paste. It never touches your running app.</li><li>It uses fixed rules, not a person's judgement. It does not know what your app is meant to do.</li><li>It does not see server functions, settings made by hand in a dashboard, or code outside the text.</li><li>It takes the usual Supabase permissions as given, unless your text has <code>grant</code> or <code>revoke</code> lines.</li></ul><p><b>So "nothing found" is not proof that your app is safe.</b></p></section>`;
    S.list = list;
    const n = r.found.filter(f => f.level <= 4 && !f.again);
    $('#mailMe').href = mail('Diagnosis for my app', S.sample ? 'Hello Gabriel,\n\nMy app is at: \nIt was built with: \nWhat worries me: \n' : `Hello Gabriel,\n\nMy app is at: \nIt was built with: \n\nThe free check says:\n${n.slice(0, 12).map(f => '- ' + f.title.replace(/`/g, '')).join('\n') || '- nothing open found'}\n`);
    $('#mailNote').textContent = S.sample ? 'Your own mail program opens. You see everything before it is sent.' : 'Your own mail program opens with the list of findings in it. You can read and change it before you send it.';
    if (MMA.people) MMA.people.refresh(S);
  }

  function unread(r) {
    const m = r.now.m, L = m.lineOf, items = m.problems.filter(p => p.kind !== 'refused').map(p => ({ n: L(p.at == null ? p.s : p.at), t: p.why })).concat(m.notRead.map(p => ({ n: L(p.s), t: p.why })), m.prose.slice(0, 20).map(p => ({ n: L(p.s), t: 'Not SQL: ' + p.text.slice(0, 80) })));
    return items.length ? `<details class="unread"><summary>${plural(items.length, 'part')} of your text ${items.length === 1 ? 'was' : 'were'} not read</summary><ul>${items.slice(0, 30).map(i => `<li>Line ${i.n}. ${esc(i.t)}</li>`).join('')}</ul></details>` : '';
  }

  function setView(v) {
    S.view = v; const r = S.res, shown = v === 'after' ? r.then : r.now;
    $$('[data-view]', out).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.view === v)));
    /* move the levers instead of drawing the boxes again, so people see what changes */
    $$('.box', out).forEach(el => {
      const p = shown.panels.find(q => q.key === el.dataset.key); if (!p) return;
      $$('.sw', el).forEach(b => { const f = B.face(p, b.dataset.p, b.dataset.a, r.open); b.className = 'sw' + (f.bad ? ' bad' : '') + (f.bad && f.c.s === 'some' ? ' part' : ''); $('.br', b).className = 'br ' + f.cls; $('b', b).textContent = f.word; b.setAttribute('aria-label', `${B.NAME[b.dataset.p]}, ${B.VERB[b.dataset.a]}: ${f.word === '?' ? 'cannot tell' : f.word}`); });
      $('.tell', el).textContent = B.sum(p, r.open);
    });
    const left = v === 'after' ? MMA.explain(r.then, { open: S.open, closed: S.closed }).filter(f => f.level <= 2).length : 0;
    if (left) draw(); say(v === 'after' ? 'Showing the switches after the corrected SQL' : 'Showing the switches as they are now');
  }

  /* ---------- keys ---------- */
  function drawKeys() {
    const text = $('#code').value, found = MMA.keys.scan(text), o = $('#keysOut'), bad = found.filter(f => f.verdict === 'bad'), W = { bad: 'Must not be here', look: 'Look into this', ok: 'May stay' };
    if (!text.trim()) { o.innerHTML = '<div class="empty"><h2>Nothing to check yet</h2><p>Paste your front-end code. The checker looks for keys and passwords that every visitor could copy.</p></div>'; return; }
    const src = text.split('\n');
    o.innerHTML = `<div class="verdict"><h2>${bad.length ? `${plural(bad.length, 'key')} must come out` : found.length ? 'No dangerous key found' : 'No key found'}</h2><p>${bad.length ? 'Treat them as already copied. Taking them out of the code is not enough.' : 'The checker knows the usual kinds of keys, not all of them. Nothing found is not proof.'}</p></div>
      ${found.map(f => `<article class="keycard ${f.verdict}"><header><span class="lab ${f.verdict === 'bad' ? 'l1' : ''}">${W[f.verdict]}</span><h3>${esc(f.name)}</h3></header><pre class="why" tabindex="0" aria-label="Line ${f.line}"><span data-n="${f.line}">${esc((f.shown.length < 40 && src[f.line - 1].includes(f.shown) ? src[f.line - 1].trim() : f.shown).slice(0, 90))}</span></pre><p>${esc(f.what)}</p>${f.role ? `<p class="fine">Written inside the key: role <code>${esc(f.role)}</code>${f.until ? `, valid until ${esc(f.until)}` : ''}.</p>` : ''}</article>`).join('')}
      ${bad.length ? `<section class="steps"><h2>What to do, in this order</h2><ol>${MMA.keys.STEPS.map(s => `<li>${esc(s)}</li>`).join('')}</ol></section>` : ''}`;
  }

  /* ---------- tabs ---------- */
  function tab(id, focus) {
    ['tables', 'people', 'keys'].forEach(k => { const on = k === id, t = $('#t-' + k); t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; $('#p-' + k).hidden = !on; if (on && focus) t.focus(); });
    if (id === 'people') MMA.people.refresh(S, true);
  }

  /* ---------- wiring ---------- */
  document.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if (d.sample) { load(d.sample); if (!wide()) out.scrollIntoView({ behavior: still() ? 'auto' : 'smooth' }); }
    else if (d.view) setView(d.view);
    else if (d.p && d.a) { const el = b.closest('.box'), p = (S.view === 'after' ? S.res.then : S.res.now).panels.find(q => q.key === el.dataset.key); $$('.sw', el).forEach(x => x.classList.toggle('on', x === b)); $('.tell', el).innerHTML = rich(B.tell(p, d.p, d.a)); }
    else if (d.copy) copy(S.list[+d.copy].sql.join('\n'), b);
    else if (d.s) jump(+d.s, +d.e);
    else if (b.id === 'dlSql') save('corrected-rules.sql', S.res.sql, 'application/sql;charset=utf-8');
    else if (b.id === 'print') MMA.report.print(S);
  });
  document.addEventListener('change', e => {
    const k = e.target.dataset && e.target.dataset.meant; if (!k) return;
    if (e.target.checked) { S.open.add(k); S.closed.delete(k); } else { S.open.delete(k); S.closed.add(k); }
    const y = scrollY; check(); scrollTo(0, y); const again = $$('[data-meant]').find(x => x.dataset.meant === k); if (again) again.focus({ preventScroll: true });
  });
  $('#own').onclick = () => { S.sample = null; S.open.clear(); S.closed.clear(); S.view = 'now'; sql.value = ''; markLines(); paintEditor(); source(); showSql(true); check(); sql.focus(); };
  $('#showSql').onclick = () => showSql(!S.sqlShown);
  $('#go').onclick = () => { check(); if (!wide()) out.scrollIntoView({ behavior: still() ? 'auto' : 'smooth' }); say(S.res ? verdict(S.res).h : 'Nothing to check yet'); };
  $('#clear').onclick = () => { try { localStorage.removeItem(KEEP); } catch (e) { /* storage may be blocked */ } $('#code').value = MMA.samples.frontend(); $('#keyTag').hidden = false; drawKeys(); load('walks'); say('Cleared'); };
  let timer; sql.addEventListener('input', () => {
    if (S.sample) { S.sample = null; S.open.clear(); S.closed.clear(); source(); } S.view = 'now'; markLines(); paintEditor(); $('#kept').hidden = !sql.value;
    try { if (sql.value.length < 4e5) localStorage.setItem(KEEP, sql.value); } catch (e) { /* storage may be blocked */ }
    clearTimeout(timer); timer = setTimeout(check, sql.value.length > 6e4 ? 1200 : 450);
  });
  sql.addEventListener('scroll', sync);
  $('#copyAsk').onclick = e => copy($('#askText').textContent, e.target);
  $('#copyDump').onclick = e => copy(MMA.dumpQuery, e.target);
  $('#code').addEventListener('input', () => { $('#keyTag').hidden = true; clearTimeout(timer); timer = setTimeout(drawKeys, 400); });
  $('#goKeys').onclick = () => { drawKeys(); if (!wide()) $('#keysOut').scrollIntoView({ behavior: still() ? 'auto' : 'smooth' }); };
  $('#ownKeys').onclick = () => { $('#code').value = ''; $('#keyTag').hidden = true; drawKeys(); $('#code').focus(); };
  $$('[role=tab]').forEach((t, i, all) => { t.onclick = () => tab(t.id.slice(2)); t.onkeydown = e => { const n = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (n) { e.preventDefault(); tab(all[(i + n + all.length) % all.length].id.slice(2), true); } }; });

  MMA.app = { S, load, tab, setView, showSql, jump, markLines, paintEditor, check, verdict, today };
  if (wide()) $('#sampleBox').open = true;
  $('#code').value = MMA.samples.frontend(); drawKeys();
  let mine = ''; try { mine = localStorage.getItem(KEEP) || ''; } catch (e) { /* storage may be blocked */ }
  if (mine.trim() && location.hash !== '#tour') { S.sample = null; sql.value = mine; paintEditor(); source(); showSql(true); check(); } else load('walks');
  if (location.hash === '#keys') tab('keys'); if (location.hash === '#people') tab('people');
})();
;
/* tour.js */
/* tour.js: the tool shows itself in under a minute (app.html#tour).
   It drives the real page: the same functions, the same checks. It can be paused,
   skipped and stepped through. With reduced motion the steps are still screens. */
(function () {
  'use strict';
  const MMA = window.MMA, { $, $$, still } = MMA.ui, A = MMA.app, bar = $('#tourBar');
  let live = false, paused = false, at = 0, run = 0, ring = null, held = 0;

  class Gone extends Error {}
  /* waits that stop the clock while the tour is paused */
  async function wait(ms, id) { let left = ms; while (left > 0) { await new Promise(r => setTimeout(r, 50)); if (id !== run) throw new Gone(); if (!paused) { left -= 50; held += 50; tick(); } } }

  function place(el, gap) { if (!el) return; const y = el.getBoundingClientRect().top + scrollY - (gap == null ? 14 : gap); window.scrollTo({ top: Math.max(0, y), behavior: still() ? 'instant' : 'smooth' }); }
  function spot(...els) { if (ring) ring.forEach(e => e.classList.remove('spot')); ring = els.filter(Boolean); ring.forEach(e => e.classList.add('spot')); }
  const box = name => $(`.box[data-key="${name}"]`), sw = (b, p, a) => $(`.sw[data-p="${p}"][data-a="${a}"]`, b);
  const job = () => $$('.job').find(j => j.dataset.key === 'public.bookings' && j.classList.contains('l1'));

  const STEPS = [
    { ms: 6200, say: 'This is the SQL behind an invented dog-walking app. An AI app builder wrote it, and it looks fine.', async go(id, anim) {
      A.tab('tables'); A.showSql(true); const t = $('#sql'), all = MMA.samples.list[0].sql; place($('#edBox'));
      if (anim) { const l = all.split('\n'); for (let i = 1; i <= 46; i += 1) { t.value = l.slice(0, i).join('\n'); A.paintEditor(); t.scrollTop = t.scrollHeight; await wait(75, id); } }
      t.value = all; A.paintEditor(); t.scrollTop = anim ? 9999 : 0;
    } },
    { ms: 7000, say: 'The checker invents two people, Ana and Ben. Then it tries every door for a stranger, for Ben and for Ana.', async go(id, anim) {
      A.tab('tables'); A.setView('now'); spot(); const b = box('public.bookings'), all = $$('.sw', b); place(b);
      if (anim) { const keep = all.map(s => [s.className, $('.br', s).className, $('b', s).textContent]); all.forEach(s => { s.className = 'sw'; $('.br', s).className = 'br no'; $('b', s).textContent = '\u00a0'; }); try { await wait(900, id); for (let i = 0; i < all.length; i++) { all[i].className = keep[i][0]; $('.br', all[i]).className = keep[i][1]; $('b', all[i]).textContent = keep[i][2]; await wait(260, id); } } finally { all.forEach((s, i) => { s.className = keep[i][0]; $('.br', s).className = keep[i][1]; $('b', s).textContent = keep[i][2]; }); } }
    } },
    { ms: 6400, say: 'Orange means open. A stranger without an account can read every booking, with the address and the door code.', async go() { A.tab('tables'); const b = box('public.bookings'), s = sw(b, 'stranger', 'select'); place(b); s.click(); spot(s); } },
    { ms: 7000, say: 'It shows the line to blame. A good rule sits above it, but the loose one wins. The corrected SQL is right below.', async go() { A.tab('tables'); spot(); $$('.job').forEach(j => { j.open = false; }); const j = job(); j.open = true; place(j); } },
    { ms: 7000, say: 'Here is what that means. Ben opens the app on his phone, and the database sends him Ana\'s address and door code too.', async go() { spot(); A.tab('people'); MMA.people.set({ after: false, table: 'public.bookings' }); place($('.phones'), 12); spot($('.phone[data-who=ben] .card.leak')); } },
    { ms: 6400, say: 'Same phones, same request, corrected rules. Ben gets his own booking and nothing else.', async go() { spot(); A.tab('people'); MMA.people.set({ after: true, table: 'public.bookings' }); place($('.phones'), 12); } },
    { ms: 6400, say: 'Then it tries every door again with the corrected SQL. No orange left.', async go(id, anim) { spot(); A.tab('tables'); A.setView('now'); place(box('public.bookings')); if (anim) await wait(1500, id); A.setView('after'); } },
    { ms: 5000, say: 'Take the corrected SQL and a one-page report with you. Nothing you paste leaves this browser.', async go() { A.tab('tables'); place($('#take'), 60); spot($('#dlSql'), $('#print')); } }
  ];
  const total = STEPS.reduce((n, s) => n + s.ms, 0), before = i => STEPS.slice(0, i).reduce((n, s) => n + s.ms, 0);

  function draw() {
    const calm = still();
    bar.innerHTML = `<div class="tcard" role="region" aria-label="Tour of the checker"><div class="tprog" aria-hidden="true">${STEPS.map(() => '<i><b></b></i>').join('')}</div><p id="tcap" aria-live="polite"></p><div class="tbtn">${calm ? '<button id="tback">Back</button><button id="tnext" class="main">Next</button>' : '<button id="tpause" class="main">Pause</button>'}<span id="tcount"></span><button id="tskip">Skip the tour</button></div></div>`;
    $('#tskip').onclick = () => finish();
    if (calm) { $('#tback').onclick = () => step(Math.max(0, at - 1)); $('#tnext').onclick = () => at + 1 < STEPS.length ? step(at + 1) : finish(); } else $('#tpause').onclick = () => hold(!paused);
  }
  function tick() { const s = STEPS[at], f = Math.min(1, held / s.ms); $$('.tprog b', bar).forEach((b, i) => { b.style.width = (i < at ? 100 : i === at ? f * 100 : 0) + '%'; }); }
  function hold(on) { paused = on; const b = $('#tpause'); if (b) b.textContent = on ? 'Go on' : 'Pause'; bar.classList.toggle('held', on); }

  async function step(i) {
    const id = ++run; at = i; held = 0; $('#tcap').textContent = STEPS[i].say; $('#tcount').textContent = `${i + 1} of ${STEPS.length}`; if (still()) { held = STEPS[i].ms; } tick();
    const s = STEPS[i], calm = still();
    try { await s.go(id, !calm); if (calm) return; if (s.ms > held) await wait(s.ms - held, id); if (id !== run) return; if (i + 1 < STEPS.length) step(i + 1); else finish(); }
    catch (e) { if (!(e instanceof Gone)) throw e; }
  }

  function finish() {
    run++; live = false; paused = false; spot(); A.load('walks'); A.tab('tables'); MMA.people.V.after = false; window.scrollTo({ top: 0, behavior: 'instant' });
    bar.innerHTML = `<div class="tcard end" role="region" aria-label="End of the tour"><h2>Your turn</h2><p>Look around the sample, or check your own app. It is free and you need no account.</p><div class="tbtn"><button class="main" id="tmine">Paste my own SQL</button><button id="tlook">Look around</button><button id="tagain">Play again</button></div></div>`;
    document.body.classList.remove('touring'); document.body.classList.add('toured');
    const close = () => { bar.hidden = true; document.body.classList.remove('toured'); };
    $('#tmine').onclick = () => { close(); $('#own').click(); $('#edBox').scrollIntoView({ block: 'center' }); }; $('#tlook').onclick = () => { close(); $('#main').scrollIntoView(); }; $('#tagain').onclick = start; $('#tmine').focus({ preventScroll: true });
    if (location.hash === '#tour') try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* not allowed from disk in some browsers */ }
  }

  function start() { if (live) return; live = true; paused = false; document.body.classList.remove('toured'); document.body.classList.add('touring'); bar.hidden = false; MMA.app.load('walks'); draw(); step(0); }
  /* a person who scrolls or taps wants to look: stop the clock */
  ['wheel', 'touchstart'].forEach(n => window.addEventListener(n, e => { if (live && !paused && !still() && !bar.contains(e.target)) hold(true); }, { passive: true }));
  window.addEventListener('keydown', e => { if (live && e.key === 'Escape') finish(); });
  document.addEventListener('visibilitychange', () => { if (live && document.hidden && !still()) hold(true); });
  window.addEventListener('hashchange', () => { if (location.hash === '#tour') start(); });

  MMA.tour = { start, step, finish, hold, STEPS, total, before, state: () => ({ live, paused, at }) };
  if (location.hash === '#tour') setTimeout(start, 250);
})();
;