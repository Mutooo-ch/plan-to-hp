// 1つのWorkerで4つのドメインを出し分ける。ドメイン → dist/ の中のフォルダ
const SITES = { "plan-to-hr.com": "hr", "plan-to-ai.com": "ai", "plan-to-marketing.com": "marketing", "plan-to-media.com": "media" };
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const host = url.hostname.replace(/^www\./, "");
    const site = SITES[host] || "";
    // www と http は、https の正式なURLへそろえる
    if (site && (url.hostname !== host || url.protocol === "http:")) {
      return Response.redirect(`https://${host}${url.pathname}${url.search}`, 301);
    }
    const base = site ? `/${site}` : "";
    const target = new URL(url);
    target.pathname = base + url.pathname;
    let res = await env.ASSETS.fetch(new Request(target, request));
    // ないページは、そのサイトのトップを出す（状態は404のまま）
    if (res.status === 404 && base && !/\.[a-z0-9]+$/i.test(url.pathname)) {
      const top = await env.ASSETS.fetch(new Request(`${url.origin}${base}/`));
      res = new Response(top.body, { status: 404, headers: top.headers });
    }
    const headers = new Headers(res.headers);
    const loc = headers.get("Location");
    if (loc && base && loc.startsWith(base + "/")) headers.set("Location", loc.slice(base.length));
    headers.set("X-Robots-Tag", "noindex, nofollow"); // 検索に出すときは、この行と build.py の robots を外す
    headers.set("X-Content-Type-Options", "nosniff");
    return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
  },
};
