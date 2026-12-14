// Tags the Google Play buttons with where the visitor came from, so Play Console's acquisition report can tell
// TikTok, YouTube and the website apart: www.provmewrng.app/?src=tiktok -> Play referrer utm_source=tiktok.
// Reads the address only; stores nothing, sends nothing. Without this script the buttons say utm_source=website.
// The browser playable's links (a.trybtn, a.shot: provmewrng.app/play/) carry the same src on to its own Play buttons.
(function () {
  var src = new URLSearchParams(location.search).get('src');
  if (!src || !/^[a-z0-9_-]{1,24}$/.test(src)) return;
  document.querySelectorAll('a.trybtn, a.shot').forEach(function (a) {
    a.href = 'https://provmewrng.app/play/?src=' + src;
  });
  var ref = encodeURIComponent('utm_source=' + src + '&utm_medium=profile');
  document.querySelectorAll('a.gp').forEach(function (a) {
    a.href = 'https://play.google.com/store/apps/details?id=com.calunetta.provemewrong&referrer=' + ref;
  });
})();
