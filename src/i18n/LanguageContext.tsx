import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import idDict from '../locales/id.json';
import enDict from '../locales/en.json';
import { Lang } from '../types/travel';

type Dictionary = typeof idDict;

const LANG_STORAGE_KEY = 'travajoy_lang';

const PATH_PAIR_MAP: [string, string][] = [
  ['destinasi', 'destinations'],
  ['paket', 'trips'],
  ['open-trip', 'open-trips'],
  ['cara-kerja', 'how-we-work'],
  ['cerita-tamu', 'stories'],
  ['rancang-trip', 'plan-my-trip'],
  ['ide-trip', 'trip-ideas'],
  ['tentang-kami', 'about'],
  ['kontak', 'contact'],
  ['faq', 'faq'],
  ['jurnal', 'journal'],
  ['kebijakan-privasi', 'privacy-policy'],
  ['syarat-ketentuan', 'terms-and-conditions'],
  ['daftar', 'join'],
];

export function parseLocationPath(pathname: string): { lang: Lang | null; segments: string[] } {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const parts = clean.split('/').filter(Boolean);
  if (parts[0] === 'id' || parts[0] === 'en') {
    return { lang: parts[0], segments: parts.slice(1) };
  }
  return { lang: null, segments: parts };
}

export function translateSegments(segments: string[], targetLang: Lang): string[] {
  return segments.map((seg) => {
    for (const [idSeg, enSeg] of PATH_PAIR_MAP) {
      if (targetLang === 'en' && seg === idSeg) return enSeg;
      if (targetLang === 'id' && seg === enSeg) return idSeg;
    }
    return seg;
  });
}

export function buildLocalizedPath(targetLang: Lang, logicalRoute: string, search = ''): string {
  const trimmed = logicalRoute.replace(/^\/+/, '').replace(/\/+$/, '');
  if (!trimmed) {
    return `/${targetLang}${search}`;
  }
  const rawSegments = trimmed.split('/').filter(Boolean);
  const mapped = translateSegments(rawSegments, targetLang);
  return `/${targetLang}/${mapped.join('/')}${search}`;
}

interface RouterContextValue {
  lang: Lang;
  dict: Dictionary;
  pathname: string;
  search: string;
  segments: string[];
  switchLang: (nextLang: Lang) => void;
  navigate: (logicalOrFullPath: string, options?: { replace?: boolean }) => void;
  toUrl: (logicalRoute: string) => string;
  updateSeo: (meta: { title: string; description: string; jsonLd?: Record<string, unknown> }) => void;
}

const LanguageContext = createContext<RouterContextValue | null>(null);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [locationState, setLocationState] = useState<{ pathname: string; search: string }>(() => {
    const currentPath = window.location.pathname;
    const currentSearch = window.location.search;
    const parsed = parseLocationPath(currentPath);

    let savedLang: Lang = 'id';
    try {
      const stored = localStorage.getItem(LANG_STORAGE_KEY);
      if (stored === 'en' || stored === 'id') savedLang = stored;
    } catch {
      // ignore storage errors
    }

    if (!parsed.lang) {
      const target = buildLocalizedPath(savedLang, parsed.segments.join('/'), currentSearch);
      window.history.replaceState({}, '', target);
      return { pathname: target.split('?')[0], search: currentSearch };
    }

    try {
      localStorage.setItem(LANG_STORAGE_KEY, parsed.lang);
    } catch {
      // ignore storage errors
    }

    return { pathname: currentPath.replace(/\/+$/, '') || `/${parsed.lang}`, search: currentSearch };
  });

  useEffect(() => {
    const handlePopState = () => {
      setLocationState({
        pathname: window.location.pathname,
        search: window.location.search,
      });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const parsed = useMemo(() => parseLocationPath(locationState.pathname), [locationState.pathname]);
  const lang: Lang = parsed.lang ?? 'id';
  const segments = parsed.segments;
  const dict = lang === 'en' ? enDict : idDict;

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore
    }
  }, [lang]);

  const navigate = useCallback(
    (logicalOrFullPath: string, options?: { replace?: boolean }) => {
      const [rawPath, rawQuery] = logicalOrFullPath.split('?');
      const queryStr = rawQuery ? `?${rawQuery}` : '';
      const alreadyLocalized = rawPath.startsWith('/id') || rawPath.startsWith('/en');
      const finalUrl = alreadyLocalized
        ? `${rawPath.replace(/\/+$/, '') || '/id'}${queryStr}`
        : buildLocalizedPath(lang, rawPath, queryStr);

      if (options?.replace) {
        window.history.replaceState({}, '', finalUrl);
      } else {
        window.history.pushState({}, '', finalUrl);
      }

      setLocationState({
        pathname: finalUrl.split('?')[0],
        search: queryStr,
      });
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [lang]
  );

  const switchLang = useCallback(
    (nextLang: Lang) => {
      if (nextLang === lang) return;
      try {
        localStorage.setItem(LANG_STORAGE_KEY, nextLang);
      } catch {
        // ignore
      }
      const nextUrl = buildLocalizedPath(nextLang, segments.join('/'), locationState.search);
      window.history.pushState({}, '', nextUrl);
      setLocationState({
        pathname: nextUrl.split('?')[0],
        search: locationState.search,
      });
    },
    [lang, segments, locationState.search]
  );

  const toUrl = useCallback(
    (logicalRoute: string) => buildLocalizedPath(lang, logicalRoute),
    [lang]
  );

  const updateSeo = useCallback(
    ({ title, description, jsonLd }: { title: string; description: string; jsonLd?: Record<string, unknown> }) => {
      document.title = title;

      const setMeta = (selector: string, attr: 'name' | 'property', key: string, content: string) => {
        let el = document.querySelector(selector) as HTMLMetaElement | null;
        if (!el) {
          el = document.createElement('meta');
          el.setAttribute(attr, key);
          document.head.appendChild(el);
        }
        el.setAttribute('content', content);
      };

      setMeta('meta[name="description"]', 'name', 'description', description);
      setMeta('meta[property="og:title"]', 'property', 'og:title', title);
      setMeta('meta[property="og:description"]', 'property', 'og:description', description);
      setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
      setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

      const origin = window.location.origin;
      const idHref = origin + buildLocalizedPath('id', segments.join('/'));
      const enHref = origin + buildLocalizedPath('en', segments.join('/'));
      const canonicalHref = origin + locationState.pathname;

      const setLink = (rel: string, href: string, hreflang?: string) => {
        const selector = hreflang
          ? `link[rel="${rel}"][hreflang="${hreflang}"]`
          : `link[rel="${rel}"]:not([hreflang])`;
        let el = document.querySelector(selector) as HTMLLinkElement | null;
        if (!el) {
          el = document.createElement('link');
          el.setAttribute('rel', rel);
          if (hreflang) el.setAttribute('hreflang', hreflang);
          document.head.appendChild(el);
        }
        el.setAttribute('href', href);
      };

      setLink('canonical', canonicalHref);
      setLink('alternate', idHref, 'id');
      setLink('alternate', enHref, 'en');
      setLink('alternate', idHref, 'x-default');

      setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalHref);

      // Update JSON-LD structured data
      const existingScript = document.getElementById('travajoy-jsonld');
      if (jsonLd) {
        let scriptEl = existingScript as HTMLScriptElement | null;
        if (!scriptEl) {
          scriptEl = document.createElement('script');
          scriptEl.id = 'travajoy-jsonld';
          scriptEl.type = 'application/ld+json';
          document.head.appendChild(scriptEl);
        }
        scriptEl.textContent = JSON.stringify(jsonLd);
      } else if (existingScript) {
        existingScript.remove();
      }
    },
    [segments, locationState.pathname]
  );

  const value: RouterContextValue = {
    lang,
    dict,
    pathname: locationState.pathname,
    search: locationState.search,
    segments,
    switchLang,
    navigate,
    toUrl,
    updateSeo,
  };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export function useApp() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useApp must be used inside LanguageProvider');
  return ctx;
}
