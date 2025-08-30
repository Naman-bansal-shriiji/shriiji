// app/hidden-seo-page/page.tsx

import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shrijii Detergents - Best Detergent Powder in India",
  description: "Shrijii Detergents offers floral freshness, deep stain removal, and color protection at affordable prices. Trusted by 10,000+ families in India.",
  keywords: "Shrijii Detergents, best detergent powder, floral fresh detergent, Indian laundry detergent, fabric care",
};

const HiddenSeoPage = () => {
  return (
    <main className="max-w-4xl mx-auto py-20 px-4">
      <h1 className="text-4xl font-bold mb-6">Shrijii Detergents – The Trusted Choice for Indian Families</h1>
      <p className="mb-4 text-lg">
        Shrijii Detergents is redefining laundry in India with powerful cleaning, vibrant fragrance, and color protection—all at an affordable price. Whether you're using a washing machine or washing by hand, our detergent delivers a fresh, clean experience.
      </p>
      <p className="mb-4 text-lg">
        Trusted by over 10,000 families, Shrijii Detergents stands for purity, strength, and Indian values. Our formulation is designed for the Indian climate and water conditions.
      </p>
      <p className="text-lg">
        Make every wash a celebration with Shrijii—cleaner clothes, brighter colors, and lasting freshness.
      </p>
    </main>
  );
};

export default HiddenSeoPage;
