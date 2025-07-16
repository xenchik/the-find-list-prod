// pages/_app.tsx
import type { AppProps } from 'next/app';
import Head from 'next/head';
import Footer from '../components/Footer';
import CookieConsent from '../components/CookieConsent';
import '../styles/globals.css';

export default function MyApp({ Component, pageProps }: AppProps) {
    return (
        <>
            <Head>
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <meta name="description" content="Curated vintage, rare, and pre-loved designer bags." />
                <link rel="icon" href="/favicon.ico" />
            </Head>
            <Component {...pageProps} />
            <Footer />
            <CookieConsent />
        </>
    );
}
