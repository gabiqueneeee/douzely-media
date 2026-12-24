/* VisitorNotes: shapes of contact details that send people off the app. Used only to warn about them in a pasted text. */
(function (VN) {
  'use strict';
  VN.CONTACT_SHAPES = [
    { id: 'wechat', re: /(?:加|添加|搜)?\s*(?:微信(?!支付)|微x|威信|薇信|徽信|V信|V❤|VX|v\s?x|wx|weixin|wechat(?!\s*pay))(?:号|ID|id)?\s*[:：]?\s*[A-Za-z][-_A-Za-z0-9]{4,19}/i, what: 'A WeChat ID' },
    { id: 'wechat2', re: /(?:加|添加|搜索?|联系)(?:我|我们|店长|客服)?的?(?:微信|微x|薇信|徽信|V信|VX|vx|wx)|(?:微信|薇信|V信|VX|vx)(?:号|群|联系|咨询|预约|下单|同号)|(?:whatsapp|telegram|QQ群?|qq群?)/i, what: 'An invitation to another messaging app' },
    { id: 'email', re: /(?:(?:邮箱|电邮|email)\s*[:：]?\s*)?[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+/i, what: 'An email address' },
    { id: 'link', re: /(?:(?:官网|网址|网站)\s*[:：]?\s*)?(?:https?:\/\/|www\.)[^\s，。、]+|(?:(?:官网|网址|网站)\s*[:：]?\s*)?[a-z0-9-]+\.(?:com|cn|hk|net|org|shop|store)(?:\.hk|\.cn)?(?:\/[^\s，。、]*)?\b/i, what: 'A web address' },
    { id: 'phone', re: /(?:(?:电话|手机|热线|致电|tel)\s*[:：]?\s*)?(?:\+\s?(?:852|86)[-\s]?\d{4}[-\s]?\d{4}\d{0,3}|(?:(?:852|86)[-\s]?)?1[3-9]\d[-\s]?\d{4}[-\s]?\d{4}|(?:852[-\s]?)?(?<![\d.,-])[2-9]\d{3}[-\s]?\d{4})(?!\d)/i, what: 'A phone number' },
    { id: 'qr', re: /二维码|扫码|掃碼|掃描|扫一扫|扫描.{0,3}码|QR\s?code/i, what: 'A QR code' }
  ];
})(window.VN = window.VN || {});
