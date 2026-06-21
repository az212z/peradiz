/* ===== Peradiz - main.js (vanilla, guarded) ===== */
(function () {
  "use strict";
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var isTouch = window.matchMedia && window.matchMedia("(hover: none)").matches;

  /* ---- Preloader (always hides, with fallback) ---- */
  function hidePreloader() {
    var pl = document.getElementById("preloader");
    if (pl) { pl.classList.add("hide"); setTimeout(function () { pl.style.display = "none"; }, 550); }
  }
  window.addEventListener("load", function () { setTimeout(hidePreloader, 350); });
  setTimeout(hidePreloader, 1200); // safety fallback

  /* ---- Header scrolled state ---- */
  var header = document.getElementById("header");
  function onScrollHeader() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 40);
  }
  onScrollHeader();
  window.addEventListener("scroll", onScrollHeader, { passive: true });

  /* ---- Mobile menu ---- */
  var burger = document.getElementById("burger");
  var menu = document.getElementById("mobileMenu");
  var closeBtn = document.getElementById("mobileClose");
  function openMenu() {
    if (!menu) return;
    menu.classList.add("open"); menu.setAttribute("aria-hidden", "false");
    if (burger) burger.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }
  function closeMenu() {
    if (!menu) return;
    menu.classList.remove("open"); menu.setAttribute("aria-hidden", "true");
    if (burger) burger.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }
  if (burger) burger.addEventListener("click", openMenu);
  if (closeBtn) closeBtn.addEventListener("click", closeMenu);
  if (menu) {
    menu.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", closeMenu); });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { closeMenu(); closeLightbox(); }
  });

  /* ---- Scroll reveal (IntersectionObserver + fallback) ---- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          var el = en.target;
          var sibs = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
          el.style.transitionDelay = Math.min(sibs, 5) * 70 + "ms";
          el.classList.add("in");
          io.unobserve(el);
        }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -8% 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); }); // fallback: show all
  }

  /* ---- Mandala petals (decorative) ---- */
  (function buildMandala() {
    var grp = document.querySelector(".m-petals");
    if (!grp) return;
    var ns = "http://www.w3.org/2000/svg";
    for (var i = 0; i < 12; i++) {
      var p = document.createElementNS(ns, "path");
      p.setAttribute("d", "M200 104 C220 140 220 160 200 196 C180 160 180 140 200 104 Z");
      p.setAttribute("fill", "none");
      p.setAttribute("stroke", "currentColor");
      p.setAttribute("stroke-width", "0.9");
      p.setAttribute("transform", "rotate(" + (i * 30) + " 200 200)");
      p.setAttribute("pathLength", "100");
      grp.appendChild(p);
    }
  })();

  /* ---- Spice particles ---- */
  (function spice() {
    if (reduce) return;
    var box = document.getElementById("spiceParticles");
    if (!box) return;
    for (var i = 0; i < 14; i++) {
      var s = document.createElement("i");
      s.style.left = Math.random() * 100 + "%";
      var dur = 9 + Math.random() * 8;
      s.style.animationDuration = dur + "s";
      s.style.animationDelay = (-Math.random() * dur) + "s";
      var sc = 0.6 + Math.random() * 0.9;
      s.style.transform = "scale(" + sc + ")";
      box.appendChild(s);
    }
  })();

  /* ---- Hero parallax (pointer + scroll, off on touch/reduce) ---- */
  var heroPhoto = document.querySelector(".hero-photo");
  if (heroPhoto && !reduce && !isTouch) {
    var px = 0, py = 0, sy = 0;
    window.addEventListener("pointermove", function (e) {
      px = (e.clientX / window.innerWidth - 0.5) * 12;
      py = (e.clientY / window.innerHeight - 0.5) * 12;
    }, { passive: true });
    window.addEventListener("scroll", function () { sy = window.scrollY * 0.06; }, { passive: true });
    (function raf() {
      heroPhoto.style.transform = "translate3d(" + (-px) + "px," + (py - sy) + "px,0)";
      requestAnimationFrame(raf);
    })();
  }

  /* ---- Magnetic buttons ---- */
  if (!reduce && !isTouch) {
    document.querySelectorAll(".magnetic").forEach(function (btn) {
      btn.addEventListener("pointermove", function (e) {
        var r = btn.getBoundingClientRect();
        var mx = e.clientX - r.left - r.width / 2;
        var my = e.clientY - r.top - r.height / 2;
        btn.style.transform = "translate(" + mx * 0.18 + "px," + my * 0.22 + "px)";
      });
      btn.addEventListener("pointerleave", function () { btn.style.transform = ""; });
    });
  }

  /* ---- Count-up (rating + reviews) ---- */
  function animateCount(el) {
    var target = parseFloat(el.getAttribute("data-count"));
    if (isNaN(target)) return;
    var decimals = el.getAttribute("data-count").indexOf(".") > -1 ? 1 : 0;
    if (reduce) { el.textContent = formatNum(target, decimals); return; }
    var start = performance.now(), dur = 1400;
    function step(now) {
      var t = Math.min((now - start) / dur, 1);
      var eased = 1 - Math.pow(1 - t, 3);
      el.textContent = formatNum(target * eased, decimals);
      if (t < 1) requestAnimationFrame(step);
      else el.textContent = formatNum(target, decimals);
    }
    requestAnimationFrame(step);
  }
  function formatNum(n, dec) {
    if (dec > 0) return n.toFixed(dec);
    return Math.round(n).toLocaleString("en-US");
  }
  var counters = document.querySelectorAll("[data-count]");
  if ("IntersectionObserver" in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { animateCount(en.target); cio.unobserve(en.target); }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (c) { cio.observe(c); });
  } else {
    counters.forEach(function (c) { animateCount(c); });
  }

  /* ---- Lightbox ---- */
  var lb = document.getElementById("lightbox");
  var lbImg = document.getElementById("lbImg");
  var lbClose = document.getElementById("lbClose");
  function openLightbox(src) {
    if (!lb || !lbImg) return;
    lbImg.setAttribute("src", src);
    lb.classList.add("open"); lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function closeLightbox() {
    if (!lb) return;
    lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
  document.querySelectorAll(".g-item").forEach(function (it) {
    it.addEventListener("click", function () { openLightbox(it.getAttribute("data-img")); });
  });
  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lb) lb.addEventListener("click", function (e) { if (e.target === lb) closeLightbox(); });

  /* ---- Toast ---- */
  var toastEl = document.getElementById("toast");
  var toastTimer;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show"); toastEl.setAttribute("aria-hidden", "false");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("show"); toastEl.setAttribute("aria-hidden", "true");
    }, 4000);
  }

  /* ---- Reservation form ---- */
  var form = document.getElementById("reserveForm");
  var WA = "966570245766";
  function setErr(id, msg) {
    var field = document.getElementById(id).closest(".field");
    var err = field.querySelector(".err");
    if (msg) { field.classList.add("invalid"); if (err) err.textContent = msg; }
    else { field.classList.remove("invalid"); if (err) err.textContent = ""; }
  }
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("rName").value.trim();
      var phone = document.getElementById("rPhone").value.trim();
      var guests = document.getElementById("rGuests").value;
      var time = document.getElementById("rTime").value.trim();
      var note = document.getElementById("rNote").value.trim();
      var ok = true;
      if (!name) { setErr("rName", "الرجاء كتابة الاسم"); ok = false; } else setErr("rName", "");
      if (!/^0?5\d{8}$/.test(phone.replace(/\s/g, ""))) { setErr("rPhone", "أدخل رقم جوال سعودي صحيح"); ok = false; } else setErr("rPhone", "");
      if (!guests) { setErr("rGuests", "اختر عدد الضيوف"); ok = false; } else setErr("rGuests", "");
      if (!ok) {
        var firstInvalid = form.querySelector(".field.invalid input, .field.invalid select");
        if (firstInvalid) firstInvalid.focus();
        return;
      }
      // localStorage demo
      try {
        var record = { name: name, phone: phone, guests: guests, time: time, note: note, at: new Date().toISOString() };
        var all = JSON.parse(localStorage.getItem("peradiz_reservations") || "[]");
        all.push(record); localStorage.setItem("peradiz_reservations", JSON.stringify(all));
      } catch (err) {}

      var msg = "السلام عليكم، أرغب بحجز طاولة في مطعم بيراديز.%0a" +
        "الاسم: " + encodeURIComponent(name) + "%0a" +
        "الجوال: " + encodeURIComponent(phone) + "%0a" +
        "عدد الضيوف: " + encodeURIComponent(guests) +
        (time ? "%0aالوقت المفضّل: " + encodeURIComponent(time) : "") +
        (note ? "%0aملاحظات: " + encodeURIComponent(note) : "");
      toast("تم تجهيز حجزك ✓ يفتح واتساب الآن");
      setTimeout(function () {
        window.open("https://wa.me/" + WA + "?text=" + msg, "_blank");
      }, 650);
      form.reset();
    });
  }
})();
