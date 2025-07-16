// pages/legal/[slug].tsx
import { GetStaticProps, GetStaticPaths } from 'next';
import { getLegalPage, getLegalSlugs } from '../../lib/legal';
import { MDXRemote } from 'next-mdx-remote';
import Head from 'next/head';
import { useRouter } from 'next/router';

export default function LegalPage({ content, title }) {
    const { locale } = useRouter();

    return (
        <main className="max-w-3xl mx-auto px-6 py-20 font-serif">
            <Head>
                <title>{title} | The Find List</title>
            </Head>
            <article className="prose prose-lg">
                <MDXRemote {...content} />
            </article>
        </main>
    );
}

export const getStaticProps: GetStaticProps = async ({ params, locale = 'en' }) => {
    const slug = params?.slug as string;
    const page = await getLegalPage(locale, slug);

    if (!page) {
        return { notFound: true };
    }

    return {
        props: {
            content: page.content,
            title: page.title,
        },
    };
};

export const getStaticPaths: GetStaticPaths = async ({ locales }) => {
    const paths = [];

    for (const locale of locales || ['en']) {
        const slugs = getLegalSlugs(locale);
        slugs.forEach((slug) => {
            paths.push({ params: { slug }, locale });
        });
    }

    return {
        paths,
        fallback: false,
    };
};
