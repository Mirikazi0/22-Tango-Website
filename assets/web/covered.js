// Plays the What's Covered drawing once, the first time it is seen.
(function () {
  var section = document.querySelector('.covered');
  if (!section || !('IntersectionObserver' in window)) return;
  section.classList.add('is-waiting');
  new IntersectionObserver(function (entries, observer) {
    if (!entries[0].isIntersecting) return;
    observer.disconnect();
    section.classList.remove('is-waiting');
    section.classList.add('is-playing');
  }, { threshold: 0.5 }).observe(section.querySelector('.covered-drawing'));
})();
