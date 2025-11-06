
import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { MapPin, Calendar, Mountain } from 'lucide-react';

const hikingSpots = [
  {
    id: 1,
    name: 'Redwood Regional Park',
    location: 'Oakland',
    description: 'Vast second-growth redwood forest just 20 minutes from campus. Trails wind under 150–200-year-old trees.',
    bestSeasons: ['Winter', 'Spring', 'Summer'],
    image: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    difficulty: 'Moderate'
  },
  {
    id: 2,
    name: 'Joaquin Miller Park',
    location: 'Oakland',
    description: 'Wooded park with redwoods, cypresses and eucalyptus, picnic spots, and an outdoor amphitheater.',
    bestSeasons: ['Spring', 'Fall'],
    image: 'https://images.unsplash.com/photo-1615729947596-a598e5de0ab3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    difficulty: 'Easy'
  },
  {
    id: 3,
    name: 'Sibley Volcanic Regional Preserve',
    location: 'Oakland Hills',
    description: 'Ancient lava domes and open ridges with panoramic Bay views.',
    bestSeasons: ['Spring', 'Fall'],
    image: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    difficulty: 'Moderate'
  },
  {
    id: 4,
    name: 'Huckleberry Botanic Preserve',
    location: 'Oakland',
    description: 'Botanical hike through chaparral and oak woodland with interpretive signage highlighting native plant species.',
    bestSeasons: ['Winter', 'Spring'],
    image: 'https://images.unsplash.com/photo-1482938289607-e9573fc25ebb?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    difficulty: 'Easy'
  }
];

const HikingSpots: React.FC = () => {
  const [currentTab, setCurrentTab] = useState<string>('all');
  
  const getFilteredSpots = () => {
    if (currentTab === 'all') {
      return hikingSpots;
    }
    
    return hikingSpots.filter(spot => 
      spot.bestSeasons.includes(currentTab)
    );
  };

  return (
    <section id="locations" className="py-16 bg-sky-light">
      <div className="section-container">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="section-title">Local Hiking Spots</h2>
          <p className="text-lg text-gray-700">
            Discover the best hiking locations in Oakland and the East Bay, just minutes from campus.
          </p>
        </div>
        
        <Tabs defaultValue="all" className="mb-8" onValueChange={setCurrentTab}>
          <div className="flex justify-center">
            <TabsList>
              <TabsTrigger value="all">All Seasons</TabsTrigger>
              <TabsTrigger value="Spring">Spring</TabsTrigger>
              <TabsTrigger value="Summer">Summer</TabsTrigger>
              <TabsTrigger value="Fall">Fall</TabsTrigger>
              <TabsTrigger value="Winter">Winter</TabsTrigger>
            </TabsList>
          </div>
          
          <TabsContent value="all" className="mt-6">
            <div className="grid md:grid-cols-2 gap-8">
              {getFilteredSpots().map((spot) => (
                <Card key={spot.id} className="nature-card overflow-hidden">
                  <div 
                    className="h-48 bg-cover bg-center" 
                    style={{ backgroundImage: `url(${spot.image})` }}
                  ></div>
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start">
                      <h3 className="text-xl font-bold">{spot.name}</h3>
                      <Badge variant="outline" className="bg-sky-dark text-white">
                        {spot.difficulty}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center text-gray-600 mt-2">
                      <MapPin className="h-4 w-4 mr-2" />
                      <span>{spot.location}</span>
                    </div>
                    
                    <p className="mt-4 text-gray-700">{spot.description}</p>
                    
                    <div className="mt-4">
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-2 text-forest" />
                        <span className="text-sm font-medium text-forest">Best seasons:</span>
                      </div>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {spot.bestSeasons.map((season) => (
                          <Badge key={season} variant="secondary" className="bg-forest bg-opacity-10 text-forest">
                            {season}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <button className="mt-4 text-forest font-medium hover:text-forest-dark transition-colors flex items-center">
                      View Details
                      <Mountain className="h-4 w-4 ml-1" />
                    </button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
          
          {['Spring', 'Summer', 'Fall', 'Winter'].map((season) => (
            <TabsContent key={season} value={season} className="mt-6">
              <div className="grid md:grid-cols-2 gap-8">
                {getFilteredSpots().map((spot) => (
                  <Card key={spot.id} className="nature-card overflow-hidden">
                    <div 
                      className="h-48 bg-cover bg-center" 
                      style={{ backgroundImage: `url(${spot.image})` }}
                    ></div>
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start">
                        <h3 className="text-xl font-bold">{spot.name}</h3>
                        <Badge variant="outline" className="bg-sky-dark text-white">
                          {spot.difficulty}
                        </Badge>
                      </div>
                      
                      <div className="flex items-center text-gray-600 mt-2">
                        <MapPin className="h-4 w-4 mr-2" />
                        <span>{spot.location}</span>
                      </div>
                      
                      <p className="mt-4 text-gray-700">{spot.description}</p>
                      
                      <div className="mt-4">
                        <div className="flex items-center">
                          <Calendar className="h-4 w-4 mr-2 text-forest" />
                          <span className="text-sm font-medium text-forest">Best seasons:</span>
                        </div>
                        <div className="flex flex-wrap gap-2 mt-2">
                          {spot.bestSeasons.map((s) => (
                            <Badge key={s} variant="secondary" className={`${s === season ? 'bg-forest text-white' : 'bg-forest bg-opacity-10 text-forest'}`}>
                              {s}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      
                      <button className="mt-4 text-forest font-medium hover:text-forest-dark transition-colors flex items-center">
                        View Details
                        <Mountain className="h-4 w-4 ml-1" />
                      </button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
        
        <div className="mt-8 text-center">
          <p className="text-gray-600">
            These local spots are perfect for our monthly hikes and educational outings.
            Each location offers unique features and seasonal highlights to explore.
          </p>
        </div>
      </div>
    </section>
  );
};

export default HikingSpots;
