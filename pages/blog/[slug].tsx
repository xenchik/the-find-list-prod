// --- pages/blog/[slug].tsx ---
import { GetStaticPaths, GetStaticProps } from 'next';
import { getPostData, getSortedPostsData } from '../../lib/blog';
import { marked } from 'marked';
import Header from '../../components/Header';

export default function BlogPost({ post }: any) {
    return (
        <div className="max-w-3xl mx-auto p-4">
            <Header />
            <h1 className="text-3xl font-bold mb-2">{post.title}</h1>
            <p className="text-sm text-gray-500 mb-4">{post.date}</p>
            <div
                className="prose"
                dangerouslySetInnerHTML={{ __html: marked(post.content) }}
            ></div>
        </div>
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
