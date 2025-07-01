// --- pages/blog/[slug].tsx ---
import { GetStaticPaths, GetStaticProps } from 'next';
import { marked } from 'marked';
import Head from 'next/head';
import Header from '../../components/Header';
<<<<<<< HEAD
import { getPostData, getSortedPostsData, getPostSlugs } from '../../lib/blog';
=======
import { getPostData, getSortedPostsData } from '../../lib/blog';
>>>>>>> f322d4f97b8e52b7ce56d585a3a904374c550e51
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

export const getStaticPaths: GetStaticPaths = async ({ locales }) => {
    const paths: { params: { slug: string }; locale: string }[] = [];

    locales?.forEach((locale) => {
        const slugs = getPostSlugs(locale);
        slugs.forEach((fileName) => {
            const slug = fileName.replace(/\.md$/, '');
            paths.push({ params: { slug }, locale });
        });
    });

    return { paths, fallback: false };
};

export const getStaticProps: GetStaticProps = async ({ params, locale }) => {
    const post = getPostData(params?.slug as string, locale || 'en');
    return { props: { post } };
};
