// The floating help button and its panel. Loaded on every public page.
// To change what people see, edit the lines below. Nothing else needs to change.
(function () {
  var MESSAGE_LINK = 'https://m.me/22TangoMusicGroup'; // faq.html links here too
  var EMAIL = 'hello@22tango.com';
  // Short versions of answers in faq.html. Keep the two in step.
  var QUESTIONS = [
    ['Am I too old or too much of a beginner?', 'Not at all. Our programs meet you where you are, whether you’ve never held an instrument or haven’t touched one in 20 years.'],
    ['Do I need my own instrument?', 'Not to start. Our studio has instruments, microphones, DJ setups and audio gear for you to use during your sessions.'],
    ['Is there an audition or entry test?', 'Never. Your instructor does a friendly assessment in your first session to learn your goals and current skill level.'],
    ['Where are you located?', 'The Annex Building in Mango Square Mall, Cebu City.']
  ];

  // Found from this file's own address, so it is right on every page, the 404 page included
  var faqLink = new URL('../../faq.html', document.currentScript.src).href;
  var onFaqPage = !!document.querySelector('.faq-section');

  var help = document.createElement('div');
  help.className = 'help';
  help.innerHTML =
    '<button type="button" class="help-button" aria-expanded="false" aria-controls="help-panel">' +
      '<svg class="help-icon-chat" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M4 4h16v12h-9l-5 4v-4H4z"/><path d="M8.5 10h.01M12 10h.01M15.5 10h.01"/></svg>' +
      '<svg class="help-icon-close" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>' +
      '<span class="help-button-text">Need help?</span>' +
    '</button>' +
    '<section class="help-panel" id="help-panel" aria-labelledby="help-title" hidden>' +
      '<h2 class="help-title" id="help-title">How can we help?</h2>' +
      '<div class="help-questions">' +
        QUESTIONS.map(function (q) {
          return '<details name="help"><summary>' + q[0] + '</summary><p>' + q[1] + '</p></details>';
        }).join('') +
        (onFaqPage ? '' : '<a class="help-all" href="' + faqLink + '">See all questions</a>') +
      '</div>' +
      '<div class="help-contact">' +
        '<p>Still have a question? Ask us directly.</p>' +
        '<a class="help-message" href="' + MESSAGE_LINK + '" target="_blank" rel="noopener">Message us on Facebook</a>' +
        '<p class="help-email">No Facebook? Email <a href="mailto:' + EMAIL + '">' + EMAIL + '</a></p>' +
      '</div>' +
    '</section>';
  document.body.appendChild(help);
  document.body.classList.add('has-help');

  var button = help.querySelector('.help-button');
  var text = help.querySelector('.help-button-text');
  var panel = help.querySelector('.help-panel');

  function setOpen(open) {
    panel.hidden = !open;
    button.setAttribute('aria-expanded', open);
    text.textContent = open ? 'Close' : 'Need help?';
  }

  button.addEventListener('click', function () { setOpen(panel.hidden); });
  document.addEventListener('click', function (e) {
    if (!panel.hidden && !help.contains(e.target)) setOpen(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' || panel.hidden) return;
    setOpen(false);
    button.focus();
  });
})();
