import React, { useEffect, useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface AnimatedHeroProps {
  title: string;
  subtitle: string;
  backgroundImages: string[];
  ctaText: string;
  ctaLink: string;
}

const AnimatedHero: React.FC<AnimatedHeroProps> = ({
  title,
  subtitle,
  backgroundImages,
  ctaText,
  ctaLink
}) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    
    const interval = setInterval(() => {
      setIsVisible(false);
      setTimeout(() => {
        setCurrentImageIndex((prevIndex) => 
          prevIndex === backgroundImages.length - 1 ? 0 : prevIndex + 1
        );
        setIsVisible(true);
      }, 500); // Wait for fade out before changing image
    }, 5000); // Change image every 5 seconds
    
    return () => clearInterval(interval);
  }, [backgroundImages.length]);

  const scrollToContent = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: 'smooth'
    });
  };

  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Background image with fade transition */}
      <div 
        className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
        style={{ backgroundImage: `url(${backgroundImages[currentImageIndex]})` }}
      />
      
      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70" />
      
      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center text-white px-4 md:px-8">
        <h1 
          className={`text-4xl md:text-6xl font-bold mb-4 text-center transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
        >
          {title}
        </h1>
        <p 
          className={`text-xl md:text-2xl max-w-2xl text-center mb-8 transition-all delay-300 duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
        >
          {subtitle}
        </p>
        <Button 
          size="lg" 
          className={`bg-forest hover:bg-forest-dark text-white transition-all delay-500 duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
          onClick={() => window.location.href = ctaLink}
        >
          {ctaText} <ArrowRight className="ml-2 h-5 w-5" />
        </Button>
        
        {/* Scroll indicator */}
        <div 
          className="absolute bottom-8 animate-bounce cursor-pointer"
          onClick={scrollToContent}
        >
          <ChevronDown className="h-8 w-8" />
        </div>
      </div>
      
      {/* Image indicators */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {backgroundImages.map((_, index) => (
          <button
            key={index}
            className={`h-2 w-2 rounded-full transition-all ${currentImageIndex === index ? 'bg-white w-6' : 'bg-white/50'}`}
            onClick={() => {
              setIsVisible(false);
              setTimeout(() => {
                setCurrentImageIndex(index);
                setIsVisible(true);
              }, 500);
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default AnimatedHero;
