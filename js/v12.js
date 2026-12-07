/* v12: video ze současného webu přímo na stránce – načte se až po kliknutí (mobil menší soubor) */
(function (d) {
  d.querySelectorAll('[data-video-inline]').forEach(function (ram) {
    var tl = ram.querySelector('button');
    if (!tl) return;
    tl.addEventListener('click', function () {
      var v = d.createElement('video');
      v.src = innerWidth < 800 ? ram.dataset.srcMobil : ram.dataset.src;
      v.controls = true; v.playsInline = true; v.preload = 'auto';
      v.setAttribute('playsinline', '');
      ram.appendChild(v);
      tl.remove();
      v.play().catch(function () {});
    });
  });
})(document);
