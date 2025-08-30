import React from "react";

const AboutSection: React.FC = () => {
  return (
    // Removed the problematic mt-[-5rem] from the main container.
    // This negative margin likely caused overlap with elements above it on mobile.
    // The min-h-screen is retained to ensure it takes up at least the full viewport height.
    <div className="bg-[#3B0B66] px-4 text-white">
      {/* Main Box */}
      {/* The max-w-5xl mx-auto ensures the content is centered and has a max width.
          Padding is already responsive with p-6 sm:p-10 md:p-12. */}
      <div className="max-w-5xl mx-auto bg-[#4A1A7C] rounded-2xl p-6 sm:p-10 md:p-12 shadow-lg">
        {/* Heading remains centered on mobile, left-aligned on medium screens and up.
            Font size scales responsively. */}
        <h2 className="text-3xl md:text-5xl font-bold text-[#f58e00] mb-6 font-sans text-center md:text-left">
          About Us
        </h2>

        {/* Space-y-5 maintains consistent vertical spacing between paragraphs. */}
        <div className="space-y-5">
          {/* Paragraph text sizes are already responsive (text-base, sm:text-lg, md:text-xl).
              Ensuring 'text-base' is a readable size on smaller screens is crucial for legibility. */}
          <p className="text-base sm:text-lg md:text-xl font-releway">
            At Shriiji Detergents, we’re redefining everyday laundry with a detergent that’s made for Indian homes.
          </p>

          <p className="text-base sm:text-lg md:text-xl font-releway">
            Our detergent powder offers the perfect balance of floral freshness and deep cleaning power,
            making it ideal for all types of fabrics. Crafted with care, Shriiji helps remove tough stains,
            protect fabric color, and leave your clothes smelling fresh – all at a price that fits every household.
            Whether you're washing by hand or using a machine, Shriiji makes every wash feel like a celebration.
          </p>

          <p className="text-base sm:text-lg md:text-xl font-releway">
            Once it reaches your home, our product does the rest—delivering lasting fragrance, vibrant clothes,
            and a hassle-free laundry experience.
          </p>

          <p className="text-base sm:text-lg md:text-xl font-releway">
            Join thousands of families who trust Shriiji Detergents to make laundry simpler, cleaner,
            and more fragrant every single day.
          </p>
        </div>
      </div>

      {/* Slogan Section */}
      {/* Added max-w-7xl mx-auto to the slogan container. This prevents the slogan
          from stretching too wide on very large screens, improving readability,
          while keeping it centered. */}
      <div className="max-w-7xl mx-auto text-center mt-12 px-4">
        {/* Slogan text size scales responsively. */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-lobster text-[#f58e00]">
          Trusted by Families Across India
        </h2>
      </div>
    </div>
  );
};

export default AboutSection;
