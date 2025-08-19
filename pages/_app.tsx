// pages/_app.tsx
import type { AppProps } from "next/app";
import Head from "next/head";
import { DefaultSeo } from "next-seo";
import defaultSEO from "../next-seo.config"; // <- create this file
import Footer from "../components/Footer";
import CookieConsent from "react-cookie-consent"; // install with: npm i react-cookie-consent
import "../styles/globals.css";

export default function MyApp({ Component, pageProps }: AppProps) {
    return (
        <>
            {/* Global Head (viewport + favicon) */}
            <Head>
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <link rel="icon" href="/favicon.ico" />
            </Head>

            {/* Default SEO config (site-wide) */}
            <DefaultSeo
                {...defaultSEO}
                openGraph={{
                    ...defaultSEO.openGraph,
                    images: [
                        ...(defaultSEO.openGraph?.images ?? []),
                        {
                            url: "https://www.thefindlist.com/images/default-og.jpg", // fallback OG image
                            width: 1200,
                            height: 630,
                            alt: "The Find List - Curated Vintage & Designer Bags",
                        },
                    ],
                }}
            />

            {/* Page content */}
            <Component {...pageProps} />

            {/* Footer (always at bottom) */}
            <Footer />

            {/* Cookie consent banner */}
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
