/* CozyScreen website: the "How it works" carousel and the Features tabs.
   Plain JavaScript, no libraries. Without JavaScript both still work: the carousel is a
   swipeable, scroll-snapping row, and the three feature panels show one after another. */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)");
  function scrollBehavior() { return reduceMotion && reduceMotion.matches ? "auto" : "smooth"; }

  /* ---------- Carousel ---------- */
  function initCarousel(root) {
    var track = root.querySelector(".carousel-track");
    var slides = Array.prototype.slice.call(track.children);
    var controls = root.querySelector(".carousel-controls");
    var dotsBox = root.querySelector(".carousel-dots");
    var prev = root.querySelector("[data-prev]");
    var next = root.querySelector("[data-next]");
    var status = root.querySelector("[data-status]");
    var count = slides.length;
    var current = 0;
    var dots = [];
    if (count < 2) return;

    root.classList.add("is-enhanced");
    controls.hidden = false;

    slides.forEach(function (slide, i) {
      var title = slide.querySelector("h3");
      var name = title ? title.textContent.trim() : "";
      slide.setAttribute("role", "group");
      slide.setAttribute("aria-roledescription", "slide");
      slide.setAttribute("aria-label", (i + 1) + " of " + count + (name ? ": " + name : ""));

      var dot = document.createElement("button");
      dot.type = "button";
      dot.className = "carousel-dot";
      dot.setAttribute("aria-label", "Step " + (i + 1) + (name ? ": " + name : ""));
      dot.addEventListener("click", function () { goTo(i, true); });
      dotsBox.appendChild(dot);
      dots.push(dot);
    });

    function render(announce) {
      slides.forEach(function (slide, i) {
        if (i === current) slide.removeAttribute("aria-hidden");
        else slide.setAttribute("aria-hidden", "true");
      });
      dots.forEach(function (dot, i) {
        if (i === current) dot.setAttribute("aria-current", "true");
        else dot.removeAttribute("aria-current");
      });
      if (announce && status) status.textContent = slides[current].getAttribute("aria-label");
    }

    function goTo(i, announce) {
      current = (i + count) % count;
      track.scrollTo({ left: slides[current].offsetLeft, behavior: scrollBehavior() });
      render(announce);
    }

    prev.addEventListener("click", function () { goTo(current - 1, true); });
    next.addEventListener("click", function () { goTo(current + 1, true); });

    // Arrow keys anywhere in the carousel (the track, the arrows or the dots).
    root.addEventListener("keydown", function (e) {
      var target = null;
      if (e.key === "ArrowLeft") target = current - 1;
      else if (e.key === "ArrowRight") target = current + 1;
      else if (e.key === "Home") target = 0;
      else if (e.key === "End") target = count - 1;
      if (target === null) return;
      e.preventDefault();
      goTo(target, true);
      if (dots.indexOf(document.activeElement) !== -1) dots[current].focus();
    });

    // Swipes and trackpad scrolls: follow the slide that snapped into view.
    var timer = null;
    function settle() {
      var width = track.clientWidth || 1;
      var i = Math.max(0, Math.min(count - 1, Math.round(track.scrollLeft / width)));
      if (i !== current) { current = i; render(true); }
    }
    track.addEventListener("scroll", function () {
      clearTimeout(timer);
      timer = setTimeout(settle, 140);
    }, { passive: true });

    // Keep the current slide in place when the window is resized or rotated.
    window.addEventListener("resize", function () {
      track.scrollTo({ left: slides[current].offsetLeft, behavior: "auto" });
    });

    render(false);
  }

  /* ---------- Tabs ---------- */
  function initTabs(root) {
    var list = root.querySelector("[role=tablist]");
    var tabs = Array.prototype.slice.call(list.querySelectorAll("[role=tab]"));
    var panels = tabs.map(function (tab) { return document.getElementById(tab.getAttribute("aria-controls")); });

    root.classList.add("is-enhanced");
    list.hidden = false;

    function select(i, focus) {
      tabs.forEach(function (tab, j) {
        var on = i === j;
        tab.setAttribute("aria-selected", on ? "true" : "false");
        tab.tabIndex = on ? 0 : -1;
        panels[j].hidden = !on;
      });
      if (focus) tabs[i].focus();
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () { select(i, false); });
      tab.addEventListener("keydown", function (e) {
        var n = tabs.length, target = null;
        if (e.key === "ArrowRight") target = (i + 1) % n;
        else if (e.key === "ArrowLeft") target = (i - 1 + n) % n;
        else if (e.key === "Home") target = 0;
        else if (e.key === "End") target = n - 1;
        if (target === null) return;
        e.preventDefault();
        select(target, true);
      });
    });

    select(0, false);
  }

  document.querySelectorAll("[data-carousel]").forEach(initCarousel);
  document.querySelectorAll("[data-tabs]").forEach(initTabs);
})();
