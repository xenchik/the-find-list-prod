// lib/blog.ts
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { Post } from '../types/blog';

const contentDirectory = path.join(process.cwd(), 'content', 'blog');

// Get all slugs for a given locale
export function getPostSlugs(locale: string): string[] {
    const localeDir = path.join(contentDirectory, locale);
    if (!fs.existsSync(localeDir)) return [];
    return fs.readdirSync(localeDir).filter((file) => file.endsWith('.md'));
}

// Get post by slug
export function getPostBySlug(slug: string, locale: string): Post {
    const realSlug = slug.replace(/\.md$/, '');
    const fullPath = path.join(contentDirectory, locale, `${realSlug}.md`);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);

    return {
        slug: realSlug,
        title: data.title,
        date: data.date,
        excerpt: data.excerpt,
        coverImage: data.coverImage || null,
        tags: data.tags || [],
        content,
    };
}

// Get all sorted posts for a locale
export function getSortedPostsData(locale: string): Post[] {
    const slugs = getPostSlugs(locale);
    const posts = slugs
        .map((slug) => getPostBySlug(slug, locale))
        .sort((a, b) => (a.date > b.date ? -1 : 1));
    return posts;
}

// Exported for dynamic page
export function getPostData(slug: string, locale: string): Post {
    return getPostBySlug(slug, locale);
}
