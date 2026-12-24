/* keys.js
   The second check: keys left in front-end code.
   Anything in front-end code can be read by every visitor, so some keys must
   never be there. Fixed patterns only. Tokens are decoded in the page. */
(function (root) {
  'use strict';
  const MMA = root.MMA || (root.MMA = {});

  /* bad: must never be in the page. ok: made to be public. look: depends. */
  const KINDS = [
    [/\bsb_secret_[A-Za-z0-9_-]{8,}/g, 'bad', 'Supabase secret key', 'It skips every row rule. Whoever has it can read, change and delete all your data.'],
    [/\bsb_publishable_[A-Za-z0-9_-]{8,}/g, 'ok', 'Supabase publishable key', 'Made to be public. It is only as safe as your row rules, so check those too.'],
    [/\bsk_live_[A-Za-z0-9]{8,}/g, 'bad', 'Stripe secret key (live)', 'Whoever has it can see your customers and move money in your Stripe account.'],
    [/\brk_live_[A-Za-z0-9]{8,}/g, 'bad', 'Stripe restricted key (live)', 'It opens part of your Stripe account. It belongs on a server.'],
    [/\bsk_test_[A-Za-z0-9]{8,}/g, 'look', 'Stripe secret key (test)', 'It only reaches test data, but the live key will probably end up in the same place. Move it to a server now.'],
    [/\bpk_(live|test)_[A-Za-z0-9]{8,}/g, 'ok', 'Stripe publishable key', 'Made to be public. It can only start a payment.'],
    [/\bwhsec_[A-Za-z0-9+/=]{8,}/g, 'bad', 'Stripe webhook secret', 'With it, someone can send your server false "payment received" messages.'],
    [/\bsk-ant-[A-Za-z0-9_-]{8,}/g, 'bad', 'Anthropic API key', 'Whoever has it can use the service on your bill.'],
    [/\bsk-(?!ant-)(?:proj-|svcacct-|admin-)?[A-Za-z0-9_-]{16,}/g, 'bad', 'OpenAI-style API key', 'Whoever has it can use the service on your bill.'],
    [/\bAIza[A-Za-z0-9_-]{16,}/g, 'look', 'Google API key', 'Some Google keys are meant for web pages, others are not. Check in the Google Cloud console that this one only works on your web address and only for the service it needs.'],
    [/\bAKIA[A-Z0-9]{12,}/g, 'bad', 'AWS access key', 'Together with its secret it opens your Amazon cloud account.'],
    [/\b(ghp|gho|ghs|ghu)_[A-Za-z0-9]{16,}|\bgithub_pat_[A-Za-z0-9_]{16,}/g, 'bad', 'GitHub token', 'It can read or change your code.'],
    [/\bxox[abprs]-[A-Za-z0-9-]{10,}/g, 'bad', 'Slack token', 'It can read or post in your Slack.'],
    [/https:\/\/hooks\.slack\.com\/services\/[A-Za-z0-9/]{8,}/g, 'bad', 'Slack webhook address', 'Anyone can post messages into your Slack with it.'],
    [/\bSG\.[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}/g, 'bad', 'SendGrid key', 'Anyone can send email in your name with it.'],
    [/\bre_[A-Za-z0-9]{8,}_[A-Za-z0-9]{8,}/g, 'bad', 'Resend key', 'Anyone can send email in your name with it.'],
    [/\bkey-[0-9a-f]{32}\b/g, 'bad', 'Mailgun key', 'Anyone can send email in your name with it.'],
    [/\b\d{8,10}:AA[A-Za-z0-9_-]{30,}/g, 'bad', 'Telegram bot token', 'It gives full control of the bot.'],
    [/-----BEGIN (?:[A-Z]+ )?PRIVATE KEY-----/g, 'bad', 'Private key', 'It proves to other services that they are talking to you. It must stay on a server.'],
    [/\b(?:postgres(?:ql)?|mysql|mongodb(?:\+srv)?|redis):\/\/[^\s:'"`@]+:[^\s'"`@]+@[^\s'"`]+/g, 'bad', 'Database address with password', 'It opens the whole database directly and skips every rule.']
  ];
  const SERVER_WORDS = /service_?role|secret|private_?key|password|webhook_?secret|database_url|admin_key/i;

  function decode(part) {
    try {
      const b = part.replace(/-/g, '+').replace(/_/g, '/'), bin = atob(b + '==='.slice((b.length + 3) % 4));
      return JSON.parse(decodeURIComponent([...bin].map(c => '%' + c.charCodeAt(0).toString(16).padStart(2, '0')).join('')));
    } catch (e) { return null; }
  }
  /* never show a whole key again, not even in the report */
  const mask = k => { const s = k.replace(/:\/\/([^:]+):[^@]+@/, '://$1:hidden@'); if (s !== k) return s.length > 46 ? s.slice(0, 46) + '...' : s; return k.length <= 16 ? k.slice(0, 6) + '...' : k.slice(0, 11) + '...' + k.slice(-4); };
  const day = s => { const d = new Date(s * 1000); return Number.isNaN(d.getTime()) ? null : d.toISOString().slice(0, 10); };

  function scan(raw) {
    const text = String(raw || '').replace(/\r\n?/g, '\n'), lineOf = MMA.sql.lineFinder(text), found = [], taken = [];
    const add = (s, e, verdict, name, what, more) => { if (taken.some(t => s < t[1] && e > t[0])) return; taken.push([s, e]); found.push(Object.assign({ s, e, line: lineOf(s), verdict, name, what, shown: mask(text.slice(s, e)) }, more)); };
    let m;
    /* signed tokens: look inside to tell the public one from the master key */
    const jwt = /\beyJ[A-Za-z0-9_-]{6,}\.(eyJ[A-Za-z0-9_-]{6,})\.[A-Za-z0-9_-]{4,}/g;
    while ((m = jwt.exec(text))) {
      const c = decode(m[1]), s = m.index, e = s + m[0].length; if (!c) continue;
      const until = c.exp ? day(c.exp) : null, inside = { role: c.role || null, until };
      if (c.role === 'service_role') add(s, e, 'bad', 'Supabase service_role key', 'This is the master key. It skips every row rule, so whoever copies it can read, change and delete all your data.', inside);
      else if (c.role === 'anon') add(s, e, 'ok', 'Supabase anon key', 'Made to be public. It is only as safe as your row rules, so check those too.', inside);
      else add(s, e, 'look', 'Signed token', c.sub || c.email ? 'It belongs to one person and may let others act as them until it runs out. A real person\'s token must not be written into code.' : 'The checker can read it but does not know what it opens. Find out which service gave it to you.', inside);
    }
    KINDS.forEach(([re, verdict, name, what]) => { re.lastIndex = 0; while ((m = re.exec(text))) add(m.index, m.index + m[0].length, verdict, name, what); });
    /* names that say "secret" but are published because of how they start */
    const env = /\b(?:VITE_|NEXT_PUBLIC_|EXPO_PUBLIC_|REACT_APP_|PUBLIC_|NUXT_PUBLIC_|GATSBY_)[A-Z0-9_]+/g, names = new Set();
    while ((m = env.exec(text))) {
      if (!SERVER_WORDS.test(m[0]) || names.has(m[0])) continue; names.add(m[0]);
      const line = lineOf(m.index); if (found.some(f => f.line === line && f.verdict === 'bad')) continue;
      add(m.index, m.index + m[0].length, 'bad', 'Secret with a public name', 'Values whose name starts like this are copied into the page for every visitor. The name says it is a secret.', { shown: m[0] });
    }
    /* checks that only happen in the browser */
    const local = /(?:localStorage|sessionStorage)\.getItem\(\s*['"`](\w*(?:admin|role|premium|paid)\w*)['"`]\s*\)/gi;
    while ((m = local.exec(text))) add(m.index, m.index + m[0].length, 'look', 'Right decided in the browser', `Any visitor can set "${m[1]}" by hand. Use it to show or hide a button if you like, but the row rules must decide who gets the data.`, { shown: m[0].slice(0, 60) });
    const adm = /\.auth\.admin\.\w+/g; while ((m = adm.exec(text))) add(m.index, m.index + m[0].length, 'look', 'Admin function in front-end code', 'These functions only work with the master key, which must never be in the page. Move this step to a server function.', { shown: m[0] });
    const order = { bad: 0, look: 1, ok: 2 };
    return found.sort((a, b) => order[a.verdict] - order[b.verdict] || a.s - b.s);
  }

  const STEPS = ['Make a new key in that service and switch the old one off. Deleting it from the code is not enough: it stays in old versions and in copies.', 'Keep the new key in the settings of a server function, never in the page.', 'Let the page call your server function, and let that function use the key.', 'Look in that service for use you do not recognise since the key went online.'];
  MMA.keys = { scan, STEPS };
  if (typeof module !== 'undefined' && module.exports) module.exports = MMA;
})(typeof window !== 'undefined' ? window : globalThis);
