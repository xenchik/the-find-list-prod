<<<<<<< HEAD
﻿// --- pages/index.tsx ---
=======
// --- pages/index.tsx ---
>>>>>>> f322d4f97b8e52b7ce56d585a3a904374c550e51
import Link from 'next/link';
import Head from 'next/head';
import Header from '../components/Header';
import Footer from '../components/Footer';
<<<<<<< HEAD
import LanguageSwitcher from '../components/LanguageSwitcher'; // Optional for later
=======
>>>>>>> f322d4f97b8e52b7ce56d585a3a904374c550e51
import { getSortedPostsData } from '../lib/blog';
import { Post } from '../types/blog';

type Props = {
    posts: Post[];
};

export default function Home({ posts }: Props) {
    return (
        <>
            <Head>
                <title>The Find List Blog</title>
<<<<<<< HEAD
                <meta
                    name="description"
                    content="Explore rare, vintage, and pre-loved designer bags."
                />
            </Head>

            <Header />
            <LanguageSwitcher /> {/* Add when you build this */}

=======
                <meta name="description" content="Explore rare, vintage, and pre-loved designer bags." />
            </Head>
            <Header />
>>>>>>> f322d4f97b8e52b7ce56d585a3a904374c550e51
            <main className="max-w-4xl mx-auto px-6 pt-16 pb-24 font-serif">
                {/* Hero Section */}
                <section className="mb-16 text-center">
                    <h1 className="text-6xl font-extrabold tracking-tight mb-4 text-gray-900">
                        The Find List
                    </h1>
                    <p className="text-lg text-gray-600 max-w-xl mx-auto leading-relaxed">
<<<<<<< HEAD
                        Discover rare, vintage, and pre-loved luxury bags from around the
                        world.
=======
                        Discover rare, vintage, and pre-loved luxury bags from around the world.
>>>>>>> f322d4f97b8e52b7ce56d585a3a904374c550e51
                    </p>
                    <button
                        className="mt-8 bg-black text-white uppercase text-sm tracking-widest py-3 px-6 rounded hover:bg-gray-900 transition"
                        onClick={() => window.location.href = '/blog'}
                        aria-label="Explore Our Mission"
                    >
                        Explore Our Mission
                    </button>
                </section>

                {/* Blog Posts List */}
                <section>
                    <ul className="space-y-20">
                        {posts.map((post) => (
                            <li
                                key={post.slug}
                                className="flex flex-col md:flex-row gap-10 md:items-center"
                            >
                                {post.coverImage && (
                                    <img
                                        src={post.coverImage}
                                        alt={post.title}
                                        className="w-full md:w-64 h-48 rounded-lg object-cover flex-shrink-0 shadow-lg"
                                        loading="lazy"
                                    />
                                )}
                                <div>
                                    <Link href={`/blog/${post.slug}`} className="group block">
                                        <h2 className="text-3xl font-semibold text-gray-900 group-hover:underline">
                                            {post.title}
                                        </h2>
                                        <p className="mt-1 text-sm text-gray-500">{post.date}</p>
                                        <p className="mt-4 prose prose-lg max-w-none text-gray-700">
                                            {post.excerpt}
                                        </p>
                                    </Link>
                                    <div className="mt-4 space-x-3">
                                        {post.tags?.map((tag) => (
                                            <Link
                                                key={tag}
                                                href={`/tags/${tag}`}
                                                className="inline-block bg-gray-200 rounded-full px-3 py-1 text-xs font-semibold text-gray-700 hover:bg-gray-300 transition"
                                            >
                                                #{tag}
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                </section>
            </main>
<<<<<<< HEAD

=======
>>>>>>> f322d4f97b8e52b7ce56d585a3a904374c550e51
            <Footer />
        </>
    );
}

<<<<<<< HEAD
// Localized static props
export async function getStaticProps({ locale }: { locale: string }) {
    const posts = getSortedPostsData(locale || 'en');
=======
export async function getStaticProps() {
    const posts = getSortedPostsData();
>>>>>>> f322d4f97b8e52b7ce56d585a3a904374c550e51
    return {
        props: {
            posts,
        },
    };
}
