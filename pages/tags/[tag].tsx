import { GetStaticPaths, GetStaticProps } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { getSortedPostsData, getAllTags } from '../../lib/blog';

type Post = {
    slug: string;
    title: string;
    date: string;
    excerpt: string;
    tags: string[];
    coverImage?: string | null;
};

type Props = {
    tag: string;
    posts: Post[];
};

export default function TagPage({ tag, posts }: Props) {
    return (
        <>
            <Head>
                <title>{`Posts tagged "${tag}" | The Find List`}</title>
                <meta name="description" content={`Browse all posts tagged with ${tag}`} />
            </Head>
            <Header />
            <main className="max-w-4xl mx-auto px-4 pt-12 pb-24">
                <h1 className="text-3xl font-bold mb-8">
                    {`Posts tagged with "${tag}"`}
                </h1>
                <ul className="space-y-8">
                    {posts.map((post) => (
                        <li key={post.slug}>
                            <Link href={`/blog/${post.slug}`} className="group block">
                                <h2 className="text-2xl font-semibold text-gray-900 group-hover:underline">
                                    {post.title}
                                </h2>
                                <p className="text-sm text-gray-500">{post.date}</p>
                                <p className="text-gray-700">{post.excerpt}</p>
                            </Link>
                        </li>
                    ))}
                </ul>
            </main>
            <Footer />
        </>
    );
}

export const getStaticPaths: GetStaticPaths = async ({ locales }) => {
    const paths: { params: { tag: string }; locale?: string }[] = [];

    for (const locale of locales || ['en']) {
        const tags = await getAllTags(locale);
        tags.forEach((tag) => {
            paths.push({ params: { tag }, locale });
        });
    }

    return { paths, fallback: false };
};

export const getStaticProps: GetStaticProps = async ({ params, locale }) => {
    const allPosts = await getSortedPostsData(locale as string); // ✅ Pass locale
    const tag = params?.tag as string;
    const posts = allPosts.filter((post) => post.tags?.includes(tag));

    return { props: { tag, posts } };
};
