// types/blog.ts
export type Post = {
    slug: string;
    title: string;
    date: string;
    excerpt: string;
    coverImage?: string | null;
    tags?: string[];
    content: string;
};
