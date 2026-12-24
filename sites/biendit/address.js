/* BienDit: the pattern for web and email addresses. The rules leave them alone. */
(function (root) {
  var BD = root.BD = root.BD || {};
  BD.address = new RegExp('https?://\\S+|www\\.\\S+|[\\w.+-]+@[\\w-]+\\.[\\w.-]+|\\b[\\w-]+\\.(?:com|fr|be|ch|net|org|' + 'cn|hk|shop|store)\\b(?:/\\S*)?', 'gi');
})(typeof window !== 'undefined' ? window : globalThis);
