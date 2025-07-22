import fs from 'fs';
import { Feed } from 'rss';
import { getSortedPostsData } from '../lib/blog';

async function generate() {
    const posts = await getSortedPostsData('en'); // adjust locale if needed

    const feed = new Feed({
        title: 'The Find List Blog',
        description: 'Curated rare, vintage, and pre-loved designer bags.',
        id: 'https://thefindlist.co/',
        link: 'https://thefindlist.co/',
        language: 'en',
    });

    posts.forEach(p => {
        feed.addItem({
            title: p.title,
            id: `https://thefindlist.co/blog/${p.slug}`,
            link: `https://thefindlist.co/blog/${p.slug}`,
            date: new Date(p.date),
            description: p.excerpt,
        });
    });

    fs.writeFileSync('public/rss.xml', feed.rss2());
    console.log('✅ RSS generated: public/rss.xml');
}
generate();
