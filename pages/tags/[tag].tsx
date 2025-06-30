// --- pages/tags/[tag].tsx ---
import { useRouter } from 'next/router';
import Head from 'next/head';
import Link from 'next/link';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { getSortedPostsData } from '../../lib/blog';
import { Post } from '../../types/blog';

type Props = {
    tag: string;
    posts: Post[];
};

export default function TagPage({ tag, posts }: Props) {
    const title = `Posts tagged with "${tag}"`;

    return (
        <>
            <Head>
                <title>{title} | The Find List Blog</title>
                <meta name="description" content={`Browse all blog posts tagged with ${tag}`} />
            </Head>
            <Header />
            <main className="max-w-4xl mx-auto px-4 pt-12 pb-24">
                <h1 className="text-3xl font-bold mb-8">{title}</h1>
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

export async function getStaticPaths() {
    const posts = getSortedPostsData();
    const tags = Array.from(new Set(posts.flatMap((post) => post.tags || [])));
    const paths = tags.map((tag) => ({ params: { tag } }));
    return { paths, fallback: false };
}

export async function getStaticProps({ params }: { params: { tag: string } }) {
    const allPosts = getSortedPostsData();
    const tag = params.tag;
    const posts = allPosts.filter((post) => post.tags?.includes(tag));
    return { props: { tag, posts } };
}
