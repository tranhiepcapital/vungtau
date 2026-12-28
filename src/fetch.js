// Files that arrive wrong or not at all are asked for again, so that the page never waits for ever without a word.
const pause = ms => new Promise(r => setTimeout(r, ms));

// how: 'text', 'json', 'blob', 'arrayBuffer'. stall: give up on a try after so many ms without a single byte; a slow line that still moves is left alone. Names ending in z are unpacked.
export async function load(url, how, { tries = 4, stall = 15000, wait = 1000 } = {}) {
  for (let n = 1; ; n++) {
    const stop = new AbortController(); let timer; const alive = () => { clearTimeout(timer); timer = setTimeout(() => stop.abort(new Error(`${url}: đứng yên`)), stall); };
    try {
      alive(); const r = await fetch(url, { signal: stop.signal, cache: n > 1 ? 'reload' : 'default' });
      if (!r.ok || /text\/html/.test(r.headers.get('content-type') ?? '')) { stop.abort(); throw new Error(`${url}: ${r.ok ? 'html' : r.status}`); }
      let body = r.body.pipeThrough(new TransformStream({ transform(c, k) { alive(); k.enqueue(c); }, flush() { clearTimeout(timer); } }));
      if (url.endsWith('z')) body = body.pipeThrough(new DecompressionStream('gzip'));
      return await new Response(body)[how]();
    } catch (e) { if (n >= tries) throw e; await pause(wait * 2 ** (n - 1)); } finally { clearTimeout(timer); }
  }
}

// A worker whose script came as a web page says nothing at all, so the script is fetched and checked first. url: from '?worker&url'
const scripts = new Map();
export async function makeWorker(url) {
  if (import.meta.env.DEV) return new Worker(url, { type: 'module' });
  if (!scripts.has(url)) { const p = load(url, 'text').then(t => URL.createObjectURL(new Blob([t], { type: 'text/javascript' }))); p.catch(() => scripts.delete(url)); scripts.set(url, p); }
  return new Worker(await scripts.get(url));
}
