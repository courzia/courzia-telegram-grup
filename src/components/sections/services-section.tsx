import React from "react";
import {
  Play,
  BookOpen,
  Tag,
  Target,
  TrendingUp,
  Gift,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";
import { ComicText } from "../ui/comic-text";
import { RainbowButton } from "../ui/rainbow-button";
import Link from "next/link";
import { LINK } from "@/constants";

export default function ServicesSection() {
  const services = [
    {
      id: 1,
      title: "Video Lectures",
      description: "Premium educational content delivered by industry experts",
      icon: Play,
      link: "/video-lectures",
    },
    {
      id: 2,
      title: "Digital Books",
      description: "Comprehensive guides and resources",
      icon: BookOpen,
      link: "/digital-books",
    },
    {
      id: 3,
      title: "Special Offers",
      description: "Exclusive deals and packages",
      icon: Tag,
      link: "/special-offers",
    },
    {
      id: 4,
      title: "Strategies",
      description: "Proven methodologies for success",
      icon: Target,
      link: "/strategies",
    },
    {
      id: 5,
      title: "Market Insights",
      description: "Data-driven analysis and trends",
      icon: TrendingUp,
      link: "/market-insights",
    },
    {
      id: 6,
      title: "Prizes & Gifts",
      description: "Rewards and incentives for our community",
      icon: Gift,
      link: "/prizes-gifts",
    },
  ];

  const handleCardClick = (link: string) => {
    // In a real app, you'd use router.push(link) or window.location.href = link
    console.log(`Navigating to: ${link}`);
    // window.location.href = link; // Uncomment for actual navigation
  };

  return (
    <section className="py-20 px-4 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 mb-6">
            <Sparkles className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Our Services
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-4">
            Everything You Need
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Discover our comprehensive suite of services designed to accelerate
            your growth
          </p>
        </div>

        {/* Enhanced Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const IconComponent = service.icon;
            return (
              <div
                key={service.id}
                onClick={() => handleCardClick(service.link)}
                className="group relative rounded-2xl bg-gray-50 dark:bg-gray-800/30 border border-gray-200 dark:border-gray-700 p-6 md:p-8 flex flex-col justify-between min-h-[220px] cursor-pointer transition-all duration-300 hover:bg-gray-100 dark:hover:bg-gray-800/50 hover:border-gray-300 dark:hover:border-gray-600 hover:shadow-lg"
              >
                {/* Hover Arrow */}
                <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
                  <ArrowUpRight className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                </div>

                {/* Icon */}
                <div className="mb-4">
                  <div className="w-12 h-12 rounded-xl bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                    <IconComponent className="w-6 h-6 text-gray-800 dark:text-gray-200" />
                  </div>
                </div>

                {/* Text Content */}
                <div>
                  <h3 className="text-xl md:text-2xl font-semibold text-gray-900 dark:text-white mb-3 group-hover:text-gray-800 dark:group-hover:text-gray-100 transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-col items-center justify-center gap-4">
          <ComicText className="text-xl sm:text-2xl lg:text-3xl">It's Free</ComicText>
          <Link href={LINK} target="_blank">
            <RainbowButton className="px-6 py-4 sm:px-8 sm:py-4 text-base sm:text-lg font-bold">
              JOIN NOW
            </RainbowButton>
          </Link>
        </div>
      </div>
    </section>
  );
}
