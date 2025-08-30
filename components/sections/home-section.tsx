"use client";
import Image from "next/image";
import { useState, useEffect, useMemo } from "react";
import { usePathname } from "next/navigation";
import powder from "../../public/images/powder.png";

// CHANGE THIS NUMBER TO RESIZE ALL IMAGES
// 0.5 = 50% size, 0.8 = 80% size, 1.2 = 120% size
const IMAGE_SIZE_MULTIPLIER = 0.8;

// Move ImageComponent outside and memoize the styles instead
const ImageComponent = ({ styles }: { styles: any }) => (
  <div className={`${styles.imageWrapperClass}`} style={styles.wrapperStyle || {}}>
    <div className={styles.imageContainerClass} style={styles.containerStyle || {}}>
      <Image
        src={powder}
        alt="Shriiji Detergent Powder"
        className={`drop-shadow-2xl ${styles.imageClass}`}
        style={styles.imageStyle || {}}
        priority
      />
    </div>
  </div>
);

export default function HomeSection() {
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const [isLandscape, setIsLandscape] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [currentFeatureIndex, setCurrentFeatureIndex] = useState(0);

  const pathname = usePathname();

  const features = [
    "99.99% Stain Removal",
    "Long Lasting Fragrance",
    "Gentle on Fabrics",
    "Eco-Friendly Formula",
    "Works in Cold Water",
    "Removes Tough Odors"
  ];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;

    const interval = setInterval(() => {
      setCurrentFeatureIndex((prevIndex) => 
        prevIndex === features.length - 1 ? 0 : prevIndex + 1
      );
    }, 3000);

    return () => clearInterval(interval);
  }, [isClient, features.length]);

  useEffect(() => {
    if (!isClient) return;
    
    const handleResize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const isLandscapeOrientation = width > height;
      setIsMobile(width < 768);
      setIsTablet(width >= 768 && width < 1200);
      setIsLandscape(isLandscapeOrientation && width < 1200);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    window.addEventListener("orientationchange", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("orientationchange", handleResize);
    };
  }, [isClient]);

  const handleNavLinkClick = (e: React.MouseEvent<HTMLElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace("#", "");
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const getResponsiveStyles = () => {
    if (!isClient) return {};
    
    // Mobile Portrait (width < 768px, !isLandscape)
    if (isMobile && !isLandscape) {
      return {
        containerClass: "flex flex-col items-center justify-start min-h-screen px-4 py-12",
        imageWrapperClass: "flex justify-center mb-6 col-span-full",
        imageClass: "object-contain",
        imageContainerClass: "relative",
        imageStyle: {
          width: `${420 * IMAGE_SIZE_MULTIPLIER}px`,
          height: 'auto',
        },
        titleCardClass: "p-6 mx-2 col-span-full text-center",
        titleSize: "text-2xl",
        descriptionClass: "text-sm leading-relaxed text-center px-4",
        buttonContainerClass: "flex flex-col sm:flex-row gap-4 mt-6",
        buttonPadding: "px-10 py-2.5",
        buttonSize: "text-sm",
        featureCardClass: "w-full max-w-sm mt-8 p-4",
        statsSize: "text-base",
        statsTextSize: "text-xs",
        isStacked: true,
        isDesktop: false
      };

    } else if (isTablet && !isLandscape) {
      return {
        containerClass: "flex flex-col items-center justify-start h-[170vh] px-50 py-24",
        imageWrapperClass: "absolute top-[-60px] right-[230px] z-20",
        imageClass: "w-full h-full object-contain",
        imageContainerClass: "",
        wrapperStyle: {
          width: `${700 * IMAGE_SIZE_MULTIPLIER}px`,
          height: 'auto'
        },
        titleCardClass: "p-10 container mx-auto text-center xl:col-span-8 mt-[400px]",
        titleSize: "text-8xl",
        descriptionClass: "text-2xl text-center px-16 py-6",
        buttonContainerClass: "flex-col sm:flex-row gap-6 mt-8 justify-center",
        buttonPadding: "px-8 py-4",
        buttonSize: "text-lg",
        featureCardClass: "w-full p-4 mt-8",
        statsSize: "text-3xl",
        statsTextSize: "text-lg",
        isStacked: true,
        isDesktop: false
      };
      
    } else if (isTablet && isLandscape) {
      return {
        containerClass: "flex items-start justify-between h-screen px-8 py-20",
        imageWrapperClass: "absolute top-[40px] right-[10px] z-0",
        imageClass: "w-full h-full object-contain",
        imageContainerClass: "right-[10px]",
        wrapperStyle: {
          width: `${300 * IMAGE_SIZE_MULTIPLIER}px`,
          height: 'auto'
        },
        titleCardClass: "p-8 mx-auto",
        titleSize: "text-3xl",
        descriptionClass: "text-base pt-[8rem] py-4",
        buttonContainerClass: "flex-row gap-4 mt-6",
        buttonPadding: "px-5 py-3",
        buttonSize: "text-sm",
        featureCardClass: "w-full max-w-md mt-6 p-4",
        statsSize: "text-xl",
        statsTextSize: "text-sm",
        isStacked: false,
        isDesktop: false
      };

    } else {
      // Desktop
      return {
        containerClass: "flex items-start justify-between h-screen pt-20 pb-20",
        imageWrapperClass: "absolute top-[20px] right-[-20px] z-20",
        imageClass: "w-full h-full object-contain",
        imageContainerClass: "relative h-auto",
        wrapperStyle: {
          width: `${900 * IMAGE_SIZE_MULTIPLIER}px`,
          height: 'auto'
        },
        containerStyle: {
          width: `${900 * IMAGE_SIZE_MULTIPLIER}px`
        },
        titleCardClass: "px-16 py-12",
        titleSize: "text-6xl",
        descriptionClass: "text-lg pt-5",
        buttonContainerClass: "flex-row gap-6 mt-8",
        buttonPadding: "px-10 py-4",
        buttonSize: "text-base",
        featureCardClass: "max-w-md mt-6 p-4 px-0",
        statsSize: "text-2xl",
        statsTextSize: "text-sm",
        isStacked: false,
        isDesktop: true
      };
    }
  };

  const styles = useMemo(() => getResponsiveStyles(), [isClient, isMobile, isTablet, isLandscape]);

  if (!isClient) {
    return (
      <div className="flex h-[65vh] w-full items-center justify-between px-10">
        <div className="container mx-auto mt-28">
          <div className="grid grid-cols-12 text-center lg:text-left">
            <div className={`bg-white/95 rounded-xl shadow-lg text-center backdrop-blur-sm p-4 transition-all duration-100 ease-in-out ${isTablet && !isLandscape ? 'w-full col-span-full' : 'max-w-md mx-auto lg:mx-0'}`}>
              <h1 className="font-arya text-3xl lg:text-5xl font-bold text-dark-purple leading-snug">
                खुशबू की बहार, <br /> हर बार...
              </h1>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative ${styles.containerClass}`}>
      
      {/* Conditionally render image based on layout */}
      {(!styles.isStacked) && <ImageComponent styles={styles} />}

      <div className={`container mx-auto relative z-10`}>
        {/* Mobile Portrait Image is part of the flow */}
        {styles.isStacked && <ImageComponent styles={styles} />}

        <div className="grid grid-cols-12 text-center lg:text-left">
          {/* Title Card */}
          <div className={`col-span-full rounded-2xl border border-white bg-white/95 shadow-lg shadow-black/10 backdrop-blur-sm backdrop-saturate-200 ${styles.titleCardClass}`}>
            <h1 className={`font-arya ${styles.titleSize} font-bold text-dark-purple !leading-tight`}>
              खुशबू की बहार, <br /> हर बार...
            </h1>
          </div>
        </div>

        {/* Content Area */}
        <div className="grid grid-cols-12">
          <div className={`col-span-full text-center lg:text-left ${styles.descriptionClass}`}>
            
            {/* Description */}
            <p className={`font-bold italic text-dark-purple mb-8 px-2`} style={{ fontFamily: "Raleway, sans-serif" }}>
              Experience the perfect blend of floral freshness and powerful cleaning
              <br />  with our premium detergent powder. <br/> &nbsp; &nbsp; – delivering exceptional results while being gentle on your <br /> &nbsp; &nbsp;  &nbsp; &nbsp;clothes and the environment.
            </p>

            {/* Buttons */}
            <div className={`mb-8 flex ${styles.buttonContainerClass}`}>
              <button
                className={`bg-dark-purple hover:bg-white hover:text-dark-purple text-white rounded-xl font-semibold transition-colors duration-200 border-2 border-dark-purple ${styles.buttonPadding} ${styles.buttonSize}`}
                onClick={(e) => handleNavLinkClick(e, "#products")}
              >
                View Products
              </button>
              <button
                className={`border-2 border-dark-purple text-dark-purple hover:bg-dark-purple hover:text-white rounded-xl font-semibold transition-colors duration-200 bg-white/80 ${styles.buttonPadding} ${styles.buttonSize}`}
                onClick={(e) => handleNavLinkClick(e, "#contact")}
              >
                Contact Us
              </button>
            </div>




            {/* Feature Carousel */}
            <div className={`hidden md:block bg-white/95 rounded-xl shadow-lg text-center backdrop-blur-sm p-4 transition-all duration-500 ease-in-out ${styles.featureCardClass} mx-auto lg:mx-0`}>
  <div className={`${styles.statsSize} font-bold text-dark-purple mb-2`}>
    {features[currentFeatureIndex]}
  </div>
  <div className="w-full bg-gray-200 rounded-full h-1.5 mt-2">
    <div 
      className="bg-dark-purple h-1.5 rounded-full" 
      style={{
        width: '100%',
        animation: 'progress 3s linear',
      }}
      key={currentFeatureIndex}
    />
  </div>
</div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes progress {
          0% { width: 0%; }
          100% { width: 100%; }
        }
      `}</style>
    </div>
  );
}