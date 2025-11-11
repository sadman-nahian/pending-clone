import Link from "next/link";
import { Calendar, Users, Star, BarChart3 } from "lucide-react";
import {
  HeroSection,
  FeatureCards,
  FeatureDetail,
  FinalCTA,
} from "../../components/landing";

export default function LandingPage() {
  const features = [
    {
      icon: <Calendar className="w-12 h-12" />,
      title: "Easy Scheduling",
      description: "Create events with multiple time options in seconds",
      details: {
        title: "Flexible Event Creation",
        description:
          "Set up your event once and let guests choose from multiple time options that work for them.",
        points: [
          "Multiple date/time options",
          "Customizable time slots and durations",
          "Feature text goes here.",
        ],
      },
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: "Guest Management",
      description: "Track responses and manage your guest list effortlessly",
      details: {
        title: "Comprehensive Guest Management",
        description:
          "Keep track of who's coming, their preferences, and manage your guest list with ease.",
        points: [
          "At a glance RSVP",
          "VIP status",
          "other stuff",
          "more things",
        ],
      },
    },
    {
      icon: <Star className="w-12 h-12" />,
      title: "VIP Optimization",
      description: "Automatically find the best time based on VIP availability",
      details: {
        title: "Smart VIP Prioritization",
        description:
          "Never miss your most important guests with intelligent scheduling recommendations.",
        points: [
          "Automatic VIP identification? Maybe?",
          "VIP priority, with overall tiebreaking",
          "things?",
          "other stuff?",
        ],
      },
    },
    {
      icon: <BarChart3 className="w-12 h-12" />,
      title: "Smart Analytics",
      description: "Get insights into response rates and guest preferences",
      details: {
        title: "Data-Driven Insights",
        description:
          "Make informed decisions with comprehensive analytics and reporting.",
        points: [
          "response count on main page",
          "something",
          "something else",
          "stuff",
        ],
      },
    },
  ];

  // Card data for FeatureCards component
  const featureCards = features.map(({ icon, title, description }) => ({
    icon,
    title,
    description,
  }));

  return (
    <>
      <div className="min-h-screen">
        {/* Remove flex-col and use regular layout */}
        <div className="px-6 py-16">
          {/* Hero Section - Center it */}
          <div className="flex justify-center mb-20">
            <HeroSection
              title="Welcome to PenDing"
              subtitle="We might not be your best friend, but we will make sure they are there."
              ctaText="Get Started"
              ctaHref="/dashboard"
            />
          </div>

          {/* Feature Cards - Center with proper spacing */}
          <div className="flex justify-center mb-24">
            <FeatureCards features={featureCards} />
          </div>

          {/* Feature Details Sections - Remove header wrapper */}
          <div className="max-w-6xl mx-auto space-y-24">
            {features.map((feature, index) => (
              <FeatureDetail key={index} feature={feature} index={index} />
            ))}
          </div>

          {/* Final CTA - Center it */}
          <div className="flex justify-center mt-24">
            <FinalCTA
              title="Ready to Simplify Your Event Planning?"
              subtitle="Join the literally 4 other people using PenDing
                                        to create perfect events every time. Probably."
              ctaText="Start Planning Now"
              ctaHref="/dashboard"
            />
          </div>
        </div>
      </div>
    </>
  );
}
