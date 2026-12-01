import { useEffect } from 'react';
import { useLocation } from 'react-router';

/**
 * The one public address of this site. Every page names it as canonical, so
 * copies served from anywhere else (a vercel.app preview, an IP address, a
 * proxy) hand their ranking to igms-cic.org instead of competing with it.
 */
export const SITE_URL = 'https://igms-cic.org';

const upsertHead = (selector: string, create: () => HTMLElement): HTMLElement => {
  const existing = document.head.querySelector<HTMLElement>(selector);
  if (existing) return existing;
  const element = create();
  document.head.appendChild(element);
  return element;
};

/** Keeps `<link rel="canonical">` and `og:url` in step with the current route. */
export const useCanonical = (): void => {
  const { pathname } = useLocation();
  useEffect(() => {
    // Lower-case, no trailing slash, never a query or hash.
    const path = pathname === '/' ? '/' : pathname.replace(/\/+$/, '').toLowerCase();
    const url = `${SITE_URL}${path}`;
    upsertHead('link[rel="canonical"]', () => {
      const link = document.createElement('link');
      link.rel = 'canonical';
      return link;
    }).setAttribute('href', url);
    upsertHead('meta[property="og:url"]', () => {
      const meta = document.createElement('meta');
      meta.setAttribute('property', 'og:url');
      return meta;
    }).setAttribute('content', url);
  }, [pathname]);
};

/** Marks a page as not for search results (staff tools, Not Found). Removed on leaving. */
export const useNoIndex = (): void => {
  useEffect(() => {
    // One robots tag only: overwrite the site-wide one rather than adding a
    // second that contradicts it, and put it back on the way out.
    const existing = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]');
    const meta = existing ?? document.createElement('meta');
    const previous = existing?.content;
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    if (!existing) document.head.appendChild(meta);
    return () => {
      if (previous === undefined) meta.remove();
      else meta.content = previous;
    };
  }, []);
};
