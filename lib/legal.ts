// lib/legal.ts
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { serialize } from 'next-mdx-remote/serialize';

const legalPath = path.join(process.cwd(), 'content', 'legal');
const supportedLocales = ['en', 'es', 'fr', 'ko', 'ja', 'zh']; // Adjust as needed

function getLocaleDir(locale: string) {
    return supportedLocales.includes(locale)
        ? path.join(legalPath, locale)
        : path.join(legalPath, 'en'); // fallback to English
}

export async function getLegalPage(locale: string, slug: string) {
    const fullPath = path.join(getLocaleDir(locale), `${slug}.md`);

    if (!fs.existsSync(fullPath)) {
        // fallback to English if locale version not found
        const fallbackPath = path.join(legalPath, 'en', `${slug}.md`);
        if (!fs.existsSync(fallbackPath)) return null;

        const fallbackContent = fs.readFileSync(fallbackPath, 'utf8');
        const { content, data } = matter(fallbackContent);
        const mdxSource = await serialize(content);
        return { content: mdxSource, title: data.title || slug };
    }

    const file = fs.readFileSync(fullPath, 'utf8');
    const { content, data } = matter(file);
    const mdxSource = await serialize(content);
    return { content: mdxSource, title: data.title || slug };
}
 
export function getLegalSlugs(locale: string): string[] {
    const dir = getLocaleDir(locale);

    // Wrap in try/catch — if folder doesn't exist, return empty array
    try {
        return fs
            .readdirSync(dir)
            .filter((f) => f.endsWith('.md'))
            .map((f) => f.replace(/\.md$/, ''));
    } catch (e) {
        return [];
    }
}
