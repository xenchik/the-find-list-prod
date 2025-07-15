export const defaultTitle = 'The Find List';
export const defaultDescription = 'Curated rare, vintage, and secondhand designer bags.';
export const siteUrl = 'https://www.thefindlist.com';

export function getSeoMeta({
    title,
    description,
    slug,
    coverImage,
}: {
    title: string;
    description: string;
    slug: string;
    coverImage?: string;
}) {
    const fullUrl = `${siteUrl}/blog/${slug}`;
    const image = coverImage || `${siteUrl}/default-og.jpg`;

    return {
        title: `${title} | The Find List`,
        description,
        openGraph: {
            title,
            description,
            images: [{ url: image, width: 1200, height: 630 }],
            url: fullUrl,
            site_name: 'The Find List',
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description,
            images: [image],
        },
    };
}
