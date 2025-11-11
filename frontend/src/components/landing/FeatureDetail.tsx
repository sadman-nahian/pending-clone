import { ReactNode } from "react";
import { CheckCircle, ArrowRight } from "lucide-react";

interface FeatureDetailProps {
    feature: {
        icon: ReactNode;
        title: string;
        details: {
            title: string;
            description: string;
            points: string[];
        };
    };
    index: number;
}

export const FeatureDetail = ({ feature, index }: FeatureDetailProps) => (
    <div className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12`}>
        {/* Content Side */}
        <div className="flex-1">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                {feature.details.title}
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                {feature.details.description}
            </p>
            <ul className="space-y-3">
                {feature.details.points.map((point, pointIndex) => (
                    <li key={pointIndex} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{point}</span>
                    </li>
                ))}
            </ul>
            <button className="mt-8 flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold">
                Learn more <ArrowRight className="w-4 h-4" />
            </button>
        </div>

        {/* Visual Side */}
        <div className="flex-1 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl p-8 min-h-[300px] flex items-center justify-center">
            <div className="text-center">
                <div className="text-blue-600 mb-4 flex justify-center">
                    {feature.icon}
                </div>
                <p className="text-gray-600 font-medium">
                    {feature.title} Demo
                </p>
                <p className="text-sm text-gray-500 mt-2">
                    Interactive visualization coming soon
                </p>
            </div>
        </div>
    </div>
);
