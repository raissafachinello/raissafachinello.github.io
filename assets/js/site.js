/*
 * Navegação do site (substitui o agency.min.js do tema original).
 * - Rolagem suave até a seção, descontando a altura real do menu fixo
 * - Menu do celular: fecha ao tocar num link, fora dele ou no Esc; trava a página atrás
 * - Destaca no menu a seção que está na tela
 * - Menu encolhe ao rolar (telas grandes)
 */
(function ($) {
  "use strict";

  var nav = document.getElementById("mainNav");
  if (!nav) { return; }
  var $collapse = $("#navbarResponsive");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Altura do menu fechado, usada na rolagem e no scroll-padding do CSS
  // (inclui a barra "Adultos e idosos / Infantil" do celular; desconta a lista do menu se estiver aberta)
  function navHeight() {
    var open = $collapse.hasClass("show") || $collapse.hasClass("collapsing");
    return nav.offsetHeight - (open ? $collapse.outerHeight() : 0);
  }
  // Altura que o menu terá numa posição de rolagem (ele encolhe depois de 100px)
  function navHeightAt(y) {
    var had = nav.classList.contains("navbar-shrink");
    nav.classList.add("no-anim");
    nav.classList.toggle("navbar-shrink", y > 100);
    var h = navHeight();
    nav.classList.toggle("navbar-shrink", had);
    void nav.offsetHeight;
    nav.classList.remove("no-anim");
    return h;
  }
  function updateNavHeight() {
    document.documentElement.style.setProperty("--nav-h", Math.round(navHeight()) + "px");
  }

  // Fundo escuro atrás do menu aberto
  var backdrop = document.createElement("div");
  backdrop.className = "nav-backdrop";
  document.body.appendChild(backdrop);
  backdrop.addEventListener("click", function () { $collapse.collapse("hide"); });

  $collapse.on("show.bs.collapse", function () {
    document.body.classList.add("menu-open");
    nav.querySelector(".navbar-toggler").setAttribute("aria-label", "Fechar menu");
  });
  $collapse.on("hide.bs.collapse", function () {
    document.body.classList.remove("menu-open");
    nav.querySelector(".navbar-toggler").setAttribute("aria-label", "Abrir menu");
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && $collapse.hasClass("show")) { $collapse.collapse("hide"); }
  });

  // Rolagem suave para links "#secao" da própria página
  $(document).on("click", 'a[href*="#"]:not([href="#"])', function (e) {
    var samePage = this.pathname.replace(/^\//, "") === location.pathname.replace(/^\//, "") &&
                   this.hostname === location.hostname;
    if (!samePage) { return; }
    var target = document.getElementById(this.hash.slice(1));
    if (!target) { return; }
    e.preventDefault();

    var hash = this.hash;
    var go = function () {
      var y = target.getBoundingClientRect().top + window.pageYOffset;
      var top = y - navHeightAt(y - navHeight()) + 1;
      window.scrollTo({ top: Math.max(top, 0), behavior: reduceMotion ? "auto" : "smooth" });
      if (history.replaceState) { history.replaceState(null, "", hash); }
    };

    if ($collapse.hasClass("show")) {
      // Espera o menu fechar para calcular a posição certa
      $collapse.one("hidden.bs.collapse", go).collapse("hide");
    } else {
      go();
    }
  });

  // Fecha o menu ao tocar em qualquer link dele (inclusive para outras páginas)
  $collapse.on("click", "a", function () {
    if ($collapse.hasClass("show") && !this.hash) { $collapse.collapse("hide"); }
  });

  // Menu encolhe depois de rolar um pouco
  function shrink() { nav.classList.toggle("navbar-shrink", window.pageYOffset > 100); }

  // Destaque da seção atual no menu
  function spy() {
    $("body").scrollspy("dispose");
    $("body").scrollspy({ target: "#mainNav", offset: Math.round(navHeight()) + 24 });
  }

  updateNavHeight();
  shrink();
  spy();
  window.addEventListener("scroll", shrink, { passive: true });
  window.addEventListener("resize", function () {
    if ($collapse.hasClass("show") && window.innerWidth >= 1200) { $collapse.collapse("hide"); }
    updateNavHeight();
    spy();
  });
  // A altura muda quando o menu encolhe
  nav.addEventListener("transitionend", updateNavHeight);
})(jQuery);
