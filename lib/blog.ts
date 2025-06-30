// --- lib/blog.ts ---
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const contentDirectory = path.join(process.cwd(), 'content', 'blog');

export type Post = {
    slug: string;
    title: string;
    date: string;
    excerpt: string;
    coverImage?: string | null;
    tags?: string[];
    content: string;
};

// Get all slugs for a given locale, fallback to 'en'
export function getPostSlugs(locale: string = 'en'): string[] {
    const localeDir = path.join(contentDirectory, locale);
    if (!fs.existsSync(localeDir)) return [];
    return fs.readdirSync(localeDir).filter((file) => file.endsWith('.md'));
}

// Get post data from slug + locale, fallback to 'en'
export function getPostData(slug: string, locale: string = 'en'): Post {
    const realSlug = slug.replace(/\.md$/, '');
    const fullPath = path.join(contentDirectory, locale, `${realSlug}.md`);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);

    return {
        slug: realSlug,
        title: data.title || 'Untitled Post',
        date: data.date || 'Unknown date',
        excerpt: data.excerpt || content.slice(0, 160) + '...',
        coverImage: data.coverImage || null,
        tags: data.tags || [],
        content,
    };
}

// Get all posts sorted by date for locale, fallback to 'en'
export function getSortedPostsData(locale: string = 'en'): Post[] {
    const slugs = getPostSlugs(locale);
    const posts = slugs.map((slug) => getPostData(slug, locale));
    return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}
