// --- lib/blog.ts ---
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const postsDirectory = path.join(process.cwd(), 'content/blog');

export function getSortedPostsData() {
    const fileNames = fs.readdirSync(postsDirectory);

    const posts = fileNames.map((fileName) => {
        const slug = fileName.replace(/\.md$/, '');
        const fullPath = path.join(postsDirectory, fileName);
        const fileContents = fs.readFileSync(fullPath, 'utf8');
        const { data, content } = matter(fileContents);

        return {
            slug,
            title: data.title || 'Untitled Post',
            date: data.date || 'Unknown date',
            excerpt: data.excerpt || content.slice(0, 160) + '...',
            coverImage: data.coverImage || null,
            tags: data.tags || [],
            content,
        };
    });

    return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostData(slug: string) {
    const fullPath = path.join(postsDirectory, `${slug}.md`);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);

    return {
        slug,
        title: data.title || 'Untitled Post',
        date: data.date || 'Unknown date',
        excerpt: data.excerpt || content.slice(0, 160) + '...',
        coverImage: data.coverImage || null,
        tags: data.tags || [],
        content,
    };
}
