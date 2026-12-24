/* FiveDaySite: the home page.
   1. The same small site at five stages. One piece of HTML; the class d1 to d5 adds the layers.
      On wide screens five copies stand side by side. On phones one copy stays in view and
      gains a layer each time the next day scrolls past.
   2. One sentence shown in the three real designs of the tool. */
(function () {
  /* the picture that arrives on Wednesday: three bowls and a plate, drawn here */
  var ART = '<svg viewBox="0 0 240 120" preserveAspectRatio="xMidYMid slice"><path fill="#dbe6fe" d="M 0 0 h 240 v 120 h -240 z"/><path fill="#b9cbf5" d="M 0 88 h 240 v 32 h -240 z"/>' +
    '<circle cx="176" cy="54" r="40" fill="#fff"/><circle cx="176" cy="54" r="40" fill="none" stroke="#1f43a8" stroke-width="5"/><circle cx="176" cy="54" r="25" fill="none" stroke="#1f43a8" stroke-width="2"/><path d="M 164 98 h 24 v 5 h -24 z" fill="#111e3b"/>' +
    '<path d="M 30 72 h 84 a 42 30 0 0 1 -28 28 v 5 h -28 v -5 a 42 30 0 0 1 -28 -28 z" fill="#1f43a8"/><path d="M 34 48 h 76 a 38 27 0 0 1 -25 24 h -26 a 38 27 0 0 1 -25 -24 z" fill="#668fef"/><path d="M 40 26 h 64 a 32 24 0 0 1 -20 22 h -24 a 32 24 0 0 1 -20 -22 z" fill="#111e3b"/></svg>';
  function mini(day) {
    return '<div class="mini d' + day + '"><p class="m-bar"><i></i>ninefoldclay.example</p><div class="m-top"><b>Ninefold Clay</b><span class="m-btn">Write to us</span></div>' +
      '<div class="m-pic">' + ART + '<span class="m-tag t1">picture described in words</span></div><p class="m-h">We make stoneware plates and bowls for restaurants.</p><p class="m-p">For restaurants that want plates nobody else has.</p>' +
      '<div class="m-steps"><p>Choose a shape and a glaze</p><p>Try one for a week</p><p>Receive the full set</p></div><p class="m-price">From HK$180 a plate <span class="m-tag t2">contrast 13 to 1</span></p></div>';
  }
  var days = [].slice.call(document.querySelectorAll('.days > li')), pin = document.getElementById('pin');
  days.forEach(function (li, i) { li.querySelector('.shot').innerHTML = mini(i + 1); });
  pin.innerHTML = '<div class="now5">' + days.map(function (li) { return '<span class="' + li.className + '">' + li.querySelector('h3').textContent + '</span>'; }).join('') + '</div>' + mini(1);
  var phone = window.matchMedia('(max-width: 899px)'), was = 0;
  function stage() {
    if (!phone.matches) return;
    var line = pin.getBoundingClientRect().bottom + 90, d = 1;
    days.forEach(function (li, i) { if (li.getBoundingClientRect().top < line) d = i + 1; });
    if (d === was) return; was = d;
    pin.querySelector('.mini').className = 'mini d' + d;
    [].forEach.call(pin.querySelectorAll('.now5 span'), function (s, i) { s.classList.toggle('on', i < d); s.classList.toggle('cur', i === d - 1); });
  }
  window.addEventListener('scroll', stage, { passive: true }); window.addEventListener('resize', stage); stage();

  /* ---------- one sentence, three designs ---------- */
  var three = document.getElementById('three'), line = document.getElementById('line'), names = Object.keys(FDS.DESIGNS), frames = [], first = line.value;
  function state(d) {
    var a = {}; ['who', 'problem', 's1', 's2', 's3', 'f1', 'f2', 'f3', 'price', 'email', 'phone', 'place', 'hours', 'name'].forEach(function (k) { a[k] = ''; });
    var mine = FDS.tidy(line.value) !== first; a.what = line.value; a.colour = { letter: '#7a1f3d', poster: '#ffd400', catalogue: '#1f43a8' }[d];
    a.name = mine ? 'Your company' : 'Ninefold Clay'; a.email = 'hello@example.com'; if (!mine) a.who = FDS.SAMPLES.clay.a.who;
    return { a: a, t: {}, lang: 'en', design: d };
  }
  function paint() {
    frames.forEach(function (f, i) {
      var doc = f.contentDocument; if (!doc || !doc.getElementById('look')) return;
      var b = FDS.build(state(names[i])); doc.getElementById('look').textContent = b.css; doc.body.innerHTML = b.body;
      doc.body.setAttribute('inert', '');
    });
  }
  function size() { frames.forEach(function (f) { var s = f.parentNode.clientWidth / 390; f.style.transform = 'scale(' + s + ')'; f.style.height = f.parentNode.clientHeight / s + 'px'; }); }
  function build() {
    three.innerHTML = names.map(function (n) { return '<figure><div class="page"><iframe tabindex="-1" title="' + FDS.DESIGNS[n].name + ' design" scrolling="no"></iframe></div><figcaption><b>' + FDS.DESIGNS[n].name + '</b> ' + FDS.DESIGNS[n].about + '</figcaption></figure>'; }).join('');
    frames = [].slice.call(three.querySelectorAll('iframe'));
    frames.forEach(function (f) {
      f.onload = function () { paint(); size(); };
      f.srcdoc = '<!doctype html><html lang="en"><head><meta charset="utf-8">' + [].map.call(document.querySelectorAll('link.f'), function (l) { return '<link rel="stylesheet" href="' + l.href + '">'; }).join('') + '<style id="look"></style><style>html{overflow:hidden}</style></head><body></body></html>';
    });
    size();
  }
  build();
  line.addEventListener('input', paint); window.addEventListener('resize', size);
  document.getElementById('try').addEventListener('submit', function (e) {
    e.preventDefault();
    var t = FDS.tidy(line.value);
    location.href = 'app.html' + (t && t !== first ? '#w=' + encodeURIComponent(t) : '');
  });
})();
