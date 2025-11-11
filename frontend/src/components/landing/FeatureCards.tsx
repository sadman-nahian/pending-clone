import { ReactNode } from "react";

interface FeatureCard {
    icon: ReactNode;
    title: string;
    description: string;
}

interface FeatureCardsProps {
    features: FeatureCard[];
}

export const FeatureCards = ({ features }: FeatureCardsProps) => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl w-full mb-24">
        {features.map((feature, index) => (
            <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow hover:border-blue-200"
            >
                <div className="text-blue-600 mb-4 flex justify-center">
                    {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2 text-center">
                    {feature.title}
                </h3>
                <p className="text-gray-600 text-center">
                    {feature.description}
                </p>
            </div>
        ))}
    </div>
);
