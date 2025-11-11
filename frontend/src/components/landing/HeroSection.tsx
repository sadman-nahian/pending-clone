import Link from "next/link";

interface HeroSectionProps {
    title: string;
    subtitle: string;
    ctaText: string;
    ctaHref: string;
}

export const HeroSection = ({ title, subtitle, ctaText, ctaHref }: HeroSectionProps) => (
    <div className="text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-4">
            {title}
        </h1>
        <p className="text-lg md:text-xl text-gray-600 max-w-2xl mb-6">
            {subtitle}
        </p>
        <Link
            href={ctaHref}
            className="px-8 py-4 rounded-lg bg-blue-900 text-white font-semibold hover:bg-blue-800 transition text-lg"
        >
            {ctaText}
        </Link>
    </div>
);
