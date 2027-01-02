// The ribbon at the very top of the Home, Programs, Blog and FAQ pages.
// It shows the next batch and moves on by itself the day after that batch starts (Philippine time).
// To change what people see, edit the lines below. Nothing else needs to change.
// Keep this file out of assets/web: browsers hold on to files in there for a day or more, so edits would show up late.
(function () {
  // SPECIAL MESSAGE: shown instead of the next batch. Leave text empty ("") to show batches.
  // lastDay is the last day to show it. Leave it empty to keep the message up until you clear the text.
  // Example: text: "Open house on March 13. Everyone is welcome!", link: "https://forms.gle/...", lastDay: "2027-03-13"
  var SPECIAL = {
    text: "",
    link: "",
    lastDay: ""
  };

  // BATCHES: dates are year-month-day. Each program page lists its own batches too, so change both.
  // If a batch is full, add full: true and the ribbon skips it, like this:
  // { program: "Song Studio", batch: 8, starts: "2027-02-20", full: true },
  var BATCHES = [
    { program: "Song Studio", batch: 8,  starts: "2027-02-20" },
    { program: "Mixroom",     batch: 7,  starts: "2027-03-06" },
    { program: "Voice Lab",   batch: 9,  starts: "2027-03-27" },
    { program: "StudioWork",  batch: 3,  starts: "2027-04-17" },
    { program: "Mixroom",     batch: 8,  starts: "2027-05-15" },
    { program: "Song Studio", batch: 9,  starts: "2027-06-19" },
    { program: "U-Host",      batch: 5,  starts: "2027-07-10" },
    { program: "StudioWork",  batch: 4,  starts: "2027-07-24" },
    { program: "U-Host",      batch: 6,  starts: "2027-08-14" },
    { program: "Mixroom",     batch: 9,  starts: "2027-09-04" },
    { program: "Song Studio", batch: 10, starts: "2027-09-18" },
    { program: "Voice Lab",   batch: 10, starts: "2027-10-16" },
    { program: "U-Host",      batch: 7,  starts: "2027-11-06" },
    { program: "StudioWork",  batch: 5,  starts: "2027-11-20" },
    { program: "Voice Lab",   batch: 11, starts: "2027-12-11" }
  ];

  // PROGRAMS: where the ribbon goes, its color, and whether the program is done in one day
  var PROGRAMS = {
    "Song Studio": { page: "song-studio.html", color: "var(--card-song)" },
    "StudioWork":  { page: "studio-work.html", color: "var(--card-studio)" },
    "Voice Lab":   { page: "voice-lab.html",   color: "var(--card-voice)" },
    "U-Host":      { page: "u-host.html",      color: "var(--card-uhost)", oneDay: true },
    "Mixroom":     { page: "mixroom.html",     color: "var(--card-mixroom)", oneDay: true }
  };

  var today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Manila' }); // 2027-02-20
  var name = '', text = '', link = '', color = '';

  if (SPECIAL.text && (!SPECIAL.lastDay || SPECIAL.lastDay >= today)) {
    text = SPECIAL.text;
    link = SPECIAL.link;
  } else {
    var next = BATCHES.filter(function (b) { return !b.full && b.starts >= today; })
      .sort(function (a, b) { return a.starts < b.starts ? -1 : 1; })[0];
    if (!next) return; // no batches left, so no ribbon
    var program = PROGRAMS[next.program];
    var date = new Date(next.starts + 'T00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
    name = next.program + ' Batch ' + next.batch;
    text = (program.oneDay ? ' is on ' : ' starts ') + date;
    link = program.page + '#register';
    color = program.color;
  }

  var ribbon = document.createElement('aside');
  ribbon.className = 'ribbon';
  ribbon.setAttribute('aria-label', 'Announcement');
  if (color) ribbon.style.setProperty('--ribbon-color', color);

  var line = document.createElement(link ? 'a' : 'p');
  line.className = 'ribbon-line';
  if (link) line.href = link;
  if (/^https?:/.test(link)) { line.target = '_blank'; line.rel = 'noopener'; } // sign-up forms and other sites
  var message = document.createElement('span');
  if (name) message.appendChild(document.createElement('strong')).textContent = name;
  message.appendChild(document.createTextNode(text));
  line.appendChild(message);
  if (link) {
    line.appendChild(document.createTextNode(' '));
    var more = line.appendChild(document.createElement('span'));
    more.className = 'ribbon-more';
    more.textContent = 'See details';
  }
  ribbon.appendChild(line);

  // Goes in right where this file is loaded, before the header is drawn, so the page doesn't jump
  document.currentScript.before(ribbon);
})();
