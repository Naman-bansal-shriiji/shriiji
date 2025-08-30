"use client";
import React from "react";

// Define the shape of the card data
interface CardData {
  image: string;
  category: string;
  heading: string;
}

// Define the Card component props
interface CardProps {
  card: CardData;
}

// Reusable Card component
const Card: React.FC<CardProps> = ({ card }) => {
  return (
    <div className="relative overflow-hidden bg-black rounded-2xl transition-all duration-500 ease-out hover:scale-105 hover:shadow-2xl">
      {/* Background image container */}
      <div
        className="absolute inset-0 z-10 rounded-2xl bg-cover bg-center transition-transform duration-500 ease-out group-hover:scale-110"
        style={{ backgroundImage: `url(${card.image})` }}
      ></div>

      {/* Details container with gradient overlay */}
      <div className="relative z-20 flex min-h-[350px] flex-col justify-end p-6 text-white">
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
        <div className="relative">
          <p className="text-3xl mb-[8rem] font-bold text-MadimiOne">
            {card.heading}
          </p>
          <p className="mt-1 text-[1rem] font-semibold text-gray-200 text-MadimiOne">
            {card.category}
          </p>
        </div>
      </div>
    </div>
  );
};

// Main App component
const FeatureSection: React.FC = () => {
  // Sample data for the cards
  const cardsData: CardData[] = [
    {
      image: "/images/shirt.png",
      category:
        "Your clothes deserve more than just cleaning — they deserve a deep, revitalizing freshness that feels like new. Freshness that stays with you, uplifting your confidence and comfort, all day, every day",
      heading: "Infused With Signature Floral Scent",
    },
    {
      image: "/images/saving.png",
      category:
        "Crafted with premium-quality surfactants and biodegradable ingredients — all at a fair price. No compromises, just unbeatable freshness, powerful cleaning, and exceptional value every wash.",
      heading: "Smartly Priced, Exceptionally Formulated",
    },
    {
      image: "/images/mother_baby.png",
      category:
        "Clean clothes, clean conscience. Rinses completely, leaving no harmful residue — gentle and safe for kids, babies, families, and sensitive skin, giving peace of mind with every wash.",
      heading: "EcoSuds™ Low Residue Formula",
    },
    {
      image: "/images/wahing_machine.png",
      category:
        "Fast foaming, faster rinsing — reduces water use by up to 30%, saving every precious drop. Laundry that saves time, effort, money, and the planet.",
      heading: "QuickFoam™ Rinse Technology",
    },
    {
      image: "/images/febric.png",
      category:
        "Breaks down stains at the root with deep micro-penetration — from collars to cuffs. Tough on grime, yet gentle on your favorite outfits.",
      heading: "Advanced Triple-Action Clean",
    },
    {
      image: "/images/dry.png",
      category:
        "Special polymers protect fibers from dullness and fading. Your whites stay brighter, and your colors stay vibrant — wash after wash.",
      heading: "Next-Gen ColorLock+ Protection",
    },
  ];

  return (
    <div className="w-full px-4 overflow-hidden">
      {/* Container for the cards */}
      <div className="grid w-full max-w-[65rem] mx-auto grid-cols-1 gap-20 md:grid-cols-2 lg:grid-cols-3">
        {cardsData.map((card, index) => (
          <Card key={index} card={card} />
        ))}
      </div>
    </div>
  );
};

export default FeatureSection;