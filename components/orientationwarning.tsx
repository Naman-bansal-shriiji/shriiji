'use client';

import React, { useState, useEffect, ReactNode } from 'react';

interface OrientationWarningProps {
  children: ReactNode;
}

const OrientationWarning = ({ children }: OrientationWarningProps) => {
  const [isLandscape, setIsLandscape] = useState(false);
  const [isPhone, setIsPhone] = useState(false);

  useEffect(() => {
    // This function checks if the device is a phone based on screen width
    // This is a more targeted approach to exclude tablets
    const checkIfPhone = () => {
      // Common max width for phone devices in portrait mode
      const phoneMaxWidth = 576; 
      setIsPhone(window.innerWidth <= phoneMaxWidth || window.innerHeight <= phoneMaxWidth);
    };

    const handleOrientationChange = () => {
      // Check for landscape orientation only if it's a phone
      if (isPhone && typeof window !== 'undefined') {
        setIsLandscape(window.innerWidth > window.innerHeight);
      } else {
        setIsLandscape(false); // Do not show on non-phone devices
      }
    };
    
    // Initial checks on component mount
    checkIfPhone();
    handleOrientationChange();

    // Event listeners to handle changes
    const handleResize = () => {
      checkIfPhone();
      handleOrientationChange();
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleOrientationChange);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleOrientationChange);
    };
  }, [isPhone]); // Re-run effect when `isPhone` state changes

  return (
    <>
      {/* Show the warning overlay only if it's a phone in landscape mode */}
      {isLandscape && isPhone ? (
        <div className="flex flex-col items-center justify-center h-screen w-screen bg-black text-white p-4 fixed top-0 left-0 z-[9999]">
          <div className="w-[100px] h-[50px] border-[3px] border-white rounded-[10px] animate-rotate"></div>
          <div className="mt-10 text-xl text-center">
            <p>Please rotate your device to portrait mode</p>
          </div>
        </div>
      ) : (
        // Otherwise, show the main content
        <>{children}</>
      )}
    </>
  );
};

export default OrientationWarning;
