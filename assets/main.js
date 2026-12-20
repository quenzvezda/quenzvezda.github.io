(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.remove("no-js");

  /* ---------- Focus (Backend/.NET vs Full-Stack) ---------- */
  var FOCUSES = ["net", "fullstack"];
  var projectList = document.querySelector("[data-projects]");

  function applyFocus(focus, updateUrl) {
    if (FOCUSES.indexOf(focus) === -1) focus = "net";
    root.setAttribute("data-focus", focus);

    document.querySelectorAll("[data-focus-btn]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-focus-btn") === focus));
    });

    // Reorder project cards in the DOM so visual order, tab order and screen readers agree.
    if (projectList) {
      var key = focus === "fullstack" ? "orderFs" : "orderNet";
      Array.prototype.slice
        .call(projectList.children)
        .sort(function (a, b) { return Number(a.dataset[key]) - Number(b.dataset[key]); })
        .forEach(function (el) { projectList.appendChild(el); });
    }

    if (updateUrl) {
      var url = new URL(window.location.href);
      if (focus === "net") url.searchParams.delete("focus");
      else url.searchParams.set("focus", focus);
      history.replaceState(null, "", url.pathname + url.search + url.hash);
    }
  }

  var initial = new URLSearchParams(window.location.search).get("focus");
  if (initial === "fs" || initial === "full-stack") initial = "fullstack";
  if (initial === "dotnet" || initial === "backend" || initial === "csharp") initial = "net";
  applyFocus(initial || "net", false);

  document.querySelectorAll("[data-focus-btn]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyFocus(btn.getAttribute("data-focus-btn"), true);
    });
  });

  /* ---------- Theme ---------- */
  var themeBtn = document.querySelector("[data-theme-toggle]");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) { /* storage unavailable */ }
    });
  }

  /* ---------- Header border on scroll ---------- */
  var header = document.querySelector(".site-header");
  function onScroll() { header.classList.toggle("scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- Footer year ---------- */
  var year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());
})();
