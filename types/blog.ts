import { MDXRemoteSerializeResult } from 'next-mdx-remote';

export type Post = {
    slug: string;
    title: string;
    date: string;
    excerpt: string;
    coverImage: string | null;
    tags?: string[];
    content: MDXRemoteSerializeResult;
    product?: {
        brand: string;
        price: string;
    };
};
