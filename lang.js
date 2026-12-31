// 그 페이지에 있는 언어(한국어·영어, 처리방침은 일본어도) 중 하나를 보여 준다. 주소 ?lang=ko|en|ja 가 먼저, 없으면 브라우저 언어(없는 언어면 영어).
(function () {
  var q = new URLSearchParams(location.search).get("lang");
  var nav = (navigator.language || "en").toLowerCase();
  function has(l) { return /^(ko|en|ja)$/.test(l || "") && !!document.querySelector('[data-lang="' + l + '"]'); }
  var lang = has(q) ? q : (has(nav.slice(0, 2)) ? nav.slice(0, 2) : "en");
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
