// next.config.js
module.exports = {
    reactStrictMode: true,
    i18n: {
        locales: ['en', 'es', 'fr', 'ja', 'ko', 'zh'],
        defaultLocale: 'en',
    },
    images: {
        domains: ['https://vwnjviqrtcwneniqxrwl.supabase.co'], // replace with your Supabase storage domain
    },
};
