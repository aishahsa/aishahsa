// Lightbox: every image and video on the site opens in a gallery view. Nothing to set up per file:
// any <img> or <video> that isn't already a link joins the page's gallery, in page order.
(function () {
  var box = document.getElementById("lightbox");
  if (!box) return;
  var tiles = [];
  document.querySelectorAll("img, video").forEach(function (el) {
    if (el.closest("a, dialog, .hdr-wrap, .foot")) return;
    var b = el.closest("button");
    if (!b) {
      b = document.createElement("button");
      b.type = "button"; b.className = "img";
      var name = el.getAttribute("alt") || el.getAttribute("aria-label");
      b.setAttribute("aria-label", box.dataset.view + (name ? ": " + name : ""));
      el.before(b); b.appendChild(el);
    }
    tiles.push(b);
  });
  if (!tiles.length) return;
  var media = box.querySelector(".lb-media"), title = box.querySelector(".lb-title"), count = box.querySelector(".lb-count");
  var cur = 0;
  box.classList.toggle("is-single", tiles.length === 1);
  function show(i) {
    cur = (i + tiles.length) % tiles.length;
    var b = tiles[cur], src = b.querySelector("img,video");
    media.textContent = "";
    var el = src.cloneNode(true);
    if (el.tagName === "VIDEO") el.controls = true;
    el.removeAttribute("loading");
    media.appendChild(el);
    title.textContent = "";
    // Explorations tiles carry a title and link; everywhere else uses the figure caption
    var fig = b.closest("figure"), cap = fig && fig.querySelector("figcaption");
    var t = b.dataset.title || (cap && cap.textContent.trim()) || "", url = b.dataset.url;
    var label;
    if (url) { label = document.createElement("a"); label.href = url; label.textContent = t + " ↗"; } else { label = document.createTextNode(t); }
    title.appendChild(label);
    count.textContent = tiles.length > 1 ? (cur + 1) + " / " + tiles.length : "";
    box.setAttribute("aria-label", t || box.dataset.view);
  }
  tiles.forEach(function (b, i) { b.addEventListener("click", function () { show(i); box.showModal(); }); });
  box.querySelector(".lb-close").addEventListener("click", function () { box.close(); });
  box.querySelector(".lb-prev").addEventListener("click", function () { show(cur - 1); });
  box.querySelector(".lb-next").addEventListener("click", function () { show(cur + 1); });
  box.addEventListener("keydown", function (e) { if (e.key === "ArrowLeft") show(cur - 1); if (e.key === "ArrowRight") show(cur + 1); });
  // A click anywhere off the media and controls closes; closing also stops the video
  box.addEventListener("click", function (e) { if (!e.target.closest("img, video, button, a")) box.close(); });
  box.addEventListener("close", function () { media.textContent = ""; });
})();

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
      if (reduce.matches) { v.removeAttribute("autoplay"); v.pause(); v.controls = !v.closest(".img"); }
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

// Case charts on mobile: scale to the column, and open full size on tap (rule 8.4)
(() => {
  const figs = document.querySelectorAll(".bm .b-fitall");
  if (!figs.length) return;
  const fit = () => figs.forEach((f) => {
    const wrap = f.closest(".b-figwrap"), size = f.closest(".b-figsize");
    if (!wrap || !wrap.clientWidth) return;
    const k = wrap.clientWidth / f.offsetWidth;
    f.style.transform = `scale(${k})`;
    size.style.width = `${wrap.clientWidth}px`;
    size.style.height = `${Math.ceil(f.offsetHeight * k)}px`;
  });
  addEventListener("resize", fit);
  document.fonts.ready.then(fit);
  document.querySelectorAll(".bm .b-tapfull").forEach((btn) => btn.addEventListener("click", () => {
    const fig = btn.closest(".sec--board").querySelector(".bm .b-fitall");
    const dlg = document.createElement("dialog");
    dlg.className = "fullview";
    dlg.innerHTML = `<button type="button" class="fullview-close">Close</button><div class="bm b-mob"></div>`;
    const copy = fig.cloneNode(true);
    copy.style.transform = "none";
    dlg.lastElementChild.append(copy);
    btn.closest(".sec--board").append(dlg);
    dlg.querySelector(".fullview-close").addEventListener("click", () => dlg.close());
    dlg.addEventListener("close", () => dlg.remove());
    dlg.showModal();
  }));
})();

// Carousel arrows: step one slide at a time
document.querySelectorAll(".carousel").forEach(function (c) {
  var track = c.querySelector(".carousel-track"), slides = track.children;
  var btns = c.querySelectorAll(".carousel-btn");
  function left(s) { return s.getBoundingClientRect().left - track.getBoundingClientRect().left + track.scrollLeft; }
  function update() {
    btns[0].disabled = track.scrollLeft <= 1;
    btns[1].disabled = track.scrollLeft >= track.scrollWidth - track.clientWidth - 1;
  }
  btns.forEach(function (b) {
    b.addEventListener("click", function () {
      var x = track.scrollLeft, all = Array.prototype.map.call(slides, left);
      var next = b.dataset.dir === "1"
        ? all.find(function (l) { return l > x + 2; })
        : all.filter(function (l) { return l < x - 2; }).pop();
      if (next !== undefined) track.scrollTo({ left: next, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    });
  });
  track.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  window.addEventListener("load", update);
  update();
});

// Case charts on tablet and small desktop: drawings built at a fixed pixel width shrink to their column.
// Drawings inside their own scroll region (the long journey map) are left alone.
(() => {
  const figs = [...document.querySelectorAll('.sec--board .bd [style^="width:"]')]
    .filter((f) => parseFloat(f.style.width) >= 600 && f.style.width.endsWith("px") && !f.closest('[role="region"]'));
  if (!figs.length) return;
  const fit = () => figs.forEach((f) => {
    const room = f.parentElement.clientWidth;
    if (room) f.style.zoom = Math.min(1, room / parseFloat(f.style.width));
  });
  addEventListener("resize", fit);
  fit();
})();
