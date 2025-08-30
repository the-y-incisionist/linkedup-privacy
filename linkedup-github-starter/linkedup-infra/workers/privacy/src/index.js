export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname.startsWith("/privacy")) {
      return new Response(`<!doctype html><meta charset="utf-8">
<title>Privacy Policy — LinkedUp</title>
<main style="max-width:800px;margin:4rem auto;font:16px/1.6 system-ui;padding:0 1rem">
<h1>Privacy Policy — LinkedUp</h1>
<p>Replace this with your hosted policy content.</p>
</main>`, { headers: { "content-type": "text/html; charset=utf-8" } });
    }
    return new Response("Not Found", { status: 404 });
  }
}
