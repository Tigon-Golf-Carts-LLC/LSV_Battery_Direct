// LSV Battery Direct - SEO Configuration
// This file contains all site-wide SEO settings for meta tags

export const seoConfig = {
  // Site Information
  siteName: "LSV Battery Direct",
  siteUrl: "https://lsvbatterydirect.com",
  defaultTitle: "LSV Battery Direct - Buy Low Speed Vehicle Batteries Direct",
  defaultDescription: "Shop Low Speed Vehicle Batteries for Golf Carts, LSV, NEV & MSV. Order from 96+ professional battery configurations. Buy direct and save! Call 1-844-888-7732",
  
  // Default Images
  defaultImage: "/attached_assets/LSV BATTERY DIRCET_1761662096546.png",
  defaultImageWidth: 1200,
  defaultImageHeight: 630,
  favicon: "/attached_assets/LSV BATTERY DIRECT FAVICON_1761662527319.png",
  
  // Social Media
  social: {
    facebook: "https://facebook.com/lsvbatterydirect",
    twitter: "@lsvbatterydirect",
    twitterUrl: "https://twitter.com/lsvbatterydirect",
  },
  
  // Search Engine Verification Codes
  verification: {
    google: "", // Add your Google verification code here
    bing: "", // Add your Bing verification code here
    pinterest: "", // Add your Pinterest verification code here
    yandex: "", // Add your Yandex verification code here
  },
  
  // Open Graph Settings
  ogLocale: "en_US",
  ogType: "website", // Default type, can be overridden per page
  
  // Twitter Card Settings
  twitterCardType: "summary_large_image",
  
  // Contact Information
  phone: "1-844-888-7732",
  
  // Business Information
  businessType: "Low Speed Vehicle Battery Retailer",
  geo: {
    region: "US",
    placename: "United States",
  }
};

export type SEOConfig = typeof seoConfig;
