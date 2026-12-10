/* Em celulares, abre o aplicativo do WhatsApp direto, sem a página intermediária do wa.me.
   No computador (e sem JavaScript) continua valendo o link https://wa.me normal. */
(function () {
  if (!/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) return;
  var links = document.querySelectorAll('a[href^="https://wa.me/"]');
  for (var i = 0; i < links.length; i++) {
    var a = links[i];
    try {
      var u = new URL(a.href);
      var phone = u.pathname.replace("/", "");
      var text = u.searchParams.get("text") || "";
      a.href = "whatsapp://send?phone=" + phone + (text ? "&text=" + encodeURIComponent(text) : "");
      a.removeAttribute("target");
      a.removeAttribute("rel");
    } catch (e) {}
  }
})();
