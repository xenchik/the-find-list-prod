// --- components/Footer.tsx ---
import Link from 'next/link';
import { useRouter } from 'next/router';

const footerLabels: Record<string, Record<string, string>> = {
    en: {
        terms: 'Terms and Conditions',
        privacy: 'Privacy Policy',
        cookie: 'Cookie Policy',
        affiliate: 'Affiliate Disclosure',
        impressum: 'Impressum'
    },
    fr: {
        terms: 'Conditions générales',
        privacy: 'Politique de confidentialité',
        cookie: 'Politique de cookies',
        affiliate: 'Divulgation d’affiliation',
        impressum: 'Mentions légales'
    },
    es: {
        terms: 'Términos y condiciones',
        privacy: 'Política de privacidad',
        cookie: 'Política de cookies',
        affiliate: 'Divulgación de afiliados',
        impressum: 'Aviso legal'
    },
    ja: {
        terms: '利用規約',
        privacy: 'プライバシーポリシー',
        cookie: 'クッキーポリシー',
        affiliate: 'アフィリエイト開示',
        impressum: '特定商取引法に基づく表記'
    },
    ko: {
        terms: '이용 약관',
        privacy: '개인정보 보호정책',
        cookie: '쿠키 정책',
        affiliate: '제휴사 공개',
        impressum: '회사 정보'
    },
    zh: {
        terms: '服务条款',
        privacy: '隐私政策',
        cookie: 'Cookie 政策',
        affiliate: '联盟披露',
        impressum: '法律信息'
    }
};

export default function Footer() {
    const { locale = 'en' } = useRouter();
    const t = footerLabels[locale] || footerLabels['en'];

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
                        <li><Link href="/legal/terms">{t.terms}</Link></li>
                        <li><Link href="/legal/privacy">{t.privacy}</Link></li>
                        <li><Link href="/legal/cookie-policy">{t.cookie}</Link></li>
                        <li><Link href="/legal/affiliate-disclosure">{t.affiliate}</Link></li>
                        <li><Link href="/legal/impressum">{t.impressum}</Link></li>
                    </ul>
                </div>
            </div>
            <div className="text-center text-xs text-gray-500 mt-10">
                &copy; {new Date().getFullYear()} The Find List. All rights reserved.
            </div>
        </footer>
    );
}
