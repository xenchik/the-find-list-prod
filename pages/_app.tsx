// pages/_app.tsx
import type { AppProps } from 'next/app';
import Head from 'next/head';
import Footer from '../components/Footer';
import CookieConsent from 'react-cookie-consent'; // install with: npm i react-cookie-consent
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
            <CookieConsent
                location="bottom"
                buttonText="Accept"
                cookieName="thefindlist_consent"
                style={{ background: "#2B373B" }}
                buttonStyle={{ color: "#fff", fontSize: "13px" }}
                expires={150}
            >
                We use cookies for Google Analytics and affiliate tracking.{" "}
                <a href="/legal/cookie-policy" className="underline">
                    Learn more
                </a>
            </CookieConsent>
        </>
    );
}
