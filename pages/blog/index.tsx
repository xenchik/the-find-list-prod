// pages/blog/index.tsx
import Head from 'next/head';
import Link from 'next/link';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { getSortedPostsData } from '../../lib/blog';
import { Post } from '../../types/blog';

type Props = {
    posts: Post[];
};

export default function BlogIndex({ posts }: Props) {
    return (
        <>
            <Head>
                <title>Blog | The Find List</title>
                <meta
                    name="description"
                    content="Pre-loved luxury insights, guides & bag stories."
                />
            </Head>
            <Header />
            <main className="max-w-4xl mx-auto px-6 py-16">
                <h1 className="text-3xl font-bold mb-6">The Find List Blog</h1>
                <ul className="space-y-12">
                    {posts.map((post) => (
                        <li key={post.slug} className="group border-b pb-8">
                            {post.coverImage && (
                                <Link href={`/blog/${post.slug}`}>
                                    <img
                                        src={post.coverImage}
                                        alt={post.title}
                                        className="w-full h-60 object-cover rounded-lg shadow-md mb-4 group-hover:opacity-80 transition"
                                    />
                                </Link>
                            )}
                            <h2 className="text-2xl font-semibold">
                                <Link href={`/blog/${post.slug}`} className="hover:underline">
                                    {post.title}
                                </Link>
                            </h2>
                            <p className="text-sm text-gray-500 mb-2">{post.date}</p>
                            <p className="text-gray-700 mb-4">{post.excerpt}</p>
                            <Link
                                href={`/blog/${post.slug}`}
                                className="text-blue-600 hover:text-blue-800 font-medium"
                            >
                                Read more →
                            </Link>
                        </li>
                    ))}
                </ul>
            </main>
            <Footer />
        </>
    );
}

export async function getStaticProps({ locale }: { locale: string }) {
    const posts = await getSortedPostsData(locale); // ✅ FIXED
    return {
        props: {
            posts,
        },
    };
}
