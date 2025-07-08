export type Post = {
    title: string;
    excerpt: string;
    date: string;
    tags?: string[];
    content: string;
    coverImage?: string;
    schemaProducts?: {
        name: string;
        description: string;
        image: string;
        url: string;
        brand: string;
        price?: string;
    }[];
};
