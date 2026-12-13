// 한국어·영어 중 하나를 보여 준다. 주소 ?lang=ko|en 이 먼저, 없으면 브라우저 언어(한국어가 아니면 영어).
(function () {
  var q = new URLSearchParams(location.search).get("lang");
  var nav = (navigator.language || "en").toLowerCase();
  var lang = q === "ko" || q === "en" ? q : (nav.indexOf("ko") === 0 ? "ko" : "en");
  function set(l) {
    document.documentElement.lang = l;
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", b.dataset.set === l ? "true" : "false");
    });
    var t = document.querySelector('meta[name="title-' + l + '"]');
    if (t) document.title = t.content;
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest(".lang button");
    if (b) set(b.dataset.set);
  });
  set(lang);
})();
