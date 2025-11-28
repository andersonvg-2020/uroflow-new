import React, { useState, useEffect } from 'react';
import Button from './ui/Button';

const StickyFooter: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 600) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] z-50 p-4 transition-transform duration-300">
      <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="hidden sm:block">
          <p className="font-bold text-gray-900">NerveFlow Stock Warning</p>
          <p className="text-sm text-red-600">Limited bottles available today.</p>
        </div>
        <div className="w-full sm:w-auto">
          <Button text="Check Availability" fullWidth className="py-3 text-base sm:text-lg" />
        </div>
      </div>
    </div>
  );
};

export default StickyFooter;