const m = require('./.vercel/output/functions/api/[...path].func/api/[...path].js');
const fn = m.default;

function call(url) {
  let status, payload, ended = false;
  let setHeaders = {};
  const res = {
    status: (s) => { status = s; return res; },
    json: (d) => { payload = JSON.stringify(d); ended = true; return res; },
    setHeader: (k, v) => { setHeaders[k] = v; return res; },
    end: (b) => { payload = typeof b === 'string' ? { raw: b } : b; ended = true; return res; },
    getHeader: (k) => setHeaders[k],
    redirect: (s, u) => { status = s; payload = { redirect: u }; return res; },
  };
  const req = { method: 'GET', url, headers: { host: 'x' } };
  fn(req, res);
  const len = payload && payload.raw ? payload.raw.length
    : payload && typeof payload === 'string' ? payload.length
    : payload;
  return { status, len, isSvg: payload && payload.raw ? payload.raw.slice(0, 100) : payload };
}

console.log('portrait 1:', call('/api/portrait/gandalf'));
console.log('portrait 2 (cached):', call('/api/portrait/gandalf'));
console.log('portrait 3 (elrond):', call('/api/portrait/elrond'));
console.log('search:', call('/api/search?q=elrond'));
console.log('stats:', call('/api/stats'));
