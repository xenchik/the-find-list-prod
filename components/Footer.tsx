// --- components/Footer.tsx ---
import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="border-t mt-20 py-8 text-center text-sm text-gray-500">
            <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
                <p>&copy; {new Date().getFullYear()} The Find List. All rights reserved.</p>

                <nav className="space-x-6">
                    <Link href="/about" className="hover:underline">
                        About
                    </Link>
                    <Link href="/contact" className="hover:underline">
                        Contact
                    </Link>
                    <Link href="/privacy" className="hover:underline">
                        Privacy
                    </Link>
                    <Link href="/terms" className="hover:underline">
                        Terms
                    </Link>
                </nav>

                <div className="flex space-x-4 text-gray-600">
                    {/* Replace # with your social URLs */}
                    <a
                        href="#"
                        aria-label="Instagram"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-gray-900"
                    >
                        <svg
                            className="w-5 h-5 fill-current"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                        >
                            <path d="M7 2C4.243 2 2 4.243 2 7v10c0 2.757 2.243 5 5 5h10c2.757 0 5-2.243 5-5V7c0-2.757-2.243-5-5-5H7zm10 2a3 3 0 110 6 3 3 0 010-6zm-5 2a5 5 0 100 10 5 5 0 000-10zm0 2a3 3 0 110 6 3 3 0 010-6z" />
                        </svg>
                    </a>
                    <a
                        href="#"
                        aria-label="Pinterest"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-gray-900"
                    >
                        <svg
                            className="w-5 h-5 fill-current"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                        >
                            <path d="M12 2a10 10 0 00-3 19.46c-.04-.48-.07-1.22.02-1.75.08-.45.53-2.9.53-2.9s-.14-.29-.14-.72c0-.67.39-1.17.88-1.17.41 0 .61.31.61.68 0 .41-.26 1.03-.4 1.6-.12.48.26.87.75.87 1 0 1.76-1.06 1.76-2.59 0-1.35-1-2.3-2.43-2.3-1.65 0-2.62 1.23-2.62 2.5 0 .5.19 1.05.42 1.35.05.06.06.11.04.17-.05.19-.15.62-.17.7-.03.12-.1.14-.23.09-.86-.4-1.39-1.62-1.39-2.62 0-2.13 1.55-4.1 4.48-4.1 2.35 0 4.18 1.67 4.18 3.9 0 2.34-1.48 4.22-3.55 4.22-.69 0-1.34-.36-1.56-.77l-.43 1.64c-.15.58-.56 1.31-.83 1.76a10 10 0 0014.5-8.87A10 10 0 0012 2z" />
                        </svg>
                    </a>
                    <a
                        href="#"
                        aria-label="Twitter"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-gray-900"
                    >
                        <svg
                            className="w-5 h-5 fill-current"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                        >
                            <path d="M23 3a10.9 10.9 0 01-3.14.86A4.48 4.48 0 0022.4.36a9.07 9.07 0 01-2.88 1.1 4.52 4.52 0 00-7.86 4.13A12.84 12.84 0 013 4.15 4.5 4.5 0 004.52 10a4.48 4.48 0 01-2.05-.57v.06a4.52 4.52 0 003.63 4.43 4.52 4.52 0 01-2.04.08 4.53 4.53 0 004.22 3.15A9.06 9.06 0 013 18.59 12.79 12.79 0 008.29 20c7.55 0 11.68-6.25 11.68-11.67 0-.18 0-.35-.01-.53A8.18 8.18 0 0023 3z" />
                        </svg>
                    </a>
                </div>
            </div>
        </footer>
    );
}
