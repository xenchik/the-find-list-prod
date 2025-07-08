// lib/jsonLdHelpers.ts
export function getProductJsonLd({
    name,
    description,
    image,
    url,
    brand,
    price,
}: {
    name: string;
    description: string;
    image: string;
    url: string;
    brand: string;
    price?: string;
}) {
    return {
        "@context": "https://schema.org/",
        "@type": "Product",
        name,
        image,
        description,
        brand: {
            "@type": "Brand",
            name: brand,
        },
        offers: {
            "@type": "Offer",
            url,
            priceCurrency: "USD",
            price: price || "0.00",
            itemCondition: "https://schema.org/UsedCondition",
            availability: "https://schema.org/InStock",
        },
    };
}
