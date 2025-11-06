
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, TreePine, Leaf, Users } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';

const MissionBanner: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0.4, 0.6], [0, 1]);
  const y = useTransform(scrollYProgress, [0.4, 0.6], [50, 0]);
  
  // Add parallax effect
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const coreValues = [
    { icon: <TreePine className="h-6 w-6" />, title: "Exploration", description: "Discover new trails, ecosystems, and outdoor skills" },
    { icon: <Leaf className="h-6 w-6" />, title: "Stewardship", description: "Protect and preserve natural environments" },
    { icon: <Users className="h-6 w-6" />, title: "Community", description: "Build connections through shared outdoor experiences" }
  ];
  
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Parallax Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1465311530779-5241f5a29892?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80')",
          transform: `translateY(${scrollY * 0.15}px)`,
        }}
      ></div>
      
      {/* Overlay with gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-forest/80 to-black/90"></div>
      
      {/* Content */}
      <div className="section-container relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left Column - Mission Statement */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="text-white"
            >
              <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-sm font-medium rounded-full mb-6">
                OUR PURPOSE
              </span>
              
              <h2 className="text-4xl md:text-5xl font-bold mb-8">
                <span className="block">Our Mission</span>
                <span className="block text-forest-light mt-2">& Vision</span>
              </h2>
              
              <div 
                className="relative pl-6 mb-8 before:content-[''] before:w-1 before:h-full before:bg-forest-light before:absolute before:left-0 before:top-0 before:rounded-full"
              >
                <p className="text-xl md:text-2xl italic mb-6 leading-relaxed text-white/90">
                  "To foster a lifelong connection with nature through outdoor adventure, 
                  environmental education, and conservation stewardship."
                </p>
                <p className="text-lg text-white/80">
                  Empowering the next generation of leaders to explore responsibly, 
                  learn continuously, and protect our natural world.
                </p>
              </div>
              
              <a href="/about/mission" className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 h-10 bg-transparent border-2 border-white text-white hover:bg-white hover:text-forest px-8 py-6 text-lg group">
                Learn More About Us
                <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </motion.div>
            
            {/* Right Column - Core Values */}
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="space-y-6"
            >
              {coreValues.map((value, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.4 + (index * 0.1) }}
                  className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20 hover:bg-white/20 transition-colors duration-300"
                >
                  <div className="flex items-start">
                    <div className="bg-forest rounded-full p-3 mr-4">
                      {value.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">{value.title}</h3>
                      <p className="text-white/75">{value.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
      
      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent"></div>
      <div className="absolute top-0 left-0 w-full overflow-hidden">
        <svg className="relative w-full h-16 text-white fill-current opacity-5" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
        </svg>
      </div>
    </section>
  );
};

export default MissionBanner;
