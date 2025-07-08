export function getProductJsonLdArray(products: {
    name: string;
    description: string;
    image: string;
    url: string;
    brand: string;
    price?: string;
}[]) {
    return products.map((product) => ({
        "@context": "https://schema.org",
        "@type": "Product",
        name: product.name,
        image: product.image,
        description: product.description,
        brand: {
            "@type": "Brand",
            name: product.brand,
        },
        offers: {
            "@type": "Offer",
            url: product.url,
            priceCurrency: "USD",
            price: product.price || "0.00",
            availability: "https://schema.org/InStock",
            itemCondition: "https://schema.org/UsedCondition",
        },
    }));
}
