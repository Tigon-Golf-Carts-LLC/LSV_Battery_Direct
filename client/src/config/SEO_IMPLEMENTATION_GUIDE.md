# LSV Battery Direct - SEO Meta Tags Implementation Guide

## Overview
This guide explains the comprehensive SEO meta tags system implemented for LSV Battery Direct. The system dynamically generates Open Graph, Twitter Card, and search engine verification meta tags across all pages.

## Files Added

### 1. Configuration File
**Location:** `client/src/config/seo-config.ts`

This file contains all site-wide SEO settings:
- Site name, URL, default title/description
- Default social sharing images
- Social media profile URLs (Facebook, Twitter)
- Search engine verification codes (Google, Bing, Pinterest, Yandex)
- Open Graph and Twitter Card defaults

### 2. Enhanced Hook
**Location:** `client/src/hooks/use-document-head.ts`

Enhanced to support:
- Open Graph meta tags (og:*)
- Twitter Card meta tags
- Article-specific tags (for blog posts/guides)
- Dynamic image handling with fallbacks
- Automatic timestamp generation

### 3. Static Meta Tags
**Location:** `client/index.html`

Added fallback meta tags in the HTML `<head>`:
- Open Graph tags for social sharing
- Twitter Card tags
- Search engine verification placeholders
- Social profile link (rel="me")

## Technical Implementation Notes

### Article Tag Cleanup
The `useDocumentHead` hook automatically manages article-specific meta tags:
- When `ogType="article"` → adds `article:publisher` and `article:modified_time`
- When `ogType="website"` (default) → removes article-specific tags to prevent stale metadata

This ensures that navigating from an article page to a standard page properly cleans up article-specific metadata.

## How to Use

### Basic Usage (Current Implementation)
All existing pages continue to work without changes:

```typescript
import { useDocumentHead } from "@/hooks/use-document-head";

export default function MyPage() {
  useDocumentHead({
    title: "Page Title",
    description: "Page description",
  });
  
  return <div>...</div>;
}
```

### Advanced Usage with Images

```typescript
useDocumentHead({
  title: "Battery Product - LSV Battery Direct",
  description: "Premium 6V 225Ah golf cart battery...",
  ogImage: "/images/product.jpg",
  ogImageWidth: 1200,
  ogImageHeight: 630,
});
```

### Article/Blog Post Pages

For content pages like battery guides or blog posts:

```typescript
useDocumentHead({
  title: "Complete Golf Cart Battery Guide 2025",
  description: "Everything you need to know about golf cart batteries...",
  ogType: "article", // Changes from "website" to "article"
  articlePublisher: "https://facebook.com/lsvbatterydirect",
  articleModifiedTime: "2025-01-15T10:30:00+00:00",
  ogImage: "/images/battery-guide.jpg",
});
```

## Configuration Updates

### Adding Social Media Handles

Edit `client/src/config/seo-config.ts`:

```typescript
social: {
  facebook: "https://facebook.com/YOUR_PAGE_NAME",
  twitter: "@YOUR_TWITTER_HANDLE",
  twitterUrl: "https://twitter.com/YOUR_TWITTER_HANDLE",
}
```

### Adding Search Engine Verification Codes

1. Get your verification codes from:
   - Google Search Console: https://search.google.com/search-console
   - Bing Webmaster Tools: https://www.bing.com/webmasters
   - Pinterest: https://www.pinterest.com/settings/claim
   - Yandex Webmaster: https://webmaster.yandex.com

2. Update `client/src/config/seo-config.ts`:

```typescript
verification: {
  google: "YOUR_GOOGLE_CODE_HERE",
  bing: "YOUR_BING_CODE_HERE",
  pinterest: "YOUR_PINTEREST_CODE_HERE",
  yandex: "YOUR_YANDEX_CODE_HERE",
}
```

3. Uncomment the verification tags in `client/index.html`:

```html
<!-- Search Engine Verification Tags -->
<meta name="msvalidate.01" content="YOUR_BING_CODE" />
<meta name="google-site-verification" content="YOUR_GOOGLE_CODE" />
<meta name="p:domain_verify" content="YOUR_PINTEREST_CODE" />
<meta name="yandex-verification" content="YOUR_YANDEX_CODE" />
```

## Meta Tags Included

### Open Graph Tags (Facebook, LinkedIn, etc.)
- `og:locale` - Site language (en_US)
- `og:type` - Page type (website or article)
- `og:title` - Page title
- `og:description` - Page description
- `og:url` - Current page URL
- `og:site_name` - Site name
- `og:image` - Social sharing image
- `og:image:width` - Image width
- `og:image:height` - Image height
- `og:image:type` - Image MIME type
- `article:publisher` - Facebook page (for articles)
- `article:modified_time` - Last modified time (for articles)

### Twitter Card Tags
- `twitter:card` - Card type (summary_large_image)
- `twitter:title` - Tweet title
- `twitter:description` - Tweet description
- `twitter:image` - Tweet image
- `twitter:site` - Twitter account (@lsvbatterydirect)

### Search Engine Verification
- `msvalidate.01` - Bing verification
- `google-site-verification` - Google verification
- `p:domain_verify` - Pinterest verification
- `yandex-verification` - Yandex verification

## Testing Your Implementation

### 1. Facebook Sharing Debugger
Test how your pages appear on Facebook:
https://developers.facebook.com/tools/debug/

### 2. Twitter Card Validator
Test how your pages appear on Twitter:
https://cards-dev.twitter.com/validator

### 3. LinkedIn Post Inspector
Test how your pages appear on LinkedIn:
https://www.linkedin.com/post-inspector/

### 4. Meta Tags Inspector
View all meta tags on any page:
```javascript
// Run in browser console
document.querySelectorAll('meta[property^="og:"]').forEach(tag => {
  console.log(tag.getAttribute('property'), '=', tag.getAttribute('content'));
});

document.querySelectorAll('meta[name^="twitter:"]').forEach(tag => {
  console.log(tag.getAttribute('name'), '=', tag.getAttribute('content'));
});
```

## What Changed

### ✅ Added (No Existing Code Modified)
1. New SEO configuration file (`seo-config.ts`)
2. Enhanced `useDocumentHead` hook with new optional parameters
3. Added comprehensive meta tags to `index.html`
4. Added search engine verification placeholders
5. Added social profile link

### ✅ Backward Compatible
- All existing page implementations continue to work
- New parameters are optional
- Automatic fallbacks for missing values

## Benefits

1. **Improved Social Sharing** - Rich previews on Facebook, Twitter, LinkedIn
2. **Better SEO** - Proper Open Graph tags improve search rankings
3. **Search Engine Verification** - Easy integration with webmaster tools
4. **Dynamic Content** - Each page can have unique meta tags
5. **Fallback System** - Default values ensure every page has proper tags
6. **Article Support** - Special tags for blog posts and guides
7. **Automatic Timestamps** - For article modified times

## Support

For questions or issues with the SEO implementation:
1. Check this guide first
2. Review the configuration in `seo-config.ts`
3. Test with social media debugger tools
4. Verify meta tags are rendering correctly in browser inspector

---

**Last Updated:** January 2025  
**Version:** 1.0  
**Status:** Production Ready
