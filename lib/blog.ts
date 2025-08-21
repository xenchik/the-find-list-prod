// lib/blog.ts
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { serialize } from 'next-mdx-remote/serialize';
import remarkGfm from 'remark-gfm';
import remarkBreaks from 'remark-breaks';
import rehypeSlug from 'rehype-slug';

const contentDirectory = path.join(process.cwd(), 'content', 'blog');
const supportedLocales = ['en', 'es', 'fr', 'ja', 'ko', 'zh'];

// Get folder path for a locale, default to 'en' if not supported
function getLocaleDir(locale: string) {
    if (!supportedLocales.includes(locale)) locale = 'en';
    return path.join(contentDirectory, locale);
}

// Get all markdown/MDX filenames for a locale
export function getPostSlugs(locale: string): string[] {
    const localeDir = getLocaleDir(locale);
    if (!fs.existsSync(localeDir)) return [];

    return fs
        .readdirSync(localeDir)
        .filter((file) => file.endsWith('.md') || file.endsWith('.mdx'));
}

/**
 * Get only frontmatter metadata
 */
export function getPostMetaData(locale: string) {
    const slugs = getPostSlugs(locale);
    const posts = slugs.map((slug) => {
        const fullPath = path.join(getLocaleDir(locale), slug);
        if (!fs.existsSync(fullPath)) return null;

        const fileContents = fs.readFileSync(fullPath, 'utf8');
        const { data } = matter(fileContents);

        if (!data.title || !data.date || !data.excerpt) return null;

        return {
            slug: slug.replace(/\.(md|mdx)$/, ''),
            title: data.title,
            date: data.date,
            excerpt: data.excerpt,
            tags: data.tags || [],
            coverImage: data.coverImage || null,
        };
    });

    return posts
        .filter((p): p is NonNullable<typeof p> => !!p)
        .sort((a, b) => (a.date > b.date ? -1 : 1));
}

/**
 * Get full post with serialized MDX content
 */
export async function getPostBySlug(slug: string, locale: string) {
    const realSlug = slug.replace(/\.(md|mdx)$/, '');
    let fullPath = path.join(getLocaleDir(locale), `${realSlug}.md`);

    if (!fs.existsSync(fullPath)) {
        fullPath = path.join(getLocaleDir(locale), `${realSlug}.mdx`);
        if (!fs.existsSync(fullPath)) return null;
    }

    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);

    if (!data.title || !data.date || !data.excerpt) return null;

    const mdxSource = await serialize(content, {
        mdxOptions: {
            remarkPlugins: [remarkGfm, remarkBreaks],
            rehypePlugins: [rehypeSlug],
        },
    });

    return {
        slug: realSlug,
        title: data.title,
        date: data.date,
        excerpt: data.excerpt,
        tags: data.tags || [],
        coverImage: data.coverImage || null,
        product: data.product || null,
        price: data?.product?.price || null,
        brand: data?.product?.brand || null,
        content: mdxSource,
    };
}

/**
 * Get all posts fully (with content) for a locale
 */
export async function getSortedPostsData(locale: string) {
    const slugs = getPostSlugs(locale);
    if (!slugs.length) return [];

    const posts = await Promise.all(
        slugs.map((slug) => getPostBySlug(slug, locale))
    );

    return posts
        .filter((p): p is NonNullable<typeof p> => !!p)
        .sort((a, b) => (a.date > b.date ? -1 : 1));
}

/**
 * Get all tags for a locale
 */
export async function getAllTags(locale: string): Promise<string[]> {
    const posts = await getSortedPostsData(locale);
    const tags = new Set<string>();

    posts.forEach((post) => {
        (post.tags || []).forEach((tag: string) => tags.add(tag));
    });

    return Array.from(tags).sort();
}
 