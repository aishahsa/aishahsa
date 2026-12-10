// Mobile menu, reduced motion. No dependencies.
(function () {
  var root = document.documentElement;

  var btn = document.querySelector(".menu-btn");
  var nav = document.getElementById("primary-nav");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Rule 7.3: anything animated stops for prefers-reduced-motion
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  function motion() {
    document.querySelectorAll("video").forEach(function (v) {
      if (reduce.matches) { v.removeAttribute("autoplay"); v.pause(); v.controls = true; }
      else { v.controls = false; var p = v.play(); if (p && p.catch) p.catch(function () {}); }
    });
  }
  // Videos: size the slot from the file's real dimensions so nothing is cropped
  document.querySelectorAll(".media video").forEach(function (v) {
    function size() {
      if (!v.videoWidth) return;
      var ar = v.videoWidth / v.videoHeight, fig = v.closest(".pfig");
      if (fig) fig.style.setProperty("--ar", ar);
    }
    if (v.readyState >= 1) size(); else v.addEventListener("loadedmetadata", size);
  });
  motion();
  if (reduce.addEventListener) reduce.addEventListener("change", motion);
})();

// Explorations lightbox
(function () {
  var box = document.getElementById("lightbox");
  if (!box) return;
  var tiles = Array.prototype.slice.call(document.querySelectorAll("#gallery .img"));
  var media = box.querySelector(".lb-media"), title = box.querySelector(".lb-title"), count = box.querySelector(".lb-count");
  var cur = 0;
  function show(i) {
    cur = (i + tiles.length) % tiles.length;
    var b = tiles[cur], src = b.querySelector("img,video");
    media.textContent = "";
    var el = src.cloneNode(true);
    if (el.tagName === "VIDEO") { el.controls = true; el.removeAttribute("loading"); }
    el.removeAttribute("loading");
    media.appendChild(el);
    title.textContent = "";
    var t = b.dataset.title, url = b.dataset.url;
    var label;
    if (url) { label = document.createElement("a"); label.href = url; label.textContent = t + " ↗"; } else { label = document.createTextNode(t); }
    title.appendChild(label);
    if (b.dataset.year) { var y = document.createElement("span"); y.className = "m"; y.textContent = b.dataset.year; title.appendChild(y); }
    count.textContent = (cur + 1) + " / " + tiles.length;
    box.setAttribute("aria-label", t + (b.dataset.year ? ", " + b.dataset.year : ""));
  }
  tiles.forEach(function (b, i) { b.addEventListener("click", function () { show(i); box.showModal(); }); });
  box.querySelector(".lb-close").addEventListener("click", function () { box.close(); });
  box.querySelector(".lb-prev").addEventListener("click", function () { show(cur - 1); });
  box.querySelector(".lb-next").addEventListener("click", function () { show(cur + 1); });
  box.addEventListener("keydown", function (e) { if (e.key === "ArrowLeft") show(cur - 1); if (e.key === "ArrowRight") show(cur + 1); });
  box.addEventListener("click", function (e) { if (e.target === box) box.close(); });
})();
