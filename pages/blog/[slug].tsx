// --- pages/blog/[slug].tsx ---
import { GetStaticPaths, GetStaticProps } from 'next';
import { marked } from 'marked';
import Head from 'next/head';
import Header from '../../components/Header';
import { getPostData, getSortedPostsData } from '../../lib/blog';
import { Post } from '../../types/blog';

type Props = {
    post: Post;
};

export default function BlogPost({ post }: Props) {
    return (
        <>
            <Head>
                <title>{post.title} | The Find List Blog</title>
                <meta name="description" content={post.excerpt || post.title} />
            </Head>
            <Header />
            <main className="max-w-3xl mx-auto px-4 pt-10 pb-20">
                <article>
                    <h1 className="text-4xl font-bold mb-2">{post.title}</h1>
                    <p className="text-sm text-gray-500 mb-6">{post.date}</p>
                    <div
                        className="prose prose-lg prose-neutral dark:prose-invert max-w-none"
                        dangerouslySetInnerHTML={{ __html: marked(post.content) }}
                    />
                </article>
            </main>
        </>
    );
}

export const getStaticPaths: GetStaticPaths = async () => {
    const posts = getSortedPostsData();
    const paths = posts.map((post) => ({ params: { slug: post.slug } }));
    return { paths, fallback: false };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
    const post = getPostData(params?.slug as string);
    return { props: { post } };
};
