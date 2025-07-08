// pages/blog/[slug].tsx
import { marked } from 'marked';
import Head from 'next/head';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { getPostData, getPostSlugs } from '../../lib/blog';
import { Post } from '../../types/blog';
import { getProductJsonLd } from '../../lib/jsonLdHelpers';


type Props = {
    post: Post;
};

export default function BlogPost({ post }: Props) {
    return (
        <>
            <Head>
                <title>{post.title} | The Find List</title>
                <meta name="description" content={post.excerpt} />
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
                        />
                    )}
                    <div
                        className="prose prose-lg max-w-none text-gray-800"
                        dangerouslySetInnerHTML={{ __html: marked(post.content) }}
                    />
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
    const post = getPostData(params.slug, locale);
    return {
        props: {
            post,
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
