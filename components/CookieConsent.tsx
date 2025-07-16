// --- components/CookieConsent.tsx ---
import { useEffect, useState } from 'react';

const COOKIE_NAME = 'tfListCookieConsent';

export default function CookieConsent() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        if (!localStorage.getItem(COOKIE_NAME)) setVisible(true);
    }, []);

    const accept = () => {
        localStorage.setItem(COOKIE_NAME, 'accepted');
        setVisible(false);
    };

    const reject = () => {
        localStorage.setItem(COOKIE_NAME, 'rejected');
        setVisible(false);
    };

    if (!visible) return null;

    return (
        <div className="fixed bottom-4 left-4 right-4 md:right-8 md:bottom-8 bg-gray-900 text-white p-4 rounded-lg shadow-lg z-50 max-w-lg mx-auto md:max-w-sm">
            <div className="flex flex-col space-y-3">
                <p className="text-sm">
                    We use cookies to enhance your experience. See our <a href="/cookie-policy" className="underline">Cookie Policy</a>.
                </p>
                <div className="flex space-x-2">
                    <button onClick={accept} className="bg-yellow-500 px-4 py-2 rounded text-gray-900 font-semibold hover:bg-yellow-400">Accept</button>
                    <button onClick={reject} className="bg-gray-700 px-4 py-2 rounded text-white hover:bg-gray-600">Decline</button>
                </div>
            </div>
        </div>
    );
}
