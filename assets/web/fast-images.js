// Lighter copies of photos uploaded through the admin page.
// Uploads not listed here still work: they just load at their original size.
const FAST_UPLOADS = new Set([
  "526743668_767130302487992_7141786749365973708_n.jpg",
  "anya-villanueva-voice-lessons-culimnation-2-of-44-.jpg",
  "photo-10-11-25-2-30-24-pm.jpg",
  "shk_0591.jpg",
  "shk_0655.jpg",
  "song-studio-batch-4-d1-2.jpg",
  "studio-work-batch-01-day-1-and-2-234-of-314-.jpg",
  "studio-work-batch-01-day-3-and-4-229-of-248-.jpg",
  "vl-b4-345-of-449-.jpg",
  "vl-b4-362-of-449-.jpg",
  "voice-lab-batch-06-380-of-391-.jpg",
  "voice-lab-batch-2-96-of-334-.jpg",
  "zi-seno-voice-culmination-bts-11-of-29-.jpg"
]);

function fastImage(src) {
  const match = /^\/?assets\/uploads\/([^/]+)$/.exec(src);
  if (!match || !FAST_UPLOADS.has(match[1])) return src;
  return 'assets/web/uploads/' + match[1].replace(/\.[^.]+$/, '') + '.webp';
}
