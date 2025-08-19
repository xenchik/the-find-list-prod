// components/SEO.tsx
import { NextSeo } from "next-seo";

type SEOProps = {
    title: string;
    description: string;
    url: string;
    image?: string;
    schema?: object;
    locale?: string;
    tags?: string[];
};

export default function SEO({
    title,
    description,
    url,
    image,
    schema,
    locale = "en_US",
    tags = [],
}: SEOProps) {
    return (
        <>
            <NextSeo
                title={`${title} | The Find List`}
                description={description}
                canonical={url}
                openGraph={{
                    title: title,
                    description: description,
                    url,
                    locale,
                    type: "article",
                    images: image
                        ? [{ url: image, alt: title, width: 1200, height: 630 }]
                        : [],
                    article: {
                        tags,
                        authors: ["The Find List"],
                    },
                }}
                additionalMetaTags={[
                    {
                        name: "keywords",
                        content: tags.join(", "),
                    },
                ]}
            />

            {/* Schema.org JSON-LD */}
            {schema && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(schema),
                    }}
                />
            )}
        </>
    );
}
