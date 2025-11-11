import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface FinalCTAProps {
    title: string;
    subtitle: string;
    ctaText: string;
    ctaHref: string;
}

export const FinalCTA = ({ title, subtitle, ctaText, ctaHref }: FinalCTAProps) => (
    <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            {title}
        </h2>
        <p className="text-lg text-gray-600 mb-8 max-w-2xl">
            {subtitle}
        </p>
        <Link
            href={ctaHref}
            className="px-8 py-4 rounded-lg bg-blue-900 text-white font-semibold hover:bg-blue-800 transition text-lg inline-flex items-center gap-2"
        >
            {ctaText} <ArrowRight className="w-5 h-5" />
        </Link>
    </div>
);
