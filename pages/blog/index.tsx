import Link from 'next/link';
import { getSortedPostsData } from '../../lib/blog';
import Header from '../../components/Header';

export default function BlogIndex({ posts }: { posts: any[] }) {
    return (
        <div className="min-h-screen bg-white text-black">
            <Header />
            <main className="max-w-4xl mx-auto px-4 py-12">
                <h1 className="text-4xl font-bold mb-10">Latest Articles</h1>
                <div className="grid gap-8 md:grid-cols-2">
                    {posts.map(({ slug, title, date, description }) => (
                        <div
                            key={slug}
                            className="border border-gray-200 rounded-2xl p-6 shadow hover:shadow-md transition"
                        >
                            <Link href={`/blog/${slug}`}>
                                <h2 className="text-2xl font-semibold text-gray-900 hover:text-blue-600 transition">
                                    {title}
                                </h2>
                            </Link>
                            <p className="text-sm text-gray-500 mt-1">{date}</p>
                            <p className="mt-3 text-gray-700">{description}</p>
                            <Link
                                href={`/blog/${slug}`}
                                className="inline-block mt-4 text-blue-600 hover:underline font-medium"
                            >
                                Read more →
                            </Link>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
}

export async function getStaticProps() {
    const posts = getSortedPostsData();
    return {
        props: {
            posts,
        },
    };
}
