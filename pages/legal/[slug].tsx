// pages/legal/[slug].tsx
import { GetStaticProps, GetStaticPaths } from 'next';
import { getLegalPage, getLegalSlugs } from '../../lib/legal';
import { MDXRemote } from 'next-mdx-remote';
import Head from 'next/head';
import { useRouter } from 'next/router';

type Props = {
    content: any;
    title: string;
};

export default function LegalPage({ content, title }: Props) {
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

    // Try to get page for current locale
    let page = await getLegalPage(locale, slug);

    // If missing, fallback to English
    if (!page && locale !== 'en') {
        page = await getLegalPage('en', slug);
    }

    // If still missing, return 404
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

        // If folder missing, fallback to English slugs
        const effectiveSlugs = slugs.length ? slugs : getLegalSlugs('en');

        effectiveSlugs.forEach((slug) => {
            paths.push({ params: { slug }, locale });
        });
    }

    return {
        paths,
        fallback: false,
    };
};
