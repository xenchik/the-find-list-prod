'use client';

import { useRouter } from 'next/router';

export default function LanguageSwitcher() {
    const router = useRouter();
    const { locale, locales, pathname, asPath, query } = router;

    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const newLocale = e.target.value;
        router.push({ pathname, query }, asPath, { locale: newLocale });
    };

    const languageMap: Record<string, string> = {
        en: 'English',
        es: 'Español',
        fr: 'Français',
        ja: '日本語',
        ko: '한국어',
        zh: '中文',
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
                        {languageMap[loc] || loc}
                    </option>
                ))}
            </select>
        </div>
    );
}
