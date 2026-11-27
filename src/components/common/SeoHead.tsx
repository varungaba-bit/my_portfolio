import { useEffect } from 'react';
import { profileData } from '@/data/profile';
import { SITE_URL } from '@/lib/constants';

interface SeoHeadProps {
  title: string;
  description?: string;
  path?: string;
}

function setMetaTag(selector: string, attributeName: 'name' | 'property', key: string, content: string) {
  let meta = document.head.querySelector<HTMLMetaElement>(selector);
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute(attributeName, key);
    document.head.appendChild(meta);
  }
  meta.setAttribute('content', content);
}

export function SeoHead({ title, description, path = '/' }: SeoHeadProps) {
  const fullTitle = title.includes(profileData.name) ? title : `${title} | ${profileData.name}`;
  const metaDescription = description || profileData.seo.siteDescription;
  const canonicalUrl = `${SITE_URL.replace(/\/$/, '')}${path.startsWith('/') ? path : `/${path}`}`;

  useEffect(() => {
    document.title = fullTitle;
    setMetaTag('meta[name="description"]', 'name', 'description', metaDescription);
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', metaDescription);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', metaDescription);

    let canonicalLink = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    const scriptId = 'person-jsonld';
    let ldScript = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!ldScript) {
      ldScript = document.createElement('script');
      ldScript.id = scriptId;
      ldScript.type = 'application/ld+json';
      document.head.appendChild(ldScript);
    }
    ldScript.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: profileData.name,
      jobTitle: profileData.titles,
      description: profileData.supportingText,
      url: SITE_URL,
      knowsAbout: profileData.domains,
    });
  }, [canonicalUrl, fullTitle, metaDescription]);

  return null;
}
