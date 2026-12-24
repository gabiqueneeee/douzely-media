/* TriCard: tidies and checks phone numbers, email and web addresses, and builds the links for them. */
(function (TC) {
'use strict';
TC.tel = function (v) { v = String(v || ''); var d = v.replace(/[^\d]/g, ''); return d ? (/^\s*\+/.test(v) || (/^\s*00/.test(v) && d.length > 8) ? '+' + (v.trim()[0] === '+' ? d : d.slice(2)) : d) : ''; };
/* a Hong Kong number is 8 digits, usually written 4 and 4 */
TC.phoneHint = function (v) {
  v = String(v || '').trim(); if (!v) return '';
  var d = TC.tel(v);
  if (/[^\d\s+().\-\/]/.test(v) || d.replace('+', '').length < 5) return 'This does not look like a phone number.';
  if (d.replace('+', '').length > 15) return 'This number is too long.';
  if (d[0] !== '+') return /^\d{8}$/.test(d) ? 'Add +852 so that people abroad can call you too.' : 'Start with + and the country code, for example +852.';
  if (/^\+852/.test(d) && d.length !== 12) return 'A Hong Kong number has 8 digits after +852.';
  return '';
};
TC.fixPhone = function (v) { var d = TC.tel(v); return /^\d{8}$/.test(d) ? '+852 ' + d.slice(0, 4) + ' ' + d.slice(4) : ''; };
TC.emailHint = function (v) { v = String(v || '').trim(); return !v || /^[^\s@,;]+@[^\s@,;]+\.[^\s@,;.]{2,}$/.test(v) ? '' : 'This does not look like an email address.'; };
/* only http and https links are ever made */
TC.webLink = function (v) {
  v = String(v || '').trim(); if (!v) return '';
  if (!/^https?:\/\//i.test(v)) { if (/^[a-z][a-z0-9+.\-]*:/i.test(v)) return ''; v = 'https://' + v; }
  return /^https?:\/\/[^\s"'<>\/]+\.[^\s"'<>]+$/i.test(v) ? v : '';
};
TC.webHint = function (v) { return !String(v || '').trim() || TC.webLink(v) ? '' : 'This does not look like a web address.'; };
TC.webShort = function (v) { return String(v || '').trim().replace(/^https?:\/\//i, '').replace(/\/$/, ''); };
})(window.TC = window.TC || {});
