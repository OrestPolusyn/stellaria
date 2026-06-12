/* ============================================================
  STELLARIA™ — 300×600 banner timeline
  Statement → Benefit → Claim, plays once, holds on Claim (no loop).
  Total runtime ≈ 13s (within the 15s / max-3-loops IAB norm).
   ============================================================ */
(function () {
  "use strict";

  var frameStatement = document.getElementById("frameStatement");
  var frameBenefit = document.getElementById("frameBenefit");
  var frameClaim = document.getElementById("frameClaim");
  var capsule = document.getElementById("capsule");
  var cta = document.getElementById("cta");
  var statNumber = document.getElementById("statNumber");
  var isiBody = document.getElementById("isiBody");
  var scrollHint = document.getElementById("scrollHint");
  var bannerLink = document.getElementById("bannerLink");

  /* ---- Ad-platform exit: every link resolves through clickTag ---- */
  if (typeof window.clickTag === "string" && window.clickTag) {
    bannerLink.href = window.clickTag;
    cta.href = window.clickTag;
  }

  /* Stat target is injected at build time (see build.mjs) */
  var STAT_TARGET =
    parseInt(statNumber.getAttribute("data-target"), 10) || 412;
  var reduceMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Reduced motion: jump straight to the final composed frame ---- */
  if (reduceMotion) {
    frameStatement.style.display = "none";
    frameBenefit.style.display = "none";
    frameClaim.classList.add("is-entered", "is-detailed");
    capsule.classList.add("is-entered", "is-docked");
    cta.classList.add("is-entered");
    statNumber.textContent = String(STAT_TARGET);
  } else {
    runTimeline();
  }

  function runTimeline() {
    var t = 0;
    function at(ms, fn) {
      setTimeout(fn, ms);
    }

    /* Statement · enter and hold */
    at((t += 150), function () {
      frameStatement.classList.add("is-entered");
    });

    /* Statement → Benefit · vertical slot-machine swap */
    at((t += 3600), function () {
      frameStatement.classList.add("is-left");
      frameBenefit.classList.add("is-entered");
    });

    /* Benefit · capsule scale+fade in, CTA settles after motion lands */
    at((t += 500), function () {
      capsule.classList.add("is-entered");
    });
    at((t += 800), function () {
      cta.classList.add("is-entered");
    });

    /* Benefit → Claim · capsule transforms in place, copy crossfades,
       CTA stays pinned */
    at((t += 3600), function () {
      frameBenefit.classList.add("is-left");
      capsule.classList.add("is-docked");
      frameClaim.classList.add("is-entered");
    });

    /* Claim · count-up, then staggered sub-headline. Final hold. */
    at((t += 500), function () {
      countUp(statNumber, STAT_TARGET, 1100);
      setTimeout(function () {
        frameClaim.classList.add("is-detailed");
      }, 300);
    });
  }

  function countUp(el, target, duration) {
    var start = null;
    function step(ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3); /* ease-out cubic */
      el.textContent = String(Math.round(eased * target));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ---- ISI: independent scroll; hide hint once the user scrolls.
        (ISI sits outside the exit link, so its own links/scroll
         never trigger the ad exit.) ---- */
  isiBody.addEventListener(
    "scroll",
    function () {
      scrollHint.classList.toggle("is-hidden", isiBody.scrollTop > 4);
    },
    { passive: true }
  );
})();
