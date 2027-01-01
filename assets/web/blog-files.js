// Gets the blog post files. GitHub has new posts first. If it can't be reached,
// use the copies published with this site (names listed in content/blog/index.json).
async function getBlogFiles(newest) {
  const get = async (url) => {
    const res = await fetch(url, window.AbortSignal && AbortSignal.timeout ? { signal: AbortSignal.timeout(6000) } : {});
    if (!res.ok) throw new Error(url + ' ' + res.status);
    return res;
  };
  const read = (urls) => Promise.all(urls.map(async (url) => (await get(url)).text()));
  const pick = (list) => (newest ? list.slice(-newest) : list);

  try {
    const files = await (await get('https://api.github.com/repos/Mirikazi0/22-Tango-Website/contents/content/blog')).json();
    return await read(pick(files.filter((f) => f.name.endsWith('.md'))).map((f) => f.download_url));
  } catch (err) {
    const names = await (await get('/content/blog/index.json')).json();
    return read(pick(names).map((name) => '/content/blog/' + encodeURIComponent(name)));
  }
}
