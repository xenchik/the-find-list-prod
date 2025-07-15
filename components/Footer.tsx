export default function Footer() {
    return (
        <footer className="mt-16 border-t pt-6 text-center text-sm text-gray-500">
            <p>© {new Date().getFullYear()} The Find List. All rights reserved.</p>
            <p className="mt-2">
                <a href="/terms" className="underline">Terms</a> ·
                <a href="/privacy" className="underline ml-2">Privacy</a> ·
                <a href="/contact" className="underline ml-2">Contact</a>
            </p>
        </footer>
    );
}
