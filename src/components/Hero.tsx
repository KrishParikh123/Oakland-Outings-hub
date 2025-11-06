
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { TreePine, Mountain, Compass, ChevronDown, Map, Users, CalendarDays } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Hero: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);
  
  // Handle scroll position for parallax effect
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const heroBackground = {
    image: "https://wallpapercat.com/w/full/f/2/e/739274-2048x1213-desktop-hd-hiking-background-image.jpg",
    position: "center",
    title: "Oakland's Wilderness",
  };
  
  const highlights = [
    { icon: <Map className="h-5 w-5" />, text: "25+ Local Trails" },
    { icon: <Users className="h-5 w-5" />, text: "150+ Members" },
    { icon: <CalendarDays className="h-5 w-5" />, text: "Monthly Trips" },
  ];
  
  return (
    <div className="relative h-screen overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ 
            backgroundImage: `url('${heroBackground.image}')`,
            backgroundPosition: heroBackground.position,
            transform: `translateY(${scrollY * 0.2}px)`, // Parallax effect
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/20 z-10"></div>
      </div>
      
      {/* Hero Content */}
      <div className="section-container relative z-20 h-full flex flex-col justify-center items-center text-white">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-5xl px-4"
        >
          {/* Animated Mountain Logo */}
          <motion.div 
            className="mb-8 relative inline-block"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="flex items-center justify-center space-x-3 mb-2 bg-forest/40 p-4 rounded-full backdrop-blur-md">
              <TreePine className="h-10 w-10" />
              <Mountain className="h-12 w-12" />
              <Compass className="h-10 w-10" />
            </div>
            
            {/* Decorative Animated Rings */}
            <div className="absolute inset-0 -m-3 rounded-full border border-white/20 animate-pulse"></div>
            <div className="absolute inset-0 -m-6 rounded-full border border-white/10 animate-pulse animation-delay-500"></div>
          </motion.div>
          
          {/* Title Animation */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h2 className="text-2xl font-semibold uppercase tracking-wide text-forest-light mb-3">
              {heroBackground.title}
            </h2>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 font-display">
              <span className="block">Head-Royce</span>
              <span className="block mt-2 bg-clip-text text-transparent bg-gradient-to-r from-forest to-forest-light">Outdoor Adventure Club</span>
            </h1>
            
            <p className="text-2xl md:text-3xl mb-8 italic opacity-80">
              Explore. Learn. Protect.
            </p>
            
            {/* Stats Highlight */}
            <div className="flex flex-wrap justify-center gap-6 mb-10">
              {highlights.map((item, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 + idx * 0.1 }}
                  className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full"
                >
                  {item.icon}
                  <span>{item.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
          
          {/* Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="flex flex-col sm:flex-row justify-center gap-4 mt-4"
          >
            <Button size="lg" className="bg-forest hover:bg-forest-dark text-white px-8 py-6 text-lg group relative overflow-hidden">
              <span className="relative z-10">Join Now</span>
              <span className="absolute inset-0 bg-gradient-to-r from-forest-dark to-forest transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></span>
            </Button>
            <Link to="/adventures/upcoming" className="inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border h-11 rounded-md bg-transparent border-white text-white hover:bg-white hover:text-forest px-8 py-6 text-lg">
              Upcoming Trips
            </Link>
          </motion.div>
        </motion.div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 left-0 right-0 flex justify-center z-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.5 }}
      >
        <a 
          href="#features" 
          className="text-white flex flex-col items-center group"
        >
          <span className="text-sm uppercase tracking-wider mb-2 opacity-70 group-hover:opacity-100 transition-opacity">
            Scroll Down
          </span>
          <ChevronDown className="h-8 w-8 animate-bounce" />
        </a>
      </motion.div>
      
      {/* Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
        {/* Animated Mountain Silhouette */}
        <svg className="absolute bottom-0 w-full h-32 text-black fill-current opacity-5" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V120H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z"></path>
        </svg>
      </div>
    </div>
  );
};

export default Hero;
