(function () {
  "use strict";

  /* ------------------------------------------------------------------
     Mobile burger menu
     ------------------------------------------------------------------ */
  var burger = document.getElementById("burgerBtn");
  var nav = document.getElementById("nav");

  if (burger && nav) {
    var closeNav = function () {
      nav.classList.remove("is-open");
      burger.setAttribute("aria-expanded", "false");
    };

    burger.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeNav);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeNav();
      }
    });
  }

  /* ------------------------------------------------------------------
     FAQ accordion
     ------------------------------------------------------------------ */
  var faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach(function (item) {
    var question = item.querySelector(".faq-question");

    if (!question) return;

    question.addEventListener("click", function () {
      var isOpen = item.classList.contains("is-open");

      faqItems.forEach(function (other) {
        other.classList.remove("is-open");
        var q = other.querySelector(".faq-question");
        if (q) q.setAttribute("aria-expanded", "false");
      });

      if (!isOpen) {
        item.classList.add("is-open");
        question.setAttribute("aria-expanded", "true");
      }
    });
  });

  /* ------------------------------------------------------------------
     Header shadow on scroll
     ------------------------------------------------------------------ */
  var header = document.querySelector(".site-header");

  if (header) {
    var toggleHeaderState = function () {
      if (window.scrollY > 8) {
        header.style.boxShadow = "0 12px 40px -20px rgba(0,0,0,0.6)";
      } else {
        header.style.boxShadow = "none";
      }
    };

    window.addEventListener("scroll", toggleHeaderState, { passive: true });
    toggleHeaderState();
  }
})();
