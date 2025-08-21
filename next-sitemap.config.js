/** @type {import('next-sitemap').IConfig} */
module.exports = {
    siteUrl: 'https://thefindlist.co',
    generateRobotsTxt: true,        // auto-generate robots.txt
    changefreq: 'daily',
    priority: 0.7,
    sitemapSize: 5000,              // max URLs per sitemap file
    exclude: ['/admin/*'],          // skip admin/private routes
    i18n: true,                     // include all locales automatically

    transform: async (config, path) => {
        // Custom priority and changefreq for different page types
        let priority = 0.7;
        let changefreq = 'daily';

        if (path === '/') {
            priority = 1.0;
            changefreq = 'daily';
        } else if (path.startsWith('/blog')) {
            priority = 0.8;
            changefreq = 'daily';
        } else if (path.startsWith('/legal')) {
            priority = 0.5;
            changefreq = 'monthly';
        }

        return {
            loc: path,           // url
            changefreq,
            priority,
            lastmod: new Date().toISOString(),
        };
    },

    robotsTxtOptions: {
        additionalSitemaps: [
            'https://thefindlist.co/sitemap.xml',
        ],
    },
};
