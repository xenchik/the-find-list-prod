// pages/legal/impressum.tsx
import Footer from '@/components/Footer';
import Head from 'next/head';

export default function Impressum() {
    return (
        <>
            <Head>
                <title>Impressum | The Find List</title>
                <meta name="description" content="Impressum for The Find List" />
            </Head>
            <main className="max-w-3xl mx-auto px-4 py-12">
                <h1 className="text-3xl font-bold mb-6">Impressum</h1>
                <p><strong>Website Owner:</strong> The Find List</p>
                <p><strong>Contact:</strong> hello@thefindlist.com</p>
                <p><strong>Address:</strong> Your Address Here</p>
                <p><strong>Responsible for content according to § 55 Abs. 2 RStV:</strong> Xenia Ovs</p>
                <p className="mt-6 text-sm text-gray-500">This is a legal requirement in countries such as Germany and Austria.</p>
            </main>
            <Footer />
        </>
    );
}
