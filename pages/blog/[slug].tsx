// pages/blog/[slug].tsx
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import SEO from "../../components/SEO";
import { getPostBySlug, getPostSlugs } from "../../lib/blog";
import { Post } from "../../types/blog";
import { getProductJsonLd } from "../../lib/jsonLdHelpers";
import { MDXRemote, MDXRemoteSerializeResult } from "next-mdx-remote";
import { useRouter } from "next/router";
import Link from "next/link";

type Props = {
    post: Omit<Post, "content"> & { content: MDXRemoteSerializeResult };
    schema?: object;
};

export default function BlogPost({ post, schema }: Props) {
    const { locale = "en" } = useRouter();
    const canonicalUrl = `https://www.thefindlist.com/blog/${post.slug}`;

    return (
        <>
            <SEO
                title={post.title}
                description={post.excerpt}
                url={canonicalUrl}
                image={post.coverImage}
                schema={schema}
                locale={locale === "fr" ? "fr_FR" : "en_US"}
                tags={post.tags}
            />

            <Header />
            <main className="max-w-3xl mx-auto px-6 py-20 font-serif">
                <article>
                    <h1 className="text-4xl font-extrabold text-gray-900 mb-4">
                        {post.title}
                    </h1>
                    <p className="text-sm text-gray-500 mb-8">{post.date}</p>

                    {post.coverImage && (
                        <figure className="mb-10">
                            <img
                                src={post.coverImage}
                                alt={`Condition guide for vintage bags - ${post.title}`}
                                className="w-full h-64 object-cover rounded-lg shadow"
                                loading="lazy"
                            />
                            <figcaption className="text-xs text-gray-500 mt-2">
                                Example: “Rows of Louis Vuitton resale bags showing different
                                condition grades”
                            </figcaption>
                        </figure>
                    )}

                    <div className="prose prose-lg max-w-none text-gray-800">
                        <MDXRemote {...post.content} />

                        {/* Internal link example */}
                        <p className="mt-6">
                            👉 Want tips on spotting authentic pre-owned handbags? Check out
                            our{" "}
                            <Link
                                href="/how-to-buy-secondhand"
                                className="text-indigo-600 underline hover:text-indigo-800"
                            >
                                guide on how to buy secondhand bags
                            </Link>
                            .
                        </p>
                    </div>

                    {post.tags?.length > 0 && (
                        <div className="mt-6 space-x-3">
                            {post.tags.map((tag) => (
                                <span
                                    key={tag}
                                    className="inline-block bg-gray-200 rounded-full px-3 py-1 text-xs font-semibold text-gray-700"
                                >
                                    #{tag}
                                </span>
                            ))}
                        </div>
                    )}
                </article>
            </main>
            <Footer />
        </>
    );
}

export async function getStaticProps({
    params,
    locale,
}: {
    params: { slug: string };
    locale: string;
}) {
    const post = await getPostBySlug(params.slug, locale);
    if (!post) return { notFound: true };

    const schema = post?.product
        ? getProductJsonLd({
            name: post.title,
            description: post.excerpt,
            image: post.coverImage,
            url: `https://www.thefindlist.com/blog/${post.slug}`,
            brand: post.product.brand,
            price: post.product.price,
        })
        : null;

    return {
        props: {
            post,
            schema,
        },
    };
}

export async function getStaticPaths({ locales }: { locales: string[] }) {
    const paths: { params: { slug: string }; locale: string }[] = [];

    for (const locale of locales) {
        const slugs = getPostSlugs(locale);
        slugs.forEach((slug) => {
            paths.push({
                params: { slug: slug.replace(/\.md$/, "") },
                locale,
            });
        });
    }

    return {
        paths,
        fallback: false,
    };
}
