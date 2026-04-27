import { useEffect } from "react";

type SeoProps = {
  title: string;
  description: string;
  canonical?: string;
  /** Optional JSON-LD objects appended to <head> while this component is mounted. */
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
};

const setMeta = (name: string, content: string, attr: "name" | "property" = "name") => {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${name}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
  return el;
};

const setLink = (rel: string, href: string) => {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
  return el;
};

/**
 * Lightweight per-page SEO: updates <title>, meta description, canonical and
 * injects optional JSON-LD blocks. Cleans up its own JSON-LD on unmount so it
 * doesn't leak across route changes.
 */
const Seo = ({ title, description, canonical, jsonLd }: SeoProps) => {
  useEffect(() => {
    document.title = title;
    setMeta("description", description);
    setMeta("og:title", title, "property");
    setMeta("og:description", description, "property");
    setMeta("twitter:title", title);
    setMeta("twitter:description", description);

    const href =
      canonical ??
      (typeof window !== "undefined"
        ? window.location.origin + window.location.pathname
        : undefined);
    if (href) setLink("canonical", href);

    const blocks = jsonLd
      ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd])
      : [];
    const scripts = blocks.map((data) => {
      const s = document.createElement("script");
      s.type = "application/ld+json";
      s.dataset.seo = "page";
      s.text = JSON.stringify(data);
      document.head.appendChild(s);
      return s;
    });

    return () => {
      scripts.forEach((s) => s.remove());
    };
  }, [title, description, canonical, jsonLd]);

  return null;
};

export default Seo;