/* engine.js */
/* engine.js: the rules that decide when an email leaves, waits or is cancelled.
   No screen code in here, so the rules can be tested on their own.

   Time is counted in minutes on the shopper's own clock. Day 1 starts at minute 0.

   The rules, in order of strength:
   1. Unsubscribed: nothing goes out. This beats everything else.
   2. No yes, no email: only people who joined the list get these emails.
   3. An order ends the flow: reminders and "first order" emails are cancelled.
   4. Quiet hours: nothing between 21:00 and 8:00. What was due then leaves at 8:00.
   5. At most one of these emails in 24 hours. If two want the same day,
      the welcome goes first, then the basket reminder, then the others. */
(function (root) {
  'use strict';
  var SO = root.SO = root.SO || {};

  var HOUR = 60, DAY = 24 * HOUR;
  var QUIET_FROM = 21 * HOUR, QUIET_TO = 8 * HOUR;
  var GAP = DAY;                       // at least this long between two emails
  var START = 10 * HOUR + 2;           // the story starts on day 1 at 10:02

  // The eight emails, by flow. Each one waits a while after the one before it
  // (the first of each flow waits after the thing that starts the flow).
  var FLOWS = { welcome: ['w1', 'w2', 'w3'], basket: ['b1', 'b2'], comeback: ['c1', 'c2', 'c3'] };
  var ALL = ['w1', 'w2', 'w3', 'b1', 'b2', 'c1', 'c2', 'c3'];
  var FLOW_OF = {}, STEP = {};
  Object.keys(FLOWS).forEach(function (f) { FLOWS[f].forEach(function (id, i) { FLOW_OF[id] = f; STEP[id] = i; }); });
  // Lower number goes first when two emails want the same 24 hours.
  var RANK = { w1: 0, b1: 1, b2: 1, w2: 2, w3: 2, c1: 3, c2: 3, c3: 3 };

  // Days without an order before the first come-back email.
  // Things that run out: a few days before the last one is finished.
  function daysBack(shop) {
    if (shop && shop.type === 'runs') {
      var d = Math.round(Number(shop.lasts));
      if (!isFinite(d) || d < 1) d = 30;
      d = Math.min(365, d);
      return Math.max(3, d - (d > 14 ? 5 : 2));
    }
    return 60;
  }

  function waits(back) {
    return {
      w1: 0, w2: 2 * DAY, w3: 3 * DAY,
      b1: HOUR, b2: DAY,
      c1: back * DAY, c2: 10 * DAY, c3: 20 * DAY
    };
  }

  function clock(t) { return ((t % DAY) + DAY) % DAY; }
  function isQuiet(t) { var m = clock(t); return m >= QUIET_FROM || m < QUIET_TO; }
  function morningAfter(t) {
    var midnight = t - clock(t);
    return clock(t) >= QUIET_FROM ? midnight + DAY + QUIET_TO : midnight + QUIET_TO;
  }

  // The first moment an email may leave, given when it was wanted and when the last one left.
  function firstAllowed(wanted, last) {
    var t = wanted, why = [];
    if (last !== null && t < last + GAP) { t = last + GAP; why.push('gap'); }
    if (isQuiet(t)) { t = morningAfter(t); why.push('quiet'); }
    return { t: t, why: why };
  }

  function create(opts) {
    opts = opts || {};
    return {
      t: START, back: opts.back || 60,
      inShop: true, consent: false, unsubAt: null,
      basket: null,                    // { at, leftAt, run }
      orders: [], letters: [], log: [], runs: 0, serial: 0,
      visits: [{ id: 'v0', t0: START, t1: START, acts: [] }],
      lastSent: null
    };
  }

  /* ---------- planning ---------- */

  function waiting(S) { return S.letters.filter(function (l) { return l.status === 'waiting'; }); }

  // Gives every waiting email its time, following rules 4 and 5.
  function plan(S) {
    var W = waits(S.back), last = S.lastSent, todo = waiting(S), placed = {};
    var changes = [];
    // when an earlier email of the same run has already left, the next one counts from there
    S.letters.forEach(function (l) { if (l.status === 'sent') placed[l.run] = l.at; });
    while (todo.length) {
      // in each run, only the next email can be placed
      var heads = {}, list = [];
      todo.forEach(function (l) { if (!heads[l.run] || STEP[l.key] < STEP[heads[l.run].key]) heads[l.run] = l; });
      Object.keys(heads).forEach(function (r) {
        var l = heads[r], want = l.base === null ? placed[r] + W[l.key] : l.base, a = firstAllowed(Math.max(want, S.t), last);
        list.push({ l: l, want: want, t: a.t, why: a.why });
      });
      list.sort(function (a, b) { return a.t - b.t || RANK[a.l.key] - RANK[b.l.key] || a.l.serial - b.l.serial; });
      var pick = list[0], moved = true;
      // a more important email that wants the same 24 hours goes first
      while (moved) {
        moved = false;
        for (var i = 0; i < list.length; i++) {
          if (RANK[list[i].l.key] < RANK[pick.l.key] && list[i].t < pick.t + GAP) { list[i].before = pick; pick = list[i]; moved = true; break; }
        }
      }
      var L = pick.l, old = L.due;
      L.wanted = pick.want; L.why = pick.why.slice();
      // remember which email this one had to make room for
      L.behind = L.why.indexOf('gap') >= 0 ? (S._prev || null) : null;
      L.due = pick.t;
      if (old === null) changes.push({ type: 'plan', id: L.id, key: L.key, due: L.due, wanted: L.wanted, why: L.why, behind: L.behind });
      else if (old !== L.due) changes.push({ type: 'move', id: L.id, key: L.key, from: old, due: L.due, why: L.why, behind: L.behind });
      S._prev = L.key; last = pick.t; placed[L.run] = pick.t;
      todo.splice(todo.indexOf(L), 1);
    }
    S._prev = S.lastKey || null;
    return changes;
  }

  function addRun(S, flow, base) {
    var run = ++S.runs;
    FLOWS[flow].forEach(function (key, i) {
      S.letters.push({ id: 'L' + (++S.serial), serial: S.serial, key: key, flow: flow, run: run, base: i === 0 ? base : null, wanted: null, due: null, status: 'waiting', why: [], behind: null, reason: null });
    });
    return run;
  }

  function cancel(S, test, reason) {
    var out = [];
    waiting(S).forEach(function (l) {
      if (!test(l)) return;
      l.status = 'cancelled'; l.reason = { why: reason, t: S.t };
      out.push({ id: l.id, key: l.key, due: l.due });
    });
    out.sort(function (a, b) { return a.due - b.due; });
    return out.length ? [{ type: 'cancel', why: reason, list: out }] : [];
  }

  function note(S, kind, effects, extra) {
    var e = { t: S.t, kind: kind, effects: effects || [] };
    if (extra) Object.keys(extra).forEach(function (k) { e[k] = extra[k]; });
    S.log.push(e);
    return e;
  }

  function act(S, kind) {
    var v = S.visits[S.visits.length - 1];
    v.acts.push({ t: S.t, kind: kind }); v.t1 = S.t;
  }

  /* ---------- what the shopper does ---------- */

  // She comes (back) to the shop. "how": by herself, by the button in an email, or after a long time away.
  function visit(S, how) {
    if (S.inShop) return null;
    S.inShop = true;
    S.visits.push({ id: 'v' + S.visits.length, t0: S.t, t1: S.t, acts: [] });
    return note(S, 'visit', [], { how: how || 'self' });
  }

  function join(S) {
    if (S.consent) return null;
    var again = S.unsubAt !== null;
    S.consent = true; S.unsubAt = null;
    act(S, 'join');
    addRun(S, 'welcome', S.t);
    if (S.orders.length) {
      var due = S.orders[S.orders.length - 1] + S.back * DAY;
      addRun(S, 'comeback', due > S.t ? due : S.t + S.back * DAY);
    }
    return note(S, again ? 'rejoin' : 'join', plan(S));
  }

  function basket(S) {
    if (S.basket) return null;
    S.basket = { at: S.t, leftAt: null, run: null };
    act(S, 'basket');
    return note(S, 'basket');
  }

  function leave(S) {
    if (!S.inShop) return null;
    S.inShop = false; S.visits[S.visits.length - 1].t1 = S.t;
    if (S.visits[S.visits.length - 1].acts.length) act(S, 'leave');
    if (!S.basket) return note(S, 'leave', [], { what: S.visits[S.visits.length - 1].acts.some(function (a) { return a.kind === 'buy'; }) ? 'bought' : 'empty' });
    S.basket.leftAt = S.t;
    if (!S.consent) return note(S, 'leave', [{ type: 'none', why: S.unsubAt !== null ? 'unsub' : 'noconsent' }], { what: 'basket' });
    if (S.basket.run === null) {
      S.basket.run = addRun(S, 'basket', S.t + HOUR);
      return note(S, 'leave', plan(S), { what: 'basket' });
    }
    // she was back and left again: what is still waiting is timed again from now
    var W = waits(S.back), left = waiting(S).filter(function (l) { return l.run === S.basket.run; });
    if (!left.length) return note(S, 'leave', [{ type: 'none', why: 'done' }], { what: 'basket' });
    left.sort(function (a, b) { return STEP[a.key] - STEP[b.key]; });
    left[0].base = S.t + W[left[0].key];
    return note(S, 'leave', plan(S), { what: 'basket' });
  }

  function buy(S) {
    act(S, 'buy');
    S.orders.push(S.t); S.basket = null;
    // the very first hello still goes out: she asked for it
    var gone = cancel(S, function (l) { return l.key !== 'w1'; }, 'bought');
    if (S.consent) addRun(S, 'comeback', S.t + S.back * DAY);
    var effects = gone.concat(plan(S));
    if (!S.consent) effects.push({ type: 'none', why: S.unsubAt !== null ? 'unsub' : 'noconsent' });
    return note(S, 'buy', effects);
  }

  function unsubscribe(S) {
    if (!S.consent) return null;
    S.consent = false; S.unsubAt = S.t;
    if (S.inShop) act(S, 'unsub');
    var gone = cancel(S, function () { return true; }, 'unsub');
    return note(S, 'unsub', gone);
  }

  /* ---------- time ---------- */

  // The next letterbox ahead: an email that will leave, or one that stays shut.
  function nextStop(S, onlyWaiting) {
    var list = S.letters.filter(function (l) {
      return l.status === 'waiting' || (!onlyWaiting && l.status === 'cancelled' && l.due > S.t && !l.passed);
    });
    list.sort(function (a, b) { return a.due - b.due || a.serial - b.serial; });
    return list[0] || null;
  }

  // She reaches that letterbox. If the email is still allowed, it leaves now.
  function arrive(S, l) {
    if (l.due > S.t) S.t = l.due;
    if (l.status === 'cancelled') { l.passed = true; return note(S, 'shut', [], { id: l.id, key: l.key, reason: l.reason }); }
    if (!S.consent) { l.status = 'cancelled'; l.reason = { why: S.unsubAt !== null ? 'unsub' : 'noconsent', t: S.t }; return note(S, 'shut', [], { id: l.id, key: l.key, reason: l.reason }); }
    l.status = 'sent'; l.at = S.t; S.lastSent = S.t; S.lastKey = l.key; S._prev = l.key;
    var e = note(S, 'sent', [], { id: l.id, key: l.key, waited: l.why.slice(), wanted: l.wanted, behind: l.behind });
    e.effects = plan(S).filter(function (c) { return c.type === 'move'; });
    return e;
  }

  // Lets time pass until "to", sending whatever is due on the way.
  function advance(S, to) {
    var l;
    while ((l = nextStop(S)) && l.due <= to) arrive(S, l);
    if (to > S.t) S.t = to;
  }

  SO.engine = {
    HOUR: HOUR, DAY: DAY, START: START, QUIET_FROM: QUIET_FROM, QUIET_TO: QUIET_TO, GAP: GAP,
    FLOWS: FLOWS, ALL: ALL, FLOW_OF: FLOW_OF, STEP: STEP,
    daysBack: daysBack, waits: waits, clock: clock, isQuiet: isQuiet, morningAfter: morningAfter, firstAllowed: firstAllowed,
    create: create, visit: visit, join: join, basket: basket, leave: leave, buy: buy, unsubscribe: unsubscribe,
    waiting: waiting, nextStop: nextStop, arrive: arrive, advance: advance
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = SO.engine;
})(typeof window !== 'undefined' ? window : globalThis);
;
/* copy-en.js */
/* copy-en.js: the English texts of the eight emails.

   How to read this file
   - s = subject, p = preview line, body = the email, kind = the paragraph that
     depends on the product, button = the words on the button.
   - warm / plain / playful are the three voices. They are written separately:
     "plain" says "we" and uses lists, the other two say "I".
   - one / runs / gift are the three kinds of product: kept for years, runs out, bought as a present.
   - {shop} {sell} {product} {price} ... are filled in with the owner's own words.
     <<detail| ... >> is used only when that field is filled in, <<!detail| ... >> only when it is empty.
   - @kind @item @detail @delivery @code @button mark where those parts go.
   - The product name is never the subject of a verb that changes with the plural,
     so "the Morning cup" and "the Linen napkins" both read well.
   - A subject or button given as [long, short] uses the short one when the product name is too long. */
(function (root) {
  'use strict';
  var SO = root.SO = root.SO || {};
  SO.copy = SO.copy || {};
  SO.copy.en = {
    hello: { warm: 'Hello {name},', plain: 'Hello {name},', playful: 'Hi {name},' },
    helloAll: { warm: 'Hello,', plain: 'Hello,', playful: 'Hello,' },
    bye: { warm: 'Take care,', plain: '', playful: 'Waving from behind the counter,' },
    foot: 'You get this email because you joined the list at {shop}.',
    unsub: 'Unsubscribe',
    codeLabel: 'Your code',

    w1: {
      s: { warm: 'Welcome to {shop}', plain: 'You’re on the list at {shop}', playful: 'Welcome in. Mind the step' },
      p: {
        warm: 'A short hello, and what you can expect from me.',
        plain: 'What we’ll send you, and how often.',
        playful: 'It’s a small shop. I’m glad you found the door.'
      },
      body: {
        warm: [
          'Thank you for joining us. <<sign|I’m {sign}, and I look after {shop}.>><<!sign|I look after {shop}.>><<sell| We sell {sell}.>>',
          '@kind',
          'You’ll hear from me twice more this week. After that I’ll write when there’s something worth your time.',
          '@button',
          'If you have a question, reply to this email. It comes to me.'
        ],
        plain: [
          'You’re on the {shop} list.<<sell| We sell {sell}.>> This is what we’ll send you:',
          { list: ['Two more short emails this week: one thing worth knowing, and where to start.', 'After that, an email when there’s news.', 'A link at the bottom of each one, if you want to stop.'] },
          '@kind',
          '@button',
          'Questions? Reply to this email. A person will answer.'
        ],
        playful: [
          'Welcome in. Mind the step, it’s a small shop.',
          '<<sign|I’m {sign}. >><<sell|I sell {sell}, and I can talk about that for longer than is polite.>>',
          '@kind',
          '@button',
          'You’ll get two more short emails this week. After that I need a good reason to write. A new arrival counts. Being bored on a Tuesday doesn’t.'
        ]
      },
      kind: {
        warm: {
          one: 'What you buy here should stay with you for years, so there’s no hurry. Look around, change your mind, come back to it.',
          runs: 'What I sell gets used up, which is the whole point of it. If something becomes a habit, you’ll know where to find more.',
          gift: 'If you’re here for a present, tell me who it’s for and I’ll help you choose. It’s my favourite part of the job.'
        },
        plain: {
          one: 'What we sell is meant to be kept. Take the time you need.',
          runs: 'When you find something you like, ordering it again takes a minute.',
          gift: 'Buying for someone else? Tell us the date and we’ll say whether it can arrive in time.'
        },
        playful: {
          one: 'Take your time. Nothing here goes stale.',
          runs: 'Fair warning: what I sell has a habit of running out on Sundays.',
          gift: 'If you’re here about a birthday you nearly forgot, you’re in good company. Tell me who it’s for.'
        }
      },
      button: { warm: 'Look around the shop', plain: 'See the shop', playful: 'Come on in' }
    },

    w2: {
      s: {
        warm: 'The first thing I’d tell you',
        plain: ['One thing to know about the {product}', 'One thing to know before you buy'],
        playful: 'A small confession'
      },
      p: {
        warm: 'A minute to read. It helps when you choose.',
        plain: 'And how to ask us anything else.',
        playful: 'It comes up sooner or later, so I may as well say it.'
      },
      body: {
        warm: [
          '<<detail|If you and I were standing in front of the {product}, this is the first thing I’d tell you:>><<!detail|If you and I were standing in the shop, this is what I’d tell you: go with the one you keep looking back at. You’ve often decided before you know it.>>',
          '@detail',
          '<<detail|You can’t see that in a photo, so I wanted you to hear it from me.>>',
          '@kind',
          '@button'
        ],
        plain: [
          '<<detail|One thing worth knowing about the {product} before you buy:>><<!detail|One thing worth knowing before you buy: the person who answers your emails is the person who runs the shop. Ask first, order second.>>',
          '@detail',
          '@kind',
          '@button',
          'Reply to this email if you’d like to know more.'
        ],
        playful: [
          '<<detail|There’s something I tell everyone about the {product}, usually before they’ve asked.>><<!detail|I was going to send you the whole story of the shop. Then I remembered you have a life. The short version: small shop, real person, honest answers.>>',
          '@detail',
          '<<detail|There. You’ve had most of the tour.>>',
          '@kind',
          '@button'
        ]
      },
      kind: {
        warm: {
          one: 'If you’re choosing something to keep for years, ask me first. Size, colour, how it wears. I’d rather answer three questions than have you guess.',
          runs: 'If you’re not sure, order one and use it for a few weeks. You’ll know whether it has earned its place.',
          gift: 'If it’s for somebody else, reply and tell me a little about them. I’d rather answer three questions than have you worry about it.'
        },
        plain: {
          one: 'You’ll have it for a long time, so check the size and the details first. If something isn’t on the page, ask us.',
          runs: 'New to it? Order one. Order more when you know you like it.',
          gift: 'Buying it as a present? Send us two lines about the person and we’ll tell you whether it’s a good choice.'
        },
        playful: {
          one: 'If you’re wondering about size or colour, ask me. It’s quicker than guessing wrong, and I enjoy it more than I should.',
          runs: 'Never tried it? Start with one. If it’s gone in a week, you have your answer.',
          gift: 'If it’s for somebody difficult, describe them in one sentence. I like a challenge.'
        }
      },
      button: { warm: ['See the {product}', 'Take a look'], plain: ['See the {product}', 'See it in the shop'], playful: ['Show me the {product}', 'Show me'] }
    },

    w3: {
      s: {
        warm: 'If you’re not sure where to start',
        plain: ['Where to start: the {product}', 'Where to start'],
        playful: 'Start here. I would'
      },
      p: {
        warm: 'I’d begin with the {product}.',
        plain: 'What it costs and how it gets to you.',
        playful: 'One suggestion. I kept the other eleven to myself.'
      },
      body: {
        warm: [
          'If a friend asked me where to start, I’d hand them the {product}.',
          '@item',
          '@kind',
          '@delivery',
          '@button',
          'This is the last of my hello emails. From now on I’ll write when there’s something to tell you.'
        ],
        plain: [
          'If you’d like to try us, start with the {product}.',
          '@item',
          '@kind',
          '@delivery',
          '@button',
          'This was the last welcome email. After this, we write when there’s news.'
        ],
        playful: [
          'I could send you a list of my twelve favourites. You’d close it at number three. So I picked one.',
          '@item',
          '@kind',
          '@delivery',
          '@button',
          'That’s the end of my welcome speech. Thank you for sitting through it.'
        ]
      },
      kind: {
        warm: {
          one: 'It’s the kind of thing you buy once, live with, and end up fond of.',
          runs: 'It’s an easy first order. One is enough to know whether you’ll want another.',
          gift: 'It’s also what I’d choose for somebody I don’t know very well. It’s hard to get wrong.'
        },
        plain: {
          one: 'You buy it once and use it for years.',
          runs: 'One is enough to know whether it suits you.',
          gift: 'For a present, order a few days early. Then you won’t have to chase a parcel.'
        },
        playful: {
          one: 'Buy it once and you won’t need another. That’s terrible for business and very good for you.',
          runs: 'Careful with the first one. That’s how it starts.',
          gift: 'It works for birthdays, thank-yous, and people who say they don’t want anything.'
        }
      },
      button: { warm: ['See the {product}', 'Take a look'], plain: ['See the {product}', 'See it in the shop'], playful: 'Show me' }
    },

    b1: {
      s: {
        warm: 'Your basket is still here',
        plain: 'You left something in your basket',
        playful: 'Still in your basket, being very patient'
      },
      p: {
        warm: 'The {product}, just as you left it.',
        plain: 'The {product}<<price|, {price}>>. The link takes you back.',
        playful: 'No rush. Nobody here is tapping their foot.'
      },
      body: {
        warm: [
          'You left the {product} in your basket, so I’m sending you the way back.',
          '@item',
          '@kind',
          '@button',
          'If something went wrong on the page, reply and tell me. I’ll sort it out with you.'
        ],
        plain: [
          'You left this in your basket:',
          '@item',
          'You haven’t been charged. The button takes you back to where you were.',
          '@kind',
          '@button',
          'If the checkout didn’t work, reply and tell us what you saw.'
        ],
        playful: [
          'You got as far as the basket. Then the phone rang, or the pasta boiled over, or you remembered you’re trying to buy fewer things. All fair.',
          '@item',
          '@kind',
          '@button',
          'If it was the website’s fault, tell me and I’ll have a word with it.'
        ]
      },
      kind: {
        warm: {
          one: 'There’s no rush. You’d have it for years, so sleep on it if you like.',
          runs: 'If you went to check whether there’s still some at home, good idea. Your basket will wait.',
          gift: 'If it’s a present and you’re still deciding, take your time. If there’s a date, tell me, and I’ll say whether it can get there.'
        },
        plain: {
          one: 'If you’d rather think about it first, that’s fine.',
          runs: 'If you still have enough at home, leave it for now.',
          gift: 'If it’s for a certain date, leave a few days for delivery.'
        },
        playful: {
          one: 'Take a night to think about it. If you’re still thinking about it tomorrow, that’s your answer.',
          runs: 'Go and check the cupboard. I’ll wait here.',
          gift: 'If it’s a present: yes, they’ll like it. If it’s for you and you’re calling it a present, they’ll like it even more.'
        }
      },
      button: { warm: 'Back to my basket', plain: 'Go to my basket', playful: 'Take me back' }
    },

    b2: {
      s: {
        warm: 'Before you decide',
        plain: 'Your basket: delivery and questions',
        playful: 'My last word on the basket'
      },
      p: {
        warm: 'Delivery, questions, and then I’ll leave you in peace.',
        plain: 'This is our last email about it.',
        playful: 'Then I’ll go back to sweeping the floor.'
      },
      body: {
        warm: [
          'Your basket still has the {product} in it. If you’re undecided, this is what I’d want to know in your place.',
          '@delivery',
          'Anything else, reply and ask. You’ll get a straight answer, even if the answer is that it isn’t right for you.',
          '@code',
          '@kind',
          '@button',
          'I won’t write about this basket again.'
        ],
        plain: [
          'You still have the {product} in your basket.',
          '@item',
          '@delivery',
          '@code',
          '@button',
          '@kind',
          'Questions? Reply to this email.'
        ],
        playful: [
          'One reminder is helpful. Two is fine. Three is your aunt. This is number two, so it’s also the last.',
          '@delivery',
          '@code',
          '@kind',
          '@button'
        ]
      },
      code: {
        warm: 'If it helps you decide, this takes {pct}% off your basket<<newprice|, which makes it {newprice}>>.',
        plain: 'This code takes {pct}% off<<newprice|: {newprice} instead of {price}>>.',
        playful: 'And since you’ve read this far, {pct}% off<<newprice|. That makes it {newprice}>>.'
      },
      kind: {
        warm: {
          one: 'And if you’d rather wait a month, wait. It’ll still be a good idea then.',
          runs: 'And if there’s plenty left at home, keep this email for the day there isn’t.',
          gift: 'If it’s for a certain day, count back from it and give the post a few days extra.'
        },
        plain: {
          one: 'If it isn’t for you, do nothing. We won’t remind you again.',
          runs: 'If you don’t need it yet, do nothing. We won’t remind you again.',
          gift: 'If you’ve found another present, do nothing. We won’t remind you again.'
        },
        playful: {
          one: 'If the answer is no, that’s a perfectly good answer. The {product} will get over it.',
          runs: 'If the cupboard turned out to be full, well played. See you when it isn’t.',
          gift: 'If you’ve gone for a voucher instead, I’ll say no more about it.'
        }
      },
      button: { warm: 'Finish my order', plain: 'Finish my order', playful: 'All right, take me back' }
    },

    c1: {
      s: {
        warm: { one: ['How are you getting on with the {product}?', 'How are you getting on?'], runs: 'Running low?', gift: 'Did they like it?' },
        plain: { one: 'Is everything all right with your order?', runs: ['Time to order the {product} again?', 'Time to order again?'], gift: 'Do you need another present?' },
        playful: { one: 'So, how is it working out?', runs: 'Go on, check how much is left', gift: 'Well? Did they like it?' }
      },
      p: {
        warm: { one: 'It’s been {since}. I’d like to know.', runs: 'Order now and the next one gets there before the last one ends.', gift: 'And a thought about the next birthday.' },
        plain: { one: 'If something is wrong, tell us.', runs: 'One lasts about {lasts} days.', gift: 'The same again, or an idea for someone else.' },
        playful: { one: 'Part of the family, or back of the cupboard?', runs: 'I’ll wait here.', gift: 'I’ve been wondering for {since}.' }
      },
      body: {
        warm: {
          one: [
            'It’s been {since} since your order, and I was wondering how you’re getting on with the {product}.',
            'If something isn’t right, tell me. I’d rather know.',
            'If all is well, come and see what’s changed in the shop. You don’t need a list.',
            '@button'
          ],
          runs: [
            'If you’ve been using the {product} most days, you’re probably getting near the end.',
            '@item',
            'Order now and the next one should be there before the last of it goes.',
            '@delivery',
            '@button',
            'If there’s plenty left, ignore me. You know your cupboard better than I do.'
          ],
          gift: [
            '{Since} ago you bought the {product}. If it was a present, I hope you were there when they opened it.',
            'There’s usually another birthday not far behind. If you’d like an idea, reply with two lines about the person. I’ll suggest one thing, and I’ll say why.',
            '@button'
          ]
        },
        plain: {
          one: [
            'You ordered the {product} {since} ago. Two quick questions.',
            { list: ['Is everything as it should be? If not, reply and we’ll look at it.', 'Is there something else you need? The shop is one tap away.'] },
            '@button'
          ],
          runs: [
            'You ordered the {product} {since} ago. One lasts about {lasts} days, so you may be running low.',
            '@item',
            '@delivery',
            '@button',
            'Not yet? Keep this email for later.'
          ],
          gift: [
            'You ordered the {product} {since} ago. If you need another present, there are two ways to do it.',
            { list: ['Order the same again. The button takes you there.', 'Reply with the person, the date and your budget. We’ll send back one suggestion.'] },
            '@button'
          ]
        },
        playful: {
          one: [
            'It’s been {since}. By now the {product} will have joined the family or moved to the back of a cupboard. I’d like to know which.',
            'If it’s the family: good. Come and see what else needs a home.',
            'If it’s the cupboard: tell me why. I can take it.',
            '@button'
          ],
          runs: [
            'By my maths you have a few days left. After that it’s you, an empty shelf and regret.',
            '@item',
            '@delivery',
            '@button',
            'If my maths is wrong, enjoy being right.'
          ],
          gift: [
            '{Since} ago you bought the {product}. I’ve been wondering ever since: did they like it, or did you keep it?',
            'Either way, somebody you know has a birthday soon. Somebody always does.',
            '@button'
          ]
        }
      },
      button: {
        warm: { one: 'See what’s new', runs: 'Order it again', gift: 'Find the next present' },
        plain: { one: 'Go to the shop', runs: 'Order it again', gift: 'See the shop' },
        playful: { one: 'Come and look', runs: 'Save me from the empty shelf', gift: 'Find something for them' }
      }
    },

    c2: {
      s: {
        warm: { one: 'May I ask you something?', runs: 'Did it suit you?', gift: 'Who’s next on your list?' },
        plain: { one: 'One question for you', runs: ['Not ordering the {product} again?', 'Not ordering again?'], gift: 'Looking for a present?' },
        playful: { one: 'I need your opinion', runs: 'Was it something I said?', gift: 'Quick, whose birthday is it?' }
      },
      p: {
        warm: { one: 'One line is plenty. I read the answers.', runs: 'One line is plenty. It helps me choose.', gift: 'Tell me about them and I’ll send one idea.' },
        plain: { one: 'What did you look for here and not find?', runs: 'If something was wrong with it, tell us.', gift: 'Three things we need to know, one suggestion back.' },
        playful: { one: 'There’s an empty shelf and I have a pencil.', runs: 'Be honest. I can take it.', gift: 'I don’t know, but you do.' }
      },
      body: {
        warm: {
          one: [
            'I’m thinking about what to bring into the shop next, and I’d like to ask somebody who has already bought from me.',
            'What would you be glad to find here? Another colour, another size, something I haven’t thought of? One line is plenty.',
            '@code',
            '@button'
          ],
          runs: [
            'You haven’t ordered the {product} again, and I’d like to know why. Not quite right? Too much of it? Or not finished yet?',
            'One line is plenty. It helps me decide what to keep in the shop.',
            '@code',
            '@button'
          ],
          gift: [
            'Birthdays, new homes, thank-yous. There’s usually somebody.',
            'Tell me who’s next and what you’d like to spend. I’ll write back with one idea.',
            '@code',
            '@button'
          ]
        },
        plain: {
          one: [
            'We’re deciding what to stock next, and we have one question: what did you look for here and not find?',
            'Reply with a line. We read them all.',
            '@code',
            '@button'
          ],
          runs: [
            'You haven’t ordered the {product} again. Was something wrong with it?',
            'Reply with a line and we’ll see what we can do. If you haven’t finished it yet, forget we asked.',
            '@code',
            '@button'
          ],
          gift: [
            'If you need a present in the next few weeks, reply with three things:',
            { list: ['who it’s for', 'the date', 'your budget'] },
            'We’ll send back one suggestion.',
            '@code',
            '@button'
          ]
        },
        playful: {
          one: [
            'I’m standing in front of an empty shelf with a pencil behind my ear. What should go on it?',
            'Another colour? Another size? Something so good that I’ll pretend I thought of it? One line is plenty.',
            '@code',
            '@button'
          ],
          runs: [
            'You tried the {product}, and then it went quiet. Did you use it all, or is some of it hiding behind the rice?',
            'Either answer is useful. The first one is better for my mood.',
            '@code',
            '@button'
          ],
          gift: [
            'There’s a birthday coming. I don’t know whose, but you do.',
            'Tell me one thing about them. I’ll send back one idea, and you can take the credit.',
            '@code',
            '@button'
          ]
        }
      },
      code: {
        warm: 'If you’d like to order again, this takes {pct}% off.',
        plain: 'This code takes {pct}% off your next order.',
        playful: 'There’s {pct}% off waiting as well. I’m not above bribery.'
      },
      button: {
        warm: { one: 'Visit the shop', runs: 'Order it again', gift: 'See the shop' },
        plain: { one: 'Go to the shop', runs: 'Order it again', gift: 'See the shop' },
        playful: { one: 'Look at the shelves', runs: 'One more, please', gift: 'Look for ideas' }
      }
    },

    c3: {
      s: { warm: 'Shall I stop writing?', plain: 'Do you still want our emails?', playful: 'Is this goodbye?' },
      p: {
        warm: 'If I don’t hear from you, this is my last email.',
        plain: 'Yes: press the button. No: do nothing.',
        playful: 'Press the button, or let me go gently.'
      },
      body: {
        warm: [
          'I haven’t heard from you for a while, and that’s all right. Inboxes are full enough.',
          'If you’d like to keep hearing from me, press the button and you’ll stay on the list. If not, you don’t have to do anything. This will be my last email.',
          '@button',
          '@kind'
        ],
        plain: [
          'You haven’t ordered or clicked for a while, so we’re checking.',
          { list: ['To stay on the list, press the button.', 'To leave, do nothing. We’ll stop writing.'] },
          '@button',
          '@kind'
        ],
        playful: [
          'I’ve written. You’ve been busy. I’ve pretended not to notice.',
          'If you’d like me to stay in your inbox, press the button. If not, do nothing and I’ll slip out quietly. No slammed doors.',
          '@button',
          '@kind'
        ]
      },
      kind: {
        warm: {
          one: 'Thank you for your order back then. I hope it serves you well for years.',
          runs: 'Thank you for trying the {product}. If you ever run out of whatever replaced it, you know where I am.',
          gift: 'Thank you for trusting me with a present. I don’t take that lightly.'
        },
        plain: {
          one: 'You can order at any time, on the list or not.',
          runs: 'You can order again at any time, on the list or not.',
          gift: 'If you need a present one day, the shop is open, on the list or not.'
        },
        playful: {
          one: 'You can keep the {product}, of course.',
          runs: 'If you ever find yourself in front of an empty shelf, you know where I am.',
          gift: 'And if a birthday sneaks up on you, I’ll be here, pretending I knew.'
        }
      },
      button: { warm: 'Keep me on the list', plain: 'Yes, keep me on the list', playful: 'Stay' }
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
;
/* data.js */
/* data.js: three invented sample shops, in three languages. Nothing here is a real business. */
(function (root) {
  'use strict';
  var SO = root.SO = root.SO || {};
  // what does not depend on the language
  var base = {
    pots: { type: 'one', tone: 'warm', colour: '#1E6B52', lasts: 30 },
    tea: { type: 'runs', tone: 'playful', colour: '#8A4A12', lasts: 30 },
    gifts: { type: 'gift', tone: 'plain', colour: '#274B8C', lasts: 30 }
  };
  var words = {
    en: {
      pots: { shop: 'Fog Lane Pottery', sell: 'handmade stoneware cups and bowls', product: 'Morning cup', price: '280', cur: 'HK$', detail: 'Each one is thrown by hand, so no two are quite the same.', delivery: 'Three working days in Hong Kong, HK$40.', sign: 'Clara' },
      tea: { shop: 'Ten Past Tea', sell: 'loose leaf tea', product: 'Breakfast tea', price: '95', cur: 'HK$', detail: 'It’s a little stronger than most, so three minutes in the pot is plenty.', delivery: 'Two working days in Hong Kong, free from HK$300.', sign: 'Jonas' },
      gifts: { shop: 'The Small Hours', sell: 'candles and cards', product: 'Winter candle', price: '240', cur: 'HK$', detail: 'It burns for about forty hours and smells of pine.', delivery: 'Sent the next working day. Allow three days.', sign: 'Inès' }
    },
    fr: {
      pots: { shop: 'Atelier Brume', sell: 'des tasses et des bols en grès faits main', product: 'la tasse du matin', price: '32', cur: '€', detail: 'Chaque pièce est tournée à la main, alors aucune ne ressemble tout à fait à une autre.', delivery: 'Trois jours ouvrés en France, 5 €.', sign: 'Claire' },
      tea: { shop: 'Dix Heures Dix', sell: 'du thé en feuilles', product: 'le thé du matin', price: '9,50', cur: '€', detail: 'Il est un peu plus corsé que les autres : trois minutes dans la théière suffisent.', delivery: 'Deux jours ouvrés en France, offerte dès 40 €.', sign: 'Jonas' },
      gifts: { shop: 'Les Petites Heures', sell: 'des bougies et des cartes', product: 'la bougie d’hiver', price: '26', cur: '€', detail: 'Elle brûle une quarantaine d’heures et sent le pin.', delivery: 'Envoi le jour ouvré suivant. Comptez trois jours.', sign: 'Inès' }
    },
    zh: {
      pots: { shop: '霧巷陶室', sell: '手造陶杯和陶碗', product: '早晨陶杯', price: '280', cur: 'HK$', detail: '每一件都是手拉坯，沒有兩件是完全一樣的。', delivery: '香港境內三個工作天送達，運費 HK$40。', sign: '嘉敏' },
      tea: { shop: '十點十分茶店', sell: '原片茶葉', product: '早餐茶', price: '95', cur: 'HK$', detail: '茶味比一般的濃一點，泡三分鐘就足夠。', delivery: '香港境內兩個工作天送達，滿 HK$300 免運費。', sign: '阿朗' },
      gifts: { shop: '小夜燭舍', sell: '蠟燭和賀卡', product: '冬日蠟燭', price: '240', cur: 'HK$', detail: '大約可以燃燒四十小時，有松木的香味。', delivery: '下一個工作天寄出，請預留三天。', sign: '伊妮' }
    }
  };
  SO.sampleNames = ['pots', 'tea', 'gifts'];
  SO.sample = function (which, lang) {
    var o = { sample: which, lang: lang, discount: false, pct: '10', code: 'HELLO10' }, b = base[which], w = words[lang][which], k;
    for (k in b) o[k] = b[k];
    for (k in w) o[k] = w[k];
    return o;
  };
  SO.currencies = ['HK$', 'US$', '€', '£', 'CA$', 'A$', 'S$', 'NT$', 'JP¥'];
})(typeof window !== 'undefined' ? window : globalThis);
;