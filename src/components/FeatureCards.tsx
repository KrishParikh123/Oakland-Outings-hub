import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Calendar, Leaf, BookOpen, MapPin, Clock, Users, ChevronRight, ArrowRight, Heart, Share2, Bookmark } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion, useAnimation, useInView } from 'framer-motion';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  image: string;
  stats: Array<{ icon: React.ReactNode; text: string }>;
  link: string;
  linkText: string;
  color: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description, image, stats, link, linkText, color }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const controls = useAnimation();
  const inView = useInView(cardRef, { once: false, amount: 0.3 });
  
  useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [controls, inView]);
  
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 25,
        stiffness: 100,
        duration: 0.6
      }
    }
  };

  const iconVariants = {
    hover: { scale: 1.2, rotate: 5 },
    tap: { scale: 0.9 }
  };
  
  return (
    <motion.div
      ref={cardRef}
      variants={cardVariants}
      initial="hidden"
      animate={controls}
      className="h-full"
      whileHover={{ y: -8 }}
    >
      <Card 
        className={`overflow-hidden h-full group ${isHovered ? 'shadow-2xl' : 'shadow-lg'} transition-all duration-300 border-0 rounded-xl`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="relative h-64 overflow-hidden">
          <div 
            className={`absolute inset-0 ${color} opacity-70 z-10 transition-opacity duration-300 ${isHovered ? 'opacity-50' : 'opacity-70'}`}
            style={{ mixBlendMode: 'multiply' }}
          ></div>
          <motion.div 
            className="absolute top-4 left-4 z-20 bg-white/30 backdrop-blur-md p-3 rounded-full"
            whileHover={iconVariants.hover}
            whileTap={iconVariants.tap}
          >
            {icon}
          </motion.div>
          <div className="absolute top-4 right-4 z-20 flex space-x-2">
            <motion.div 
              className={`p-2 rounded-full cursor-pointer backdrop-blur-md ${isLiked ? 'bg-red-500/80 text-white' : 'bg-white/30 text-white'}`}
              onClick={() => setIsLiked(!isLiked)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Heart className="h-4 w-4" fill={isLiked ? "white" : "none"} />
            </motion.div>
            <motion.div 
              className={`p-2 rounded-full cursor-pointer backdrop-blur-md ${isSaved ? 'bg-blue-500/80 text-white' : 'bg-white/30 text-white'}`}
              onClick={() => setIsSaved(!isSaved)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Bookmark className="h-4 w-4" fill={isSaved ? "white" : "none"} />
            </motion.div>
          </div>
          <motion.div 
            className="w-full h-full bg-cover bg-center"
            style={{
              backgroundImage: `url('${image}')`
            }}
            animate={{
              scale: isHovered ? 1.05 : 1
            }}
            transition={{ duration: 0.7 }}
          ></motion.div>
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent h-24"></div>
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <h3 className="text-2xl font-bold">{title}</h3>
          </div>
        </div>
        
        <CardContent className="p-6 flex flex-col h-[calc(100%-16rem)]">
          <p className="mb-6 text-gray-600">
            {description}
          </p>
          
          <div className="grid grid-cols-2 gap-y-3 gap-x-2 mb-6 mt-auto">
            {stats.map((stat, index) => (
              <motion.div 
                key={index} 
                className="flex items-center text-sm text-gray-500"
                whileHover={{ x: 5, color: "#374151" }}
              >
                <span className={`${color.includes('bg-forest') ? 'text-emerald-500' : 
                  color.includes('bg-green') ? 'text-green-500' : 
                  'text-blue-500'} mr-2`}>{stat.icon}</span>
                <span>{stat.text}</span>
              </motion.div>
            ))}
          </div>
          
          <div className="flex justify-between items-center mt-auto">
            <Button 
              className={`${color.includes('bg-forest') ? 'bg-emerald-600 hover:bg-emerald-700' : 
                color.includes('bg-green') ? 'bg-green-600 hover:bg-green-700' : 
                'bg-blue-600 hover:bg-blue-700'} group flex items-center px-6 py-2 rounded-full`}
            >
              <span>{linkText}</span>
              <motion.div
                className="ml-2"
                animate={{ x: isHovered ? 5 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <ArrowRight className="h-4 w-4" />
              </motion.div>
            </Button>
            
            <motion.div 
              className="p-2 rounded-full cursor-pointer bg-gray-100 hover:bg-gray-200"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Share2 className="h-4 w-4 text-gray-500" />
            </motion.div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

const FeatureCards: React.FC = () => {
  // Reference for scroll animations
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: false, amount: 0.2 });
  const containerControls = useAnimation();
  
  useEffect(() => {
    if (isInView) {
      containerControls.start("visible");
    }
  }, [isInView, containerControls]);
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };
  
  const features = [
    {
      icon: <Calendar className="h-6 w-6 text-white" />,
      title: "Upcoming Adventures",
      description: "Join us for our next adventure! From local day hikes to overnight excursions, there's something for every skill level.",
      image: "https://images.unsplash.com/photo-1533240332313-0db49b459ad6?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      stats: [
        { icon: <MapPin className="h-4 w-4" />, text: "10+ locations" },
        { icon: <Clock className="h-4 w-4" />, text: "Weekly trips" },
        { icon: <Users className="h-4 w-4" />, text: "All skill levels" },
        { icon: <Calendar className="h-4 w-4" />, text: "Year-round" }
      ],
      link: "/adventures/upcoming",
      linkText: "View Calendar",
      color: "bg-forest"
    },
    {
      icon: <Leaf className="h-6 w-6 text-white" />,
      title: "Conservation Projects",
      description: "Make a difference through environmental stewardship initiatives, from trail clean-ups to habitat restoration projects.",
      image: "https://images.unsplash.com/photo-1493787039806-2edcbe808750?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      stats: [
        { icon: <MapPin className="h-4 w-4" />, text: "Local ecosystems" },
        { icon: <Clock className="h-4 w-4" />, text: "Monthly events" },
        { icon: <Users className="h-4 w-4" />, text: "Community focus" },
        { icon: <Leaf className="h-4 w-4" />, text: "Restoration" }
      ],
      link: "/learn/conservation",
      linkText: "Get Involved",
      color: "bg-green-600"
    },
    {
      icon: <BookOpen className="h-6 w-6 text-white" />,
      title: "Outdoor Workshops",
      description: "Build essential wilderness skills through hands-on sessions covering navigation, first aid, Leave No Trace, and more.",
      image: "https://images.unsplash.com/photo-1564939558297-fc396f18e5c7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      stats: [
        { icon: <MapPin className="h-4 w-4" />, text: "Campus workshops" },
        { icon: <Clock className="h-4 w-4" />, text: "2-hour sessions" },
        { icon: <Users className="h-4 w-4" />, text: "Expert instructors" },
        { icon: <BookOpen className="h-4 w-4" />, text: "Certification" }
      ],
      link: "/learn/skills",
      linkText: "Learn Skills",
      color: "bg-blue-600"
    }
  ];

  return (
    <section id="features" className="py-24 relative overflow-hidden">
      {/* Background with animated gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-sky-100 via-emerald-50 to-blue-50 opacity-80" />
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
      
      {/* Animated shapes */}
      <motion.div 
        className="absolute top-20 left-10 w-64 h-64 rounded-full bg-green-300/20 blur-3xl"
        animate={{
          x: [0, 30, 0],
          y: [0, 20, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div 
        className="absolute bottom-20 right-10 w-72 h-72 rounded-full bg-blue-300/20 blur-3xl"
        animate={{
          x: [0, -40, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <div className="section-container relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ 
            duration: 0.8,
            type: "spring",
            stiffness: 100
          }}
        >
          <motion.div
            className="inline-block relative"
            whileHover={{ scale: 1.05 }}
          >
            <span className="inline-block px-5 py-2 bg-gradient-to-r from-sky-500 to-emerald-500 text-white text-sm font-medium rounded-full mb-3 shadow-md">
              WHAT WE OFFER
            </span>
            <motion.div 
              className="absolute -inset-1 rounded-full bg-gradient-to-r from-sky-400 to-emerald-400 opacity-30 blur-sm"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>
          
          <h2 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-800 to-gray-600 mb-4">
            Explore With Us
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Join our community of outdoor enthusiasts and discover the beauty of Northern California while building lifelong skills.
          </p>
        </motion.div>
        
        <motion.div 
          ref={containerRef}
          variants={containerVariants}
          initial="hidden"
          animate={containerControls}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 relative"
        >
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </motion.div>
        
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <Button className="bg-gradient-to-r from-emerald-500 to-blue-500 hover:from-emerald-600 hover:to-blue-600 text-white px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 text-lg font-medium">
            View All Activities
            <ChevronRight className="ml-2 h-5 w-5" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default FeatureCards;
