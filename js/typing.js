/* =========================================================
   typing.js
   Small dependency-free typewriter effect used for the hero
   role line. Reads phrases from the data-phrases attribute
   so copy can be edited without touching JS.
   ========================================================= */

(function () {
  const el = document.getElementById("typing-target");
  if (!el) return;

  let phrases;
  try {
    phrases = JSON.parse(el.getAttribute("data-phrases"));
  } catch (e) {
    phrases = ["Web Developer"];
  }

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) {
    el.textContent = phrases[0];
    return;
  }

  let phraseIndex = 0;
  let charIndex = 0;
  let deleting = false;

  const TYPE_SPEED = 65;
  const DELETE_SPEED = 35;
  const HOLD_TIME = 1400;

  function tick() {
    const current = phrases[phraseIndex];

    if (!deleting) {
      charIndex++;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        deleting = true;
        return setTimeout(tick, HOLD_TIME);
      }
      return setTimeout(tick, TYPE_SPEED);
    } else {
      charIndex--;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        return setTimeout(tick, 350);
      }
      return setTimeout(tick, DELETE_SPEED);
    }
  }

  tick();
})();
