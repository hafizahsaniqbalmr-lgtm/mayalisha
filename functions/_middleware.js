export async function onRequest(context) {
  const url = new URL(context.request.url);

  // Redirect only the default Cloudflare Pages hostname to the custom domain.
  if (url.hostname === "mayalisha.pages.dev") {
    url.hostname = "mayalisha.com";
    url.protocol = "https:";
    return Response.redirect(url.toString(), 301);
  }

  return context.next();
}
