// next.config.js

/** @type {import('next').NextConfig} */
const nextConfig = {
    i18n: {
        locales: ['en', 'es', 'zh', 'ja', 'ko'], // Add any languages you plan to support
        defaultLocale: 'en',                    // Default language (English)
    },
    reactStrictMode: true,
};

module.exports = nextConfig;
