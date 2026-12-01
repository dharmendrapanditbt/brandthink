const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://thebrandthink.com";

/** The single public origin used in metadata, robots, and sitemap URLs. */
export const SITE_URL = configuredSiteUrl.replace(/\/+$/, "");

/**
 * Produces the site's preferred, trailing-slash URL path.
 * Keep this in step with `trailingSlash: true` in next.config.ts.
 */
export function canonicalPath(path = "/"): string {
  if (path === "/") return "/";

  return `/${path.replace(/^\/+|\/+$/g, "")}/`;
}

export function absoluteUrl(path = "/"): string {
  return `${SITE_URL}${canonicalPath(path)}`;
}

/** Builds a URL for a file-based route such as `/sitemap.xml`, without a trailing slash. */
export function absoluteFileUrl(path: string): string {
  return `${SITE_URL}/${path.replace(/^\/+/, "")}`;
}
