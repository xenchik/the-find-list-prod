'use client';

import { useRouter } from 'next/router';

export default function LanguageSwitcher() {
    const router = useRouter();
    const { locale, locales, pathname, asPath, query } = router;

    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const newLocale = e.target.value;
        router.push({ pathname, query }, asPath, { locale: newLocale });
    };

    return (
        <div className="absolute top-6 right-6 text-sm text-gray-600 z-50">
            <select
                value={locale}
                onChange={handleChange}
                className="bg-white border border-gray-300 rounded px-2 py-1 shadow-sm"
                aria-label="Select language"
            >
                {locales?.map((loc) => (
                    <option key={loc} value={loc}>
                        {languageName(loc)}
                    </option>
                ))}
            </select>
        </div>
    );
}

function languageName(code: string) {
    const map: Record<string, string> = {
        en: 'English',
        es: 'Español',
        zh: '中文',
        ja: '日本語',
        ko: '한국어',
    };
    return map[code] || code;
}
