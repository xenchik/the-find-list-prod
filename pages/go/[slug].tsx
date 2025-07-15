import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

const fallbackRedirects: Record<string, string> = {
    'ferragamo-shell': 'https://www.ebay.com/itm/1234567890?campid=your-aff-id',
};

export default function RedirectPage() {
    const router = useRouter();
    const { slug } = router.query;

    useEffect(() => {
        async function handleRedirect() {
            if (!slug || typeof slug !== 'string') return;

            let url = fallbackRedirects[slug];

            if (!url) {
                const { data } = await supabase
                    .from('redirects')
                    .select('url')
                    .eq('slug', slug)
                    .single();

                url = data?.url;

                if (url) {
                    await supabase
                        .from('redirects')
                        .update({ clicks: supabase.raw('clicks + 1') })
                        .eq('slug', slug);
                }
            }

            if (url) {
                if (window.gtag) {
                    window.gtag('event', 'click', {
                        event_category: 'Affiliate Link',
                        event_label: slug,
                    });
                }
                window.location.href = url;
            } else {
                router.push('/404');
            }
        }

        handleRedirect();
    }, [slug, router]);

    return <p className="text-center mt-20">Redirecting...</p>;
}
