// lib/seo.ts
export function getPostMeta({
    title,
    description,
    coverImage,
    slug,
}: {
    title: string;
    description: string;
    coverImage?: string;
    slug: string;
}) {
    const url = `https://www.thefindlist.com/blog/${slug}`;
    return {
        title: `${title} | The Find List`,
        description,
        openGraph: {
            title,
            description,
            images: [
                {
                    url: coverImage || "https://www.thefindlist.com/default-og.jpg",
                    width: 1200,
                    height: 630,
                },
            ],
            url,
            site_name: "The Find List",
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: [coverImage || "https://www.thefindlist.com/default-og.jpg"],
        },
    };
}
