// Program pages: the next batch date in the banner, and the sign-up button that stays on screen on phones.
(function () {
  // The banner date comes from data-start on the batch cards, so it moves on by itself once a batch has started
  var next = document.querySelector('[data-next-batch]');
  if (next) {
    var today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Manila' }); // 2027-02-20
    var start = [].map.call(document.querySelectorAll('[data-start]'), function (card) { return card.dataset.start; })
      .filter(function (date) { return date >= today; }).sort()[0];
    if (start) {
      next.textContent = new Date(start + 'T00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
    } else {
      next.parentElement.hidden = true;
    }
  }

  // Shown after the banner button scrolls away, hidden again once the batches are reached
  var sticky = document.querySelector('.prog-sticky-cta');
  var banner = document.querySelector('.prog-hero-cta');
  var batches = document.getElementById('register');
  if (!sticky || !banner || !batches || !('IntersectionObserver' in window)) return;
  // Each margin stretches the watched area far past one edge of the screen, so a long jump
  // (from the footer back up, say) still counts as a change
  var beforeBanner = true, reachedBatches = false;
  function update() { sticky.hidden = beforeBanner || reachedBatches; }
  new IntersectionObserver(function (entries) {
    beforeBanner = entries[entries.length - 1].isIntersecting;
    update();
  }, { rootMargin: '-72px 0px 1000000px 0px' }).observe(banner); // 72px: behind the header
  new IntersectionObserver(function (entries) {
    reachedBatches = entries[entries.length - 1].isIntersecting;
    update();
  }, { rootMargin: '1000000px 0px 0px 0px' }).observe(batches);
})();
