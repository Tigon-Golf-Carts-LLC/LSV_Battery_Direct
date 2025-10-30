import { useEffect } from 'react';
import { seoConfig } from '@/config/seo-config';

export interface SEOData {
  title: string;
  description: string;
  ogImage?: string;
  ogImageWidth?: number;
  ogImageHeight?: number;
  ogType?: 'website' | 'article';
  articlePublisher?: string;
  articleModifiedTime?: string;
  twitterCard?: 'summary' | 'summary_large_image';
}

export function useDocumentHead({ 
  title, 
  description, 
  ogImage, 
  ogImageWidth, 
  ogImageHeight,
  ogType = 'website',
  articlePublisher,
  articleModifiedTime,
  twitterCard = 'summary_large_image'
}: SEOData) {
  useEffect(() => {
    // Update document title
    document.title = title;

    // Update or create meta description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', description);
    } else {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      metaDescription.setAttribute('content', description);
      document.head.appendChild(metaDescription);
    }

    // Helper to update or create Open Graph meta tags
    const updateOrCreateMeta = (property: string, content: string) => {
      let meta = document.querySelector(`meta[property="${property}"]`);
      if (meta) {
        meta.setAttribute('content', content);
      } else {
        meta = document.createElement('meta');
        meta.setAttribute('property', property);
        meta.setAttribute('content', content);
        document.head.appendChild(meta);
      }
    };

    // Helper to update or create Twitter/name meta tags
    const updateOrCreateNameMeta = (name: string, content: string) => {
      let meta = document.querySelector(`meta[name="${name}"]`);
      if (meta) {
        meta.setAttribute('content', content);
      } else {
        meta = document.createElement('meta');
        meta.setAttribute('name', name);
        meta.setAttribute('content', content);
        document.head.appendChild(meta);
      }
    };

    // Helper to remove meta tags
    const removeMeta = (property: string) => {
      const meta = document.querySelector(`meta[property="${property}"]`);
      if (meta) {
        meta.remove();
      }
    };

    // Set Open Graph tags
    updateOrCreateMeta('og:locale', seoConfig.ogLocale);
    updateOrCreateMeta('og:type', ogType);
    updateOrCreateMeta('og:title', title);
    updateOrCreateMeta('og:description', description);
    updateOrCreateMeta('og:url', window.location.href);
    updateOrCreateMeta('og:site_name', seoConfig.siteName);
    
    // Article-specific tags - add when article, remove when not article
    if (ogType === 'article') {
      if (articlePublisher) {
        updateOrCreateMeta('article:publisher', articlePublisher);
      } else if (seoConfig.social.facebook) {
        updateOrCreateMeta('article:publisher', seoConfig.social.facebook);
      }
      
      if (articleModifiedTime) {
        updateOrCreateMeta('article:modified_time', articleModifiedTime);
      } else {
        // Use current time as fallback
        updateOrCreateMeta('article:modified_time', new Date().toISOString());
      }
    } else {
      // Remove article-specific tags when page type is not article
      removeMeta('article:publisher');
      removeMeta('article:modified_time');
    }
    
    // Image tags with fallback
    const finalImage = ogImage || seoConfig.defaultImage;
    const finalWidth = ogImageWidth || seoConfig.defaultImageWidth;
    const finalHeight = ogImageHeight || seoConfig.defaultImageHeight;
    
    if (finalImage) {
      // Make sure image URL is absolute
      const imageUrl = finalImage.startsWith('http') ? finalImage : `${window.location.origin}${finalImage}`;
      updateOrCreateMeta('og:image', imageUrl);
      updateOrCreateMeta('og:image:width', finalWidth.toString());
      updateOrCreateMeta('og:image:height', finalHeight.toString());
      
      // Determine image type from extension
      const imageType = finalImage.endsWith('.png') ? 'image/png' : 
                       finalImage.endsWith('.jpg') || finalImage.endsWith('.jpeg') ? 'image/jpeg' :
                       finalImage.endsWith('.gif') ? 'image/gif' :
                       finalImage.endsWith('.webp') ? 'image/webp' :
                       'image/jpeg'; // default
      updateOrCreateMeta('og:image:type', imageType);
    }

    // Set Twitter Card tags
    updateOrCreateNameMeta('twitter:card', twitterCard);
    updateOrCreateNameMeta('twitter:title', title);
    updateOrCreateNameMeta('twitter:description', description);
    
    if (finalImage) {
      const imageUrl = finalImage.startsWith('http') ? finalImage : `${window.location.origin}${finalImage}`;
      updateOrCreateNameMeta('twitter:image', imageUrl);
    }
    
    if (seoConfig.social.twitter) {
      updateOrCreateNameMeta('twitter:site', seoConfig.social.twitter);
    }
  }, [title, description, ogImage, ogImageWidth, ogImageHeight, ogType, articlePublisher, articleModifiedTime, twitterCard]);
}
