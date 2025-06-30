// --- components/Header.tsx ---
import Link from 'next/link';

export default function Header() {
    return (
        <header className="max-w-4xl mx-auto px-6 py-6 flex justify-between items-center border-b">
            <Link href="/" className="text-2xl font-serif font-bold text-gray-900">
                The Find List
            </Link>
            <nav className="space-x-6 text-gray-700 font-medium">
                <Link href="/blog" className="hover:underline">
                    Blog
                </Link>
                <Link href="/search" className="hover:underline">
                    Search Bags
                </Link>
                <Link href="/wishlist" className="hover:underline">
                    Wishlist
                </Link>
                <Link href="/about" className="hover:underline">
                    About
                </Link>
            </nav>
        </header>
    );
}
