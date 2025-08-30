"use client"

import Image from "next/image"
// TODO: Add your product images here
import product10rs from "../../public/images/product_1.svg"
import product1kg from "../../public/images/product_2.svg" 
import product3kg from "../../public/images/product_3.svg"

export default function ProductsSection() {
  return (
    <section className="bg-[#a68bd5]  ">
      {/* Header Section */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-5xl font-lobster text-[#451e54] mb-3">
          Our Products
        </h2>
        <div className="h-1 w-[150px] bg-[#451e54] mx-auto rounded-full" />
        <p className="text-[#451e54] font-semi-bold mt-4 text-base max-w-2xl mx-auto opacity-90">
          Quality products designed for your everyday needs
        </p>
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Glass Cards Container */}
          <div className="relative lg:col-span-2">
            {/* Glass Cards Background Container */}
            <div className="bg-white bg-opacity-10 backdrop-blur-md rounded-2xl px-8 py-6 border border-white border-opacity-20"
                 style={{
                   boxShadow: '0 6px 81.7px 20px rgba(255, 255, 255, 0.69)'
                 }}>
              <div className="text-center mb-4">
                <h3 className="text-xl font-bold text-[#451e54] mb-1">
                  Available Sizes
                </h3>
                <p className="text-[#451e54] opacity-80 text-sm">
                  Perfect for every household need
                </p>
              </div>
              
              {/* Glass Cards */}
              <div className="flex justify-center items-center min-h-[250px]">
                <div className="glass-container">
                  {/* 10 Rs Card */}
                  <div className="glass-card" style={{"--r": "-15deg"} as React.CSSProperties} data-text="₹10 Pack">
                    <div className="glass-card-content">
                      {/* TODO: Replace with actual image */}
                      <Image
                        src={product10rs}
                        alt="10 Rs Pack"
                        width={120}
                        height={100}
                        className="w-30 h-24 object-contain"
                      />
                      {/* <div className="w-20 h-20 bg-[#451e54] bg-opacity-30 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                        10₹
                      </div> */}
                    </div>
                  </div>

                  {/* 1 Kg Card */}
                  <div className="glass-card" style={{"--r": "5deg"} as React.CSSProperties} data-text="1 Kg Pack">
                    <div className="glass-card-content">
                      {/* TODO: Replace with actual image */}
                      <Image
                        src={product1kg}
                        alt="1 Kg Pack"
                        width={120}
                        height={120}
                        className="w-40 h-40 object-contain"
                      />
                      {/* <div className="w-20 h-20 bg-[#451e54] bg-opacity-30 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                        1KG
                      </div> */}
                    </div>
                  </div>

                  {/* 3 Kg Card */}
                  <div className="glass-card" style={{"--r": "25deg"} as React.CSSProperties} data-text="3 Kg Pack">
                    <div className="glass-card-content">
                      {/* TODO: Replace with actual image */}
                      <Image
                        src={product3kg}
                        alt="3 Kg Pack"
                        width={120}
                        height={220}
                        className="w-40 h-120 object-contain"
                      />
                      {/* <div className="w-20 h-20 bg-[#451e54] bg-opacity-30 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                        3KG
                      </div> */}
                    </div>
                  </div>
                </div>
              </div>

              {/* Product Info */}
              <div className="mt-4 text-center">
                <div className="bg-white bg-opacity-20 rounded-xl p-3 mb-3">
                  <p className="text-[#451e54] font-semibold text-sm">
                    Perfect for Solo or Family Use
                  </p>
                </div>
                
              </div>
            </div>
          </div>

          {/* Coming Soon Card - Smaller */}
          <div className="group relative lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden transform transition-all duration-500 hover:scale-105 hover:shadow-xl h-full">
              {/* Image Section - Smaller */}
              <div className="relative bg-gradient-to-br from-[#f8f6ff] to-[#ede7ff] p-4 flex items-center justify-center min-h-[180px]">
                <div className="relative z-10">
                  <Image
                    src="/images/research.png"
                    alt="New Products Coming Soon"
                    width={200}
                    height={220}
                    className="w-full h-[15rem] max-w-[250px] mx-auto transform transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                {/* Smaller decorative elements */}
                <div className="absolute top-2 right-2 w-8 h-8 bg-[#a68bd5] rounded-full opacity-20 animate-pulse"></div>
                <div className="absolute bottom-2 left-2 w-6 h-6 bg-[#451e54] rounded-full opacity-15 animate-bounce"></div>
              </div>
              
              {/* Content Section - Compact */}
              <div className=" text-center">
                {/* <div className="inline-flex items-center mb-2 px-2 py-1 bg-[#a68bd5] bg-opacity-20 rounded-full">
                  <span className="w-1.5 h-1.5 bg-[#a68bd5] rounded-full mr-1.5 animate-pulse"></span>
                  <span className="text-[#451e54] font-semibold  text-xs">Coming Soon</span>
                </div> */}
                
                <h3 className="text-lg font-bold text-[#451e54] mt-10">
                  Stay tuned!
                </h3>
                
                <p className="text-[#451e54] text-xs leading-relaxed mb-3 opacity-90">
                  New products coming to enhance your laundry experience.
                </p>
                
                <button className="bg-transparent border border-[#451e54] text-[#451e54] py-1.5 px-4 rounded-lg font-semibold transform transition-all duration-300 hover:bg-[#451e54] hover:text-white hover:shadow-lg active:scale-95 text-xs"onClick={() => window.location.href = "#contact"}>
                  Notify Me
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom CTA Section */}
      <div className="text-center mt-12">
        <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-6 max-w-2xl mx-auto">
          <h4 className="text-lg font-semibold text-[#451e54] mb-2">
            Need bulk orders or have questions?
          </h4>
          <p className="text-[#451e54] opacity-90 mb-4 text-sm">
            Contact us for wholesale pricing and custom solutions
          </p>
          <button className="bg-[#451e54] text-white py-2 px-6 rounded-lg font-semibold transform transition-all duration-300 hover:bg-[#5a2766] hover:shadow-lg active:scale-95 text-sm" onClick={() => window.location.href = "#contact"}>
            Contact Us
          </button>
        </div>
      </div>

      <style jsx>{`
        .glass-container {
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
        }
        
        .glass-card {
          position: relative;
          width: 240px;
          height: 270px;
          background: linear-gradient(rgba(255, 255, 255, 0.1), transparent);
          border: 1px solid rgba(255, 255, 255, 0.2);
          box-shadow: 0 15px 25px rgba(0, 0, 0, 0.1);
          display: flex;
          justify-content: center;
          align-items: center;
          transition: 0.5s;
          border-radius: 15px;
          margin: 0 -35px;
          backdrop-filter: blur(10px);
          transform: rotate(var(--r));
        }
        
        .glass-container:hover .glass-card {
          transform: rotate(0deg);
          margin: 0 10px;
        }
        
        .glass-card::before {
          content: attr(data-text);
          position: absolute;
          bottom: 0;
          width: 100%;
          height: 50px;
          background: rgba(69, 30, 84, 0.3);
          display: flex;
          justify-content: center;
          align-items: center;
          color: white;
          font-weight: 600;
          font-size: 1rem;
          border-radius: 0 0 15px 15px;
        }
        
        .glass-card-content {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100%;
          padding-bottom: 40px;
        }
        
        @media (max-width: 768px) {
          .glass-card {
            width: 120px;
            height: 140px;
            margin: 0 -25px;
          }
          
          .glass-container:hover .glass-card {
            margin: 0 5px;
          }
        }
      `}</style>
    </section>
  )
}