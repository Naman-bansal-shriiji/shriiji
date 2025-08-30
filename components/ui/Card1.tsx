"use client"
import React from "react";
import { StaticImageData } from "next/image";
import Image from "next/image";

type CardProps = {
  icon?: React.ReactNode;
  title: string;
  description: string;
  hoverImage: string | StaticImageData;
};

const Card: React.FC<CardProps> = ({ title, description, hoverImage }) => {
  return (
    <div className="relative group w-[300px] sm:w-[380px] md:w-[281px] h-[400px] overflow-hidden rounded-2xl transition-all duration-300 ease-out hover:scale-105 hover:shadow-2xl">
      {/* Background Image Container with fixed aspect ratio */}
      <div className="relative w-full h-full">
        <Image
          src={hoverImage}
          alt={title}
          fill
          sizes="(max-width: 640px) 300px, (max-width: 768px) 380px, 270px"
          className="object-cover transition-all duration-500 group-hover:scale-110"
          quality={85}
        />
        
        {/* Gradient overlay that becomes more prominent on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent group-hover:from-black/95 group-hover:via-black/60 transition-all duration-300" />
        
        {/* Greyish filter overlay on hover */}
        <div className="absolute inset-0 bg-gray-900/0 group-hover:bg-gray-900/30 transition-all duration-300" />
      </div>

      {/* Content overlay positioned at bottom */}
      <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
        <div className="space-y-3 transform transition-transform duration-300 group-hover:translate-y-[-4px]">
          <h3 className="text-xl font-bold leading-tight md:text-2xl ">
            {title}
          </h3>
          <p className="text-sm text-gray-200 leading-relaxed md:text-base opacity-90 line-clamp-4">
            {description}
          </p>
        </div>
      </div>

      {/* Subtle border glow on hover */}
      <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-white/20 transition-colors duration-300" />
      
      {/* Additional CSS for line clamping */}
      <style jsx>{`
        .line-clamp-4 {
          display: -webkit-box;
          -webkit-line-clamp: 4;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};

export default Card;
