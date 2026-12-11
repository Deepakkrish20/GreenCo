import { useEffect } from 'react';
import { siteConfig } from '@/config/site';

/**
 * Updates document title and meta description per route for accessibility & SEO.
 * @param {string} title
 * @param {string} [description]
 */
export function useDocumentTitle(title, description) {
  useEffect(() => {
    const formattedTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.fullName;
    document.title = formattedTitle;

    if (description) {
      const metaDescription = document.querySelector('meta[name="description"]');
      if (metaDescription) {
        metaDescription.setAttribute('content', description);
      }
    }
  }, [title, description]);
}
