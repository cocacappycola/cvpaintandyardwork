/* =========================================================
   CV Paint and Yardwork LLC — script.js
   Small, dependency-free enhancements.
   ========================================================= */
(function () {
  "use strict";

  /* ---------- Mobile nav toggle ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.getElementById("nav-menu");

  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });

    // Close the menu after tapping a link (mobile).
    menu.addEventListener("click", function (e) {
      if (e.target.tagName === "A" && menu.classList.contains("open")) {
        menu.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open menu");
      }
    });
  }

  /* ---------- Auto year in footer ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Scroll reveal (progressive enhancement) ---------- */
  var revealTargets = document.querySelectorAll(
    ".card, .gallery-item, .section-head, .about-copy, .about-art, .trust-item"
  );
  if ("IntersectionObserver" in window && revealTargets.length) {
    revealTargets.forEach(function (el) { el.classList.add("reveal"); });
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealTargets.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Before / after comparison sliders ---------- */
  var comparisons = document.querySelectorAll("[data-ba]");
  Array.prototype.forEach.call(comparisons, function (ba) {
    var range = ba.querySelector(".ba-range");
    var before = ba.querySelector(".ba-before");
    var divider = ba.querySelector(".ba-divider");
    if (!range || !before || !divider) return;

    var apply = function (v) {
      v = Math.max(0, Math.min(100, v));
      before.style.clipPath = "inset(0 " + (100 - v) + "% 0 0)";
      divider.style.left = v + "%";
      if (Number(range.value) !== v) range.value = v;
    };

    var applyFromClientX = function (clientX) {
      var rect = ba.getBoundingClientRect();
      if (!rect.width) return;
      apply(((clientX - rect.left) / rect.width) * 100);
    };

    // Keyboard support (arrow keys) via the underlying range input.
    range.addEventListener("input", function () { apply(Number(range.value)); });
    range.addEventListener("focus", function () { ba.classList.add("is-focus"); });
    range.addEventListener("blur", function () { ba.classList.remove("is-focus"); });

    // Pointer drag anywhere on the frame — works for touch (Safari), mouse and pen.
    var dragging = false;
    ba.addEventListener("pointerdown", function (e) {
      dragging = true;
      ba.classList.add("is-drag");
      if (ba.setPointerCapture) {
        try { ba.setPointerCapture(e.pointerId); } catch (err) {}
      }
      applyFromClientX(e.clientX);
      e.preventDefault();
    });
    ba.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      applyFromClientX(e.clientX);
      e.preventDefault();
    });
    var endDrag = function () {
      dragging = false;
      ba.classList.remove("is-drag");
    };
    ba.addEventListener("pointerup", endDrag);
    ba.addEventListener("pointercancel", endDrag);

    apply(Number(range.value));
  });

  /* ---------- About photos parallax ---------- */
  var pxWrap = document.querySelector("[data-parallax]");
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (pxWrap && !reduceMotion) {
    var pxImgs = pxWrap.querySelectorAll(".about-photo-panel img");
    var pxTicking = false;
    var updateParallax = function () {
      var rect = pxWrap.getBoundingClientRect();
      var vh = window.innerHeight || document.documentElement.clientHeight;
      // -1 when below the viewport, +1 when above, 0 when centered.
      var progress = (rect.top + rect.height / 2 - vh / 2) / vh;
      progress = Math.max(-1, Math.min(1, progress));
      for (var i = 0; i < pxImgs.length; i++) {
        // Neighboring panels drift at different rates for a layered feel.
        var depth = i % 2 === 0 ? 28 : 46;
        pxImgs[i].style.transform = "translate3d(0," + (progress * depth) + "px,0)";
      }
      pxTicking = false;
    };
    var onPxScroll = function () {
      if (!pxTicking) { pxTicking = true; requestAnimationFrame(updateParallax); }
    };
    window.addEventListener("scroll", onPxScroll, { passive: true });
    window.addEventListener("resize", onPxScroll);
    updateParallax();
  }

  /* ---------- Contact form ----------
     If the Formspree endpoint has been set up (the action no longer
     contains "YOUR_FORM_ID"), let the form submit normally.
     Otherwise, fall back to opening the visitor's email app so a
     message is never lost while the form service is being set up. */
  var form = document.querySelector(".contact-form");
  var note = document.getElementById("form-note");

  if (form) {
    var action = form.getAttribute("action") || "";
    var isConfigured = action.indexOf("YOUR_FORM_ID") === -1 && action.indexOf("formspree") !== -1;

    if (isConfigured) {
      // Submit via fetch so the visitor stays on the page.
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var data = new FormData(form);
        setNote("Sending…", "");
        fetch(action, { method: "POST", body: data, headers: { Accept: "application/json" } })
          .then(function (res) {
            if (res.ok) {
              form.reset();
              setNote("Thanks! We got your request and will be in touch soon.", "success");
            } else {
              setNote("Something went wrong. Please call or text us instead.", "error");
            }
          })
          .catch(function () {
            setNote("Network error. Please call or text us instead.", "error");
          });
      });
    } else {
      // Fallback: build a mailto link from the fields.
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var get = function (n) {
          var f = form.elements[n];
          return f ? String(f.value).trim() : "";
        };
        var to = "hello@cvpaintandyardwork.com"; // <-- replace with your real email
        var subject = "Quote request: " + (get("service") || "Project") + " — " + (get("name") || "Website");
        var body =
          "Name: " + get("name") + "\n" +
          "Email: " + get("email") + "\n" +
          "Phone: " + get("phone") + "\n" +
          "Service: " + get("service") + "\n\n" +
          "Details:\n" + get("message") + "\n";
        window.location.href =
          "mailto:" + to +
          "?subject=" + encodeURIComponent(subject) +
          "&body=" + encodeURIComponent(body);
        setNote("Opening your email app… if nothing happens, email us directly at " + to, "");
      });
    }
  }

  function setNote(msg, kind) {
    if (!note) return;
    note.textContent = msg;
    note.className = "form-note" + (kind ? " " + kind : "");
  }
})();
