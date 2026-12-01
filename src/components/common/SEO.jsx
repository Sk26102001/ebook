import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const DEFAULT_SITE_NAME = 'Educational Downloadable Ebook';
const DEFAULT_DESCRIPTION =
  'Curated digital e-books across Technology, AI, Business, Finance, Design, and Competitive Exams with instant DRM-free PDF downloads.';

function upsertMetaTag(selector, attributes) {
  let tag = document.head.querySelector(selector);
  if (!tag) {
    tag = document.createElement('meta');
    document.head.appendChild(tag);
  }
  Object.entries(attributes).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      tag.setAttribute(key, value);
    }
  });
  return tag;
}

function upsertCanonicalLink(href) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

/**
 * Dynamic document head manager for per-route SEO metadata, Open Graph,
 * Twitter Cards, canonical URLs, robots directives, and JSON-LD schemas.
 */
export default function SEO({
  title,
  description = DEFAULT_DESCRIPTION,
  keywords,
  canonicalPath,
  ogType = 'website',
  ogImage,
  siteName = DEFAULT_SITE_NAME,
  noIndex = false,
  jsonLd = null,
}) {
  const { pathname } = useLocation();

  const resolvedTitle = title
    ? title.includes(siteName)
      ? title
      : `${title} | ${siteName}`
    : `${siteName} — India's Premier Digital E-Book Store`;

  const resolvedDescription = (description || DEFAULT_DESCRIPTION).trim();
  const robotsContent = noIndex ? 'noindex, nofollow' : 'index, follow';
  const serializedJsonLd = jsonLd ? JSON.stringify(jsonLd) : '';

  useEffect(() => {
    const origin =
      typeof window !== 'undefined' && window.location?.origin
        ? window.location.origin
        : 'https://educationaldownloadableebook.com';
    const canonicalUrl = `${origin}${canonicalPath || pathname || '/'}`;

    document.title = resolvedTitle;

    upsertMetaTag('meta[name="description"]', {
      name: 'description',
      content: resolvedDescription,
    });

    if (keywords) {
      upsertMetaTag('meta[name="keywords"]', {
        name: 'keywords',
        content: Array.isArray(keywords) ? keywords.join(', ') : keywords,
      });
    }

    upsertMetaTag('meta[name="robots"]', {
      name: 'robots',
      content: robotsContent,
    });

    upsertCanonicalLink(canonicalUrl);

    upsertMetaTag('meta[property="og:type"]', {
      property: 'og:type',
      content: ogType,
    });
    upsertMetaTag('meta[property="og:site_name"]', {
      property: 'og:site_name',
      content: siteName,
    });
    upsertMetaTag('meta[property="og:title"]', {
      property: 'og:title',
      content: resolvedTitle,
    });
    upsertMetaTag('meta[property="og:description"]', {
      property: 'og:description',
      content: resolvedDescription,
    });
    upsertMetaTag('meta[property="og:url"]', {
      property: 'og:url',
      content: canonicalUrl,
    });

    const imageSource = ogImage && !ogImage.startsWith('data:') ? ogImage : '/logo.png';
    const resolvedImage = imageSource.startsWith('http') ? imageSource : `${origin}${imageSource}`;
    upsertMetaTag('meta[property="og:image"]', {
      property: 'og:image',
      content: resolvedImage,
    });
    upsertMetaTag('meta[name="twitter:image"]', {
      name: 'twitter:image',
      content: resolvedImage,
    });

    upsertMetaTag('meta[name="twitter:card"]', {
      name: 'twitter:card',
      content: 'summary_large_image',
    });
    upsertMetaTag('meta[name="twitter:title"]', {
      name: 'twitter:title',
      content: resolvedTitle,
    });
    upsertMetaTag('meta[name="twitter:description"]', {
      name: 'twitter:description',
      content: resolvedDescription,
    });

    const scriptId = 'seo-jsonld';
    let jsonLdScript = document.getElementById(scriptId);
    if (serializedJsonLd) {
      if (!jsonLdScript) {
        jsonLdScript = document.createElement('script');
        jsonLdScript.id = scriptId;
        jsonLdScript.type = 'application/ld+json';
        document.head.appendChild(jsonLdScript);
      }
      jsonLdScript.textContent = serializedJsonLd;
    } else if (jsonLdScript) {
      jsonLdScript.remove();
    }

    return () => {
      const activeScript = document.getElementById(scriptId);
      if (activeScript && serializedJsonLd) {
        activeScript.remove();
      }
    };
  }, [
    resolvedTitle,
    resolvedDescription,
    keywords,
    canonicalPath,
    pathname,
    ogType,
    ogImage,
    siteName,
    robotsContent,
    serializedJsonLd,
  ]);

  return null;
}
