
import React, { useEffect, useState } from 'react';
import MainNav from '@/components/MainNav';
import Hero from '@/components/Hero';
import FeatureCards from '@/components/FeatureCards';
import TripGallery from '@/components/TripGallery';
import MissionBanner from '@/components/MissionBanner';
import Footer from '@/components/Footer';
import { ArrowUp, Calendar, MapPin, Users } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Index = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.1], [0, 1]);
  
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 500) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };
  
  // Featured stats for homepage
  const stats = [
    { icon: <MapPin className="h-6 w-6 text-forest" />, value: "25+", label: "Local Trails" },
    { icon: <Calendar className="h-6 w-6 text-forest" />, value: "10+", label: "Annual Trips" },
    { icon: <Users className="h-6 w-6 text-forest" />, value: "10+", label: "Active Members" },
  ];
  
  return (
    <div className="min-h-screen flex flex-col overflow-hidden">
      {/* Progress indicator at top of page */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-forest z-50"
        style={{ scaleX: scrollYProgress, transformOrigin: 'left' }}
      />
      
      <MainNav />
      <Hero />
      
      {/* Stats section between hero and features */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {stats.map((stat, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-6 bg-gray-50 rounded-lg shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-forest/10 rounded-full">
                    {stat.icon}
                  </div>
                </div>
                <div className="text-4xl font-bold text-gray-800 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      <FeatureCards />
      <TripGallery />
      <MissionBanner />
      
      {/* Newsletter subscription section */}
      <section className="py-16 bg-gray-50">
        <div className="section-container">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Stay Updated on Adventures</h2>
            <p className="text-lg text-gray-600 mb-8">
              Join our newsletter to receive updates on upcoming trips, outdoor skills workshops, and conservation events.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="px-6 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-forest focus:border-transparent w-full sm:max-w-md"
              />
              <button className="px-6 py-3 bg-forest text-white rounded-lg hover:bg-forest-dark transition-colors font-medium">
                Subscribe
              </button>
            </div>
            
            <p className="text-sm text-gray-500 mt-4">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </motion.div>
        </div>
      </section>
      
      <Footer />
      
      {/* Scroll to top button */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: showScrollTop ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 p-3 bg-forest text-white rounded-full shadow-lg hover:bg-forest-dark transition-colors z-50"
        aria-label="Scroll to top"
        style={{ display: showScrollTop ? 'block' : 'none' }}
      >
        <ArrowUp className="h-6 w-6" />
      </motion.button>
    </div>
  );
};

export default Index;
