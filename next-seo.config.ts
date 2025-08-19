// next-seo.config.ts
import { DefaultSeoProps } from "next-seo";

const defaultSEO: DefaultSeoProps = {
    titleTemplate: "%s | The Find List",
    defaultTitle: "The Find List - Curated Vintage & Designer Bags",
    description:
        "Discover rare, vintage, and pre-loved designer bags. The Find List curates unique finds from trusted sources around the world.",
    canonical: "https://www.thefindlist.com",
    openGraph: {
        type: "website",
        locale: "en_US",
        url: "https://www.thefindlist.com",
        siteName: "The Find List",
        title: "The Find List - Curated Vintage & Designer Bags",
        description:
            "Your go-to destination for rare, vintage, and pre-loved designer bags from Chanel, Hermès, Louis Vuitton, and more.",
        images: [
            {
                url: "https://www.thefindlist.com/images/default-og.jpg", // fallback OG image
                width: 1200,
                height: 630,
                alt: "The Find List - Curated Vintage & Designer Bags",
            },
        ],
    },
    additionalMetaTags: [
        {
            name: "keywords",
            content:
                "vintage bags, designer handbags, pre-loved bags, rare bags, Chanel vintage, Hermès Birkin, Louis Vuitton secondhand",
        },
        {
            name: "author",
            content: "The Find List",
        },
    ],
    additionalLinkTags: [
        {
            rel: "icon",
            href: "/favicon.ico",
        },
        {
            rel: "apple-touch-icon",
            href: "/apple-touch-icon.png",
            sizes: "180x180",
        },
        {
            rel: "manifest",
            href: "/site.webmanifest",
        },
    ],
};

export default defaultSEO;

