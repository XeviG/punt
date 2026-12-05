// Classic script: warns instead of leaving dead buttons on an outdated browser engine.
(function () {
  var m = navigator.userAgent.match(/Chrome\/(\d+)/);
  if (m && Number(m[1]) < 118) addEventListener('DOMContentLoaded', function () {
    var p = document.createElement('p');
    p.style.cssText = 'padding:16px;margin:0;background:#ffe08a;color:#222';
    p.textContent = "El navegador del dispositiu és massa antic i l'app pot fallar. Actualitza «Android System WebView» i Chrome a Google Play.";
    document.body.prepend(p);
  });
})();
