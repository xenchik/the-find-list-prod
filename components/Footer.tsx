// --- components/Footer.tsx ---
import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="bg-gray-100 border-t border-gray-300 py-10 mt-20">
            <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-gray-700 text-sm">
                <div>
                    <h3 className="font-semibold mb-3">The Find List</h3>
                    <p>Your go-to site for rare, vintage, and pre-loved luxury bags.</p>
                    <p className="mt-2">Contact: <a href="mailto:thefindlistco@gmail.com" className="underline">thefindlistco@gmail.com</a></p>
                </div>

                <div>
                    <h3 className="font-semibold mb-3">Help & Info</h3>
                    <ul className="space-y-2">
                        <li><Link href="/about">About Us</Link></li>
                        <li><Link href="/faq">Help / FAQ</Link></li>
                        <li><Link href="/contact">Contact</Link></li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-semibold mb-3">Legal</h3>
                    <ul className="space-y-2">
                        <li><Link href="/legal/terms">Terms and Conditions</Link></li>
                        <li><Link href="/legal/privacy">Privacy Policy</Link></li>
                        <li><Link href="/legal/cookie-policy">Cookie Policy</Link></li>
                        <li><Link href="/legal/affiliate-disclosure">Affiliate Disclosure</Link></li>
                    </ul>
                </div>
            </div>
            <div className="text-center text-xs text-gray-500 mt-10">
                &copy; {new Date().getFullYear()} The Find List. All rights reserved.
            </div>
        </footer>
    );
}
