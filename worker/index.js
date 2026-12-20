// Everything on the site is a static file. The only code here is for /video/*:
// Cloudflare's static assets ignore "Range" headers, and Safari (Mac and iPhone)
// won't play a video unless the server answers ranges with 206 Partial Content.
export default {
  async fetch(request, env) {
    const res = await env.ASSETS.fetch(request);
    const range = request.headers.get("Range");
    if (!range || res.status !== 200 || request.method !== "GET") {
      const out = new Response(res.body, res);
      out.headers.set("Accept-Ranges", "bytes");
      return out;
    }

    const body = await res.arrayBuffer();
    const size = body.byteLength;
    const m = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
    let start, end;
    if (m && m[1] !== "") { start = +m[1]; end = m[2] !== "" ? Math.min(+m[2], size - 1) : size - 1; }
    else if (m && m[2] !== "") { start = Math.max(0, size - +m[2]); end = size - 1; }
    if (start === undefined || start > end || start >= size) {
      return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
    }

    const headers = new Headers(res.headers);
    headers.set("Accept-Ranges", "bytes");
    headers.set("Content-Range", `bytes ${start}-${end}/${size}`);
    headers.set("Content-Length", String(end - start + 1));
    return new Response(body.slice(start, end + 1), { status: 206, headers });
  },
};
