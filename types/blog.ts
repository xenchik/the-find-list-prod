// --- types/blog.ts ---
export type Post = {
    slug: string;
    title: string;
    date: string;
    excerpt: string;
    content: string;
    tags?: string[];
    coverImage?: string;
};
