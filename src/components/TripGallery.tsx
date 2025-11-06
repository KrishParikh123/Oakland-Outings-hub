import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Calendar, MapPin, Users, Camera, ArrowUpRight, Star, ArrowRight } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface Trip {
  id: number;
  title: string;
  date: string;
  location: string;
  participants: number;
  description: string;
  imageSrc: string;
  difficulty: string;
  highlights: string[];
}

const trips: Trip[] = [
  {
    id: 1,
    title: "Redwood Regional Park",
    date: "April 2024",
    location: "Oakland",
    participants: 12,
    description: "A wonderful day hike through the redwoods along the Stream Trail. We spotted several bird species and enjoyed a picnic lunch at the ranger station.",
    imageSrc: "https://images.unsplash.com/photo-1541675154750-0444c7d51e8e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    difficulty: "Easy",
    highlights: ["Ancient redwood groves", "Stream Trail hike", "Bird watching", "Ranger station picnic"]
  },
  {
    id: 2,
    title: "Point Reyes Backpacking",
    date: "March 2024",
    location: "Point Reyes National Seashore",
    participants: 8,
    description: "A weekend backpacking trip to Coast Camp. We hiked along the coastal trail and enjoyed stunning views of the Pacific Ocean. Beautiful sunset and stargazing.",
    imageSrc: "https://images.unsplash.com/photo-1533240332313-0db49b459ad6?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    difficulty: "Moderate",
    highlights: ["Coast Camp overnight", "Pacific Ocean views", "Sunset watching", "Stargazing"]
  },
  {
    id: 3,
    title: "Mount Diablo Summit",
    date: "January 2024",
    location: "Contra Costa County",
    participants: 15,
    description: "A challenging hike to the summit of Mount Diablo on a clear winter day. We could see all the way to the Sierra Nevada mountains and enjoyed a celebratory picnic at the top.",
    imageSrc: "https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    difficulty: "Challenging",
    highlights: ["Summit achievement", "Sierra Nevada views", "Winter hiking", "Summit picnic"]
  },
];

const TripGallery: React.FC = () => {
  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null);
  const [scrollY, setScrollY] = useState(0);
  
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0.5, 0.6], [0, 1]);
  const y = useTransform(scrollYProgress, [0.5, 0.6], [50, 0]);
  
  // Add parallax effect
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative py-24 overflow-hidden bg-gray-50">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <svg
          className="absolute right-0 top-0 h-48 w-48 translate-x-1/3 -translate-y-1/3 text-forest/10"
          width="800px"
          height="800px"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
            stroke="currentColor"
            strokeWidth="0.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <svg
          className="absolute bottom-0 left-0 h-48 w-48 translate-y-1/3 -translate-x-1/3 text-forest/10"
          width="800px"
          height="800px"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M16.2111 11.0445L19.6699 14.5032C20.0654 14.8988 20.0654 15.5319 19.6699 15.9275L15.9275 19.6698C15.5319 20.0654 14.8988 20.0654 14.5032 19.6698L11.0445 16.2111"
            stroke="currentColor"
            strokeWidth="0.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-block mb-4">
            <div className="flex items-center justify-center w-16 h-16 rounded-full bg-forest-light/20 mx-auto">
              <Camera className="h-7 w-7 text-forest" />
            </div>
          </div>
          <h2 className="text-4xl font-bold mb-4 font-display">Recent Adventures</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our recent outdoor excursions, from serene forest trails to challenging mountain summits.
          </p>
          <div className="mt-6 w-24 h-1 bg-forest mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {trips.map((trip, index) => (
            <motion.div
              key={trip.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              style={{ 
                transform: `translateY(${scrollY * 0.02 * (index % 2 === 0 ? 1 : -1)}px)` 
              }}
              className="group relative bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-60 group-hover:opacity-70 transition-opacity z-10"></div>
              
              <div 
                className="h-64 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" 
                style={{ backgroundImage: `url(${trip.imageSrc})` }}
              ></div>
              
              <div className="absolute inset-0 z-20 p-6 flex flex-col justify-end text-white">
                <div className="flex items-center space-x-2 mb-2">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-forest-light/30 text-white">
                    {trip.difficulty}
                  </span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-700/50 text-white">
                    <Users className="h-3 w-3 mr-1" /> {trip.participants}
                  </span>
                </div>
                
                <h3 className="text-2xl font-bold mb-1 group-hover:text-forest-light transition-colors">
                  {trip.title}
                </h3>
                
                <div className="flex items-center text-forest-light/90 mb-3">
                  <MapPin className="h-4 w-4 mr-1 flex-shrink-0" />
                  <span className="text-sm truncate">{trip.location}</span>
                </div>
                
                <div className="flex items-center text-gray-300 mb-4">
                  <Calendar className="h-4 w-4 mr-1 flex-shrink-0" />
                  <span className="text-sm">{trip.date}</span>
                </div>
                
                <Dialog>
                  <DialogTrigger asChild>
                    <button 
                      className="inline-flex items-center justify-center w-full bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white border border-white/30 px-4 py-2 rounded-lg transition-all duration-200 hover:shadow-lg group-hover:translate-y-0 translate-y-2 opacity-0 group-hover:opacity-100"
                      onClick={() => setSelectedTrip(trip)}
                    >
                      View Details
                      <ArrowUpRight className="h-4 w-4 ml-2" />
                    </button>
                  </DialogTrigger>
                </Dialog>
              </div>
            </motion.div>
          ))}
        </div>
        
        <motion.div
          className="mt-14 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <a href="/trips" className="inline-flex items-center justify-center px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-forest hover:bg-forest-dark transition-colors duration-200">
            View All Adventures
            <ArrowRight className="ml-2 h-5 w-5" />
          </a>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedTrip && (
          <Dialog open={!!selectedTrip} onOpenChange={(open) => !open && setSelectedTrip(null)}>
            <DialogContent className="max-w-4xl bg-white rounded-xl p-0 overflow-hidden">
              <div className="relative h-64 bg-cover bg-center" style={{ backgroundImage: `url(${selectedTrip.imageSrc})` }}>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-6 text-white">
                  <DialogHeader className="pb-0 text-left">
                    <DialogTitle className="text-3xl font-bold mb-2">{selectedTrip.title}</DialogTitle>
                    <div className="flex flex-wrap items-center gap-4 text-gray-200">
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-1" />
                        <span>{selectedTrip.location}</span>
                      </div>
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        <span>{selectedTrip.date}</span>
                      </div>
                      <div className="flex items-center">
                        <Users className="h-4 w-4 mr-1" />
                        <span>{selectedTrip.participants} participants</span>
                      </div>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-forest-light/30">
                        {selectedTrip.difficulty}
                      </span>
                    </div>
                  </DialogHeader>
                </div>
              </div>
              
              <motion.div 
                className="p-6"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2">
                    <h4 className="text-xl font-bold mb-3">Trip Details</h4>
                    <p className="text-gray-700 mb-6">{selectedTrip.description}</p>
                    
                    <h4 className="text-xl font-bold mb-3">Photo Gallery</h4>
                    <div className="grid grid-cols-3 gap-3">
                      {/* Display 3 example photos - normally this would pull from a trip-specific gallery */}
                      <div className="rounded-lg h-24 bg-cover bg-center" style={{ backgroundImage: `url(${selectedTrip.imageSrc})` }}></div>
                      <div className="rounded-lg h-24 bg-cover bg-center" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1508923567004-3a6b8004f3d7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80)' }}></div>
                      <div className="rounded-lg h-24 bg-cover bg-center" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1530541930197-ff16ac917b0e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80)' }}></div>
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 p-6 rounded-xl">
                    <h4 className="text-xl font-bold mb-4">Trip Highlights</h4>
                    <ul className="space-y-3">
                      {selectedTrip.highlights.map((highlight, index) => (
                        <li key={index} className="flex items-start">
                          <Star className="h-5 w-5 text-forest mr-2 mt-0.5 flex-shrink-0" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <div className="mt-8">
                      <h4 className="text-xl font-bold mb-4">Would you join us next time?</h4>
                      <a href="/join" className="block w-full bg-forest text-center text-white py-3 rounded-lg hover:bg-forest-dark transition-colors">
                        Join Our Adventures
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            </DialogContent>
          </Dialog>
        )}
      </AnimatePresence>
    </section>
  );
};

export default TripGallery;
