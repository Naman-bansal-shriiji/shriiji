"use client";
import React, { useState } from "react";
import Image from "next/image";

// Single optimized component with all features
const FeatureSection: React.FC = () => {
  // Track loading states for each image
  const [loadedImages, setLoadedImages] = useState<Set<number>>(new Set());

  // Optimized data with shorter, impactful descriptions
  const features = [
    {
      image: "/images/shirt.png", // Keep original paths for compatibility
      heading: "Signature Floral Scent",
      category: "Deep, revitalizing freshness that stays with you all day, uplifting your confidence and comfort."
    },
    {
      image: "/images/saving.png",
      heading: "Smartly Priced Excellence", 
      category: "Premium-quality surfactants and biodegradable ingredients at an unbeatable price point."
    },
    {
      image: "/images/mother_baby.png",
      heading: "EcoSuds™ Low Residue",
      category: "Gentle and safe for kids, babies, and sensitive skin with complete rinsing technology."
    },
    {
      image: "/images/wahing_machine.png", // Keep original typo for compatibility
      heading: "QuickFoam™ Technology",
      category: "Fast foaming, faster rinsing — reduces water use by up to 30% while saving time and effort."
    },
    {
      image: "/images/febric.png", // Keep original typo for compatibility
      heading: "Triple-Action Deep Clean",
      category: "Breaks down stains at the root with micro-penetration technology for superior cleaning."
    },
    {
      image: "/images/dry.png",
      heading: "ColorLock+ Protection",
      category: "Advanced polymers protect fibers from fading, keeping whites brighter and colors vibrant."
    }
  ];

  const handleImageLoad = (index: number) => {
    setLoadedImages(prev => new Set(prev).add(index));
  };

  return (
    <div className="w-full px-4 py-8">
      {/* Inline styles for performance optimizations */}
      <style jsx>{`
        .feature-card {
          will-change: transform;
          backface-visibility: hidden;
          transform: translateZ(0);
        }
        
        .text-clamp {
          display: -webkit-box;
          -webkit-line-clamp: 4;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        
        .loading-shimmer {
          background: linear-gradient(90deg, #374151 25%, #4b5563 50%, #374151 75%);
          background-size: 200% 100%;
          animation: shimmer 1.5s infinite;
        }
        
        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      {/* Header */}
      <div className="text-center mb-12 max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
          Features
        </h2>
        <p className="text-gray-600 text-lg">
          Discover the innovative features that make our laundry detergent exceptional
        </p>
      </div>

      {/* Optimized grid */}
      <div className="grid w-full max-w-7xl mx-auto grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 auto-rows-fr">
        {features.map((feature, index) => (
          <div
            key={index}
            className="feature-card group relative overflow-hidden rounded-2xl bg-gray-900 transition-all duration-300 ease-out hover:scale-105 hover:shadow-2xl"
          >
            {/* Image container with fixed aspect ratio */}
            <div className="relative aspect-[4/5] w-full">
              {/* Next.js optimized image */}
              <Image
                src={feature.image}
                alt={feature.heading}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className={`object-cover transition-all duration-500 group-hover:scale-110 ${
                  loadedImages.has(index) ? 'opacity-100' : 'opacity-0'
                }`}
                onLoad={() => handleImageLoad(index)}
                priority={index < 3} // Load first 3 images immediately
                quality={85}
              />
              
              {/* Loading placeholder with shimmer */}
              {!loadedImages.has(index) && (
                <div className="absolute inset-0 loading-shimmer rounded-2xl" />
              )}
              
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
            </div>

            {/* Content overlay */}
            <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
              <div className="space-y-3 transform transition-transform duration-300 group-hover:translate-y-[-4px]">
                <h3 className="text-xl font-bold leading-tight md:text-2xl">
                  {feature.heading}
                </h3>
                <p className="text-sm text-gray-200 leading-relaxed text-clamp md:text-base opacity-90">
                  {feature.category}
                </p>
              </div>
            </div>

            {/* Subtle border glow on hover */}
            <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-white/20 transition-colors duration-300" />
          </div>
        ))}
      </div>
    </div>
  );
};



export default FeatureSection;