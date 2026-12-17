/* Dr. Bassem Abukanon — preview behaviour.
   Two rules this file exists to keep:
   1. The loader only ever covers paint; the hero is already painted underneath it,
      so no hero element is animated in or hidden at any moment.
   2. Reveal-on-scroll is armed by this script, after measuring, and only for blocks
      that sit below the first viewport. If the script fails, nothing is hidden. */

(function () {
  var html = document.documentElement;

  /* ---------- loader ---------- */
  var MIN_VISIBLE = 260;
  var MAX_VISIBLE = 900;
  var started = Date.now();
  var done = false;

  function lift() {
    if (done) return;
    done = true;
    var wait = Math.max(0, MIN_VISIBLE - (Date.now() - started));
    window.setTimeout(function () {
      html.classList.remove("is-loading");
      html.classList.add("is-loaded");
    }, wait);
  }

  window.setTimeout(lift, MAX_VISIBLE);
  if (document.readyState === "complete") {
    lift();
  } else {
    window.addEventListener("load", function () {
      if (document.fonts && document.fonts.ready && document.fonts.ready.then) {
        document.fonts.ready.then(lift).catch(lift);
      } else {
        lift();
      }
    });
  }

  /* ---------- sticky header hairline ---------- */
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      if (window.scrollY > 8) header.classList.add("is-scrolled");
      else header.classList.remove("is-scrolled");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- reveal below the fold ---------- */
  var blocks = document.querySelectorAll("[data-reveal]");
  if (blocks.length && "IntersectionObserver" in window) {
    var viewport = window.innerHeight || 800;
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.05 }
    );
    Array.prototype.forEach.call(blocks, function (el) {
      var top = el.getBoundingClientRect().top;
      if (top < viewport * 0.92) return; /* in the first view: leave it visible */
      el.classList.add("is-armed");
      io.observe(el);
    });
  }

  /* ---------- before/after component slot ----------
     The shared component lands as assets/cases.js and defines
     window.mountBeforeAfter(container). Until it exists the section stays
     hidden rather than shipping a placeholder that pretends to be results. */
  var slot = document.getElementById("case-slot");
  var casesSection = document.getElementById("illustrations");
  if (slot && typeof window.mountBeforeAfter === "function") {
    try {
      var mounted = window.mountBeforeAfter(slot);
      if (mounted && casesSection) casesSection.hidden = false;
    } catch (err) {
      /* leave the slot hidden if the component throws */
    }
  }
  /* ---------- unbreakable numerals ----------
     Arabic-Indic digits allow a line break between any two of them, so a figure
     can split with the tail on the next line. Every run of Arabic-Indic digits
     is wrapped in a nowrap span so it stays one token. */
  (function () {
    var re = /[\u0660-\u0669][\u0660-\u0669\u066B\u066C]*/g;
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (node) {
      if (!re.test(node.nodeValue)) { re.lastIndex = 0; return; }
      re.lastIndex = 0;
      if (node.parentNode && node.parentNode.closest && node.parentNode.closest(".nw")) return;
      var frag = document.createDocumentFragment();
      var text = node.nodeValue, last = 0, m;
      while ((m = re.exec(text))) {
        if (m.index > last) frag.appendChild(document.createTextNode(text.slice(last, m.index)));
        var span = document.createElement("span");
        span.className = "nw";
        span.textContent = m[0];
        frag.appendChild(span);
        last = m.index + m[0].length;
      }
      if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
      node.parentNode.replaceChild(frag, node);
    });
  })();
})();
