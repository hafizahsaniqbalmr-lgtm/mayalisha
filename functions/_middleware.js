export async function onRequest(context) {
  const url = new URL(context.request.url);
  const enabled = context.env?.ENABLE_CUSTOM_DOMAIN_REDIRECT === "true";
  const siteUrl = context.env?.SITE_URL;

  // Keep the *.pages.dev URL working until the custom domain is connected
  // and the redirect has been explicitly enabled in Cloudflare Pages.
  if (enabled && siteUrl && url.hostname === "mayalisha.pages.dev") {
    try {
      const destination = new URL(siteUrl);
      if (destination.protocol === "https:" && destination.hostname !== url.hostname) {
        destination.pathname = url.pathname;
        destination.search = url.search;
        destination.hash = url.hash;
        return Response.redirect(destination.toString(), 301);
      }
    } catch {
      // An invalid SITE_URL must never take the storefront offline.
    }
  }

  return context.next();
}
