/* Before/after gallery — ported from the shared component contract (Dr. Bassem Abukanon)
   (components/site/Gallery.tsx): same markup, same CSS classes, same
   illustration note, eager images, nothing rendered when the list is empty.

   Pairs are added here exactly as they are added to site.json's "gallery" array
   in the shared Next tree: paths relative to the repo root, no base path.

   The twelve approved files live in ba/. Case 3 and case 4 keep their v2 suffix
   because the CDN caches by path and overwriting would leave the old bytes live. */

window.GALLERY = [
  { before: "ba/case-01-before.webp", after: "ba/case-01-after.webp" },
  { before: "ba/case-02-before.webp", after: "ba/case-02-after.webp" },
  { before: "ba/case-03v2-before.webp", after: "ba/case-03v2-after.webp" },
  { before: "ba/case-04v2-before.webp", after: "ba/case-04v2-after.webp" },
  { before: "ba/case-05-before.webp", after: "ba/case-05-after.webp" },
  { before: "ba/case-06-before.webp", after: "ba/case-06-after.webp" }
];

(function () {
  var NOTE = {
    en: "These images are illustrations of typical treatment outcomes. They are not photographs of this clinic's own patients.",
    ar: "هذه الصور توضيحية لنتائج علاج نموذجية، وليست صوراً لمرضى هذه العيادة."
  };

  // The Arabic route lives one level down (/ar/), so the repo-root paths above
  // need a ../ prefix there.
  var BASE = /\/ar\//.test(window.location.pathname) ? "../" : "";

  window.mountBeforeAfter = function (container) {
    var pairs = window.GALLERY || [];
    if (!container || !pairs.length) return false;

    var lang = document.documentElement.lang === "ar" ? "ar" : "en";
    var grid = document.createElement("div");
    grid.className = "case-gallery";

    pairs.forEach(function (pair, i) {
      var fig = document.createElement("figure");
      fig.className = "case-pair";
      ["before", "after"].forEach(function (stage) {
        var cell = document.createElement("div");
        cell.className = "case-cell";
        var img = document.createElement("img");
        img.src = BASE + pair[stage];
        img.width = 1200;
        img.height = 900;
        img.alt =
          lang === "ar"
            ? (stage === "before" ? "رسم توضيحي قبل العلاج" : "رسم توضيحي بعد العلاج")
            : (stage === "before" ? "Illustration, before treatment" : "Illustration, after treatment");
        cell.appendChild(img);
        var cap = document.createElement("figcaption");
        cap.textContent =
          lang === "ar"
            ? (stage === "before" ? "قبل" : "بعد")
            : (stage === "before" ? "Before" : "After");
        cell.appendChild(cap);
        fig.appendChild(cell);
      });
      grid.appendChild(fig);
    });

    var note = document.createElement("p");
    note.className = "case-note";
    note.textContent = NOTE[lang];

    container.appendChild(grid);
    container.appendChild(note);
    return true;
  };
})();
