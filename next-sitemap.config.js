/** @type {import('next-sitemap').IConfig} */
module.exports = {
    siteUrl: 'https://thefindlist.co',
    generateRobotsTxt: true,       // generates robots.txt
    changefreq: 'daily',           // tells Google you update often
    priority: 0.7,
    sitemapSize: 5000,             // max URLs per sitemap file
    exclude: ['/admin/*'],         // optional, skip private routes
};
