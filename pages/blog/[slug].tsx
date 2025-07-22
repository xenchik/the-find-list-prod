// pages/blog/[slug].tsx
import Head from 'next/head';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { getPostBySlug, getPostSlugs } from '../../lib/blog';
import { Post } from '../../types/blog';
import { getProductJsonLd } from '../../lib/jsonLdHelpers';
import { MDXRemote, MDXRemoteSerializeResult } from 'next-mdx-remote';
import { useRouter } from 'next/router';

type Props = {
    post: Omit<Post, 'content'> & { content: MDXRemoteSerializeResult };
    schema?: object;
};

export default function BlogPost({ post, schema }: Props) {
    const { locale = 'en' } = useRouter();

    return (
        <>
            <Head>
                <title>{post.title} | The Find List</title>
                <meta name="description" content={post.excerpt} />

                <meta property="og:title" content={post.title} />
                <meta property="og:description" content={post.excerpt} />
                {post.coverImage && <meta property="og:image" content={post.coverImage} />}
                <meta property="og:type" content="article" />
                <meta property="og:locale" content={locale === 'fr' ? 'fr_FR' : 'en_US'} />

                <meta name="twitter:card" content="summary_large_image" />
                {post.coverImage && <meta name="twitter:image" content={post.coverImage} />}

                {schema && (
                    <script
                        type="application/ld+json"
                        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
                    />
                )}
            </Head>
            <Header />
            <main className="max-w-3xl mx-auto px-6 py-20 font-serif">
                <article>
                    <h1 className="text-4xl font-extrabold text-gray-900 mb-4">{post.title}</h1>
                    <p className="text-sm text-gray-500 mb-8">{post.date}</p>
                    {post.coverImage && (
                        <img
                            src={post.coverImage}
                            alt={post.title}
                            className="w-full h-64 object-cover rounded-lg shadow mb-10"
                            loading="lazy"
                        />
                    )}
                    <div className="prose prose-lg max-w-none text-gray-800">
                        <MDXRemote {...post.content} />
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
            url: `https://www.thefindlist.com/go/${post.slug}`,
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
                params: { slug: slug.replace(/\.md$/, '') },
                locale,
            });
        });
    }

    return {
        paths,
        fallback: false,
    };
}
