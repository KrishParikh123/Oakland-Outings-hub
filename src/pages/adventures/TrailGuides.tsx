
import React, { useState } from 'react';
import PageLayout from '@/components/PageLayout';
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardFooter, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { 
  Map, 
  Clock, 
  ArrowUpRight, 
  TreePine, 
  Droplets, 
  Mountain, 
  Search,
  ParkingCircle,
  Dog,
  Bike,
  Star,
  CalendarClock,
  ThermometerSun,
  Download,
  Leaf,
  MapPin
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

const TrailGuides = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState<string[]>([]);
  const [distanceRange, setDistanceRange] = useState([0, 15]);
  const [amenitiesFilter, setAmenitiesFilter] = useState<string[]>([]);
  
  const trails = [
    {
      id: 1,
      name: "Stream Trail",
      location: "Redwood Regional Park",
      city: "Oakland",
      distance: 3.5,
      elevation: 400,
      difficulty: "Easy",
      time: "1.5 hours",
      rating: 4.8,
      trailType: "Loop",
      description: "This popular trail follows Redwood Creek through a beautiful second-growth redwood forest. The mostly shaded path features towering redwoods, ferns, and seasonal wildflowers. A perfect introduction to Oakland's redwood ecosystem.",
      image: "https://images.unsplash.com/photo-1511497584788-876760111969?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
      bestSeason: "Year-round, most beautiful after winter rains when the creek is flowing",
      highlights: [
        "Ancient redwood groves",
        "Stream crossings",
        "Abundant shade",
        "Wildlife viewing opportunities"
      ],
      amenities: [
        "Parking",
        "Restrooms", 
        "Water fountains",
        "Dog-friendly (on leash)",
        "Picnic areas"
      ],
      tips: "Start early on weekends to avoid crowds. The canyon bottom can be cool even on hot days.",
      directions: "From Highway 13, take the Redwood Road exit and drive east for approximately 2.5 miles. Turn left into Redwood Regional Park's Canyon Meadow Staging Area."
    },
    {
      id: 2,
      name: "Joaquin Miller Park Loop",
      location: "Joaquin Miller Park",
      city: "Oakland",
      distance: 5.2,
      elevation: 820,
      difficulty: "Moderate",
      time: "2.5 hours",
      rating: 4.6,
      trailType: "Loop",
      description: "This varied loop showcases the best of Joaquin Miller Park with a mix of redwood groves, chaparral, and open meadows. Notable elevation gains offer spectacular views of Oakland, San Francisco, and the Bay.",
      image: "https://images.unsplash.com/photo-1465311440653-ba9b1d9b0f5b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
      bestSeason: "Spring for wildflowers, Fall for clear views",
      highlights: [
        "Panoramic Bay views",
        "Historic sites",
        "Diverse ecosystems",
        "Redwood groves"
      ],
      amenities: [
        "Parking",
        "Restrooms", 
        "Dog-friendly (on leash)",
        "Picnic areas"
      ],
      tips: "Some sections can be steep. Bring plenty of water, especially in summer.",
      directions: "From Highway 13, take the Joaquin Miller Road exit and head east uphill. Turn left at the main park entrance."
    },
    {
      id: 3,
      name: "French Trail - Redwood",
      location: "Redwood Regional Park",
      city: "Oakland",
      distance: 7.8,
      elevation: 1200,
      difficulty: "Moderate-Hard",
      time: "4 hours",
      rating: 4.9,
      trailType: "Loop",
      description: "One of the East Bay's premier hiking experiences, this trail winds through the heart of Oakland's redwood forest with significant elevation changes. The route features ancient trees, seasonal creeks, and varied terrain.",
      image: "https://images.unsplash.com/photo-1473773508845-188df298d2d1?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
      bestSeason: "Spring and Fall",
      highlights: [
        "Old-growth redwoods",
        "Ridge views",
        "Secluded forest sections",
        "Diverse plant communities"
      ],
      amenities: [
        "Parking",
        "Restrooms", 
        "Dog-friendly (on leash)"
      ],
      tips: "Trail can be muddy after rain. Several steep sections require good footwear.",
      directions: "Park at the Skyline Gate staging area off Skyline Boulevard in Oakland. The French Trail can be accessed via several connector trails."
    },
    {
      id: 4,
      name: "Sibley Volcanic Preserve Loop",
      location: "Sibley Volcanic Regional Preserve",
      city: "Oakland",
      distance: 3.8,
      elevation: 450,
      difficulty: "Easy-Moderate",
      time: "2 hours",
      rating: 4.5,
      trailType: "Loop",
      description: "This fascinating trail circles through an ancient volcano that has been tilted on its side by geological forces. Interpretive signs explain the unique volcanic features, and the open terrain offers expansive views.",
      image: "https://images.unsplash.com/photo-1517021897933-0e0319cfbc28?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
      bestSeason: "Winter and Spring",
      highlights: [
        "Volcanic geological features",
        "Panoramic views",
        "Unique labyrinth art installation",
        "Open grasslands"
      ],
      amenities: [
        "Parking",
        "Restrooms", 
        "Dog-friendly (off-leash in some areas)",
        "Educational displays"
      ],
      tips: "Very little shade - wear sun protection. Download the self-guided tour brochure for geology information.",
      directions: "From Highway 24, exit at Fish Ranch Road and follow to Grizzly Peak Boulevard. Turn right on Skyline Boulevard and look for the park entrance on the right."
    },
    {
      id: 5,
      name: "Lake Chabot Loop",
      location: "Anthony Chabot Regional Park",
      city: "Castro Valley",
      distance: 9.4,
      elevation: 950,
      difficulty: "Moderate",
      time: "4-5 hours",
      rating: 4.7,
      trailType: "Loop",
      description: "This scenic loop encircles Lake Chabot, offering continuous water views combined with forested sections. The trail alternates between wide fire roads and narrower single-track paths with moderate hills.",
      image: "https://images.unsplash.com/photo-1500964757637-c85e8a162699?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
      bestSeason: "Year-round",
      highlights: [
        "Lake views",
        "Fishing opportunities",
        "Wildlife sightings",
        "Eucalyptus groves"
      ],
      amenities: [
        "Parking ($5 fee)",
        "Restrooms", 
        "Water fountains",
        "Dog-friendly (on leash)",
        "Bicycle-friendly",
        "Boat rentals",
        "Fishing pier"
      ],
      tips: "The West Shore Trail section is closed to bicycles. Boat rentals available at the marina.",
      directions: "From I-580 in Castro Valley, exit at Fairmont Drive and follow east. Turn left on Lake Chabot Road and continue to the park entrance."
    },
    {
      id: 6,
      name: "Dimond Canyon Trail",
      location: "Dimond Park to Montclair",
      city: "Oakland",
      distance: 2.8,
      elevation: 280,
      difficulty: "Easy",
      time: "1.5 hours",
      rating: 4.3,
      trailType: "Out and back",
      description: "This urban oasis follows Sausal Creek from Dimond Park to the Montclair Village area. The shaded trail features multiple creek crossings, native plants, and a surprising wilderness feel despite being surrounded by Oakland neighborhoods.",
      image: "https://images.unsplash.com/photo-1584984805523-32c219f8145b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
      bestSeason: "Year-round, especially nice in Spring",
      highlights: [
        "Urban creek ecosystem",
        "Old growth coast live oaks",
        "Local history",
        "Bird watching"
      ],
      amenities: [
        "Street parking",
        "Restrooms (at Dimond Park only)", 
        "Dog-friendly (on leash)",
        "Playground at Dimond Park",
        "Public transit accessible"
      ],
      tips: "Trail can be muddy after rain. Some narrow sections require careful footing.",
      directions: "Start at Dimond Park (3860 Hanly Road). The trailhead is located at the back of the park near the pool."
    }
  ];
  
  const seasonalHighlights = [
    {
      season: "Spring (March-May)",
      highlights: [
        {
          trail: "Sibley Volcanic Preserve Loop",
          feature: "Wildflower Display",
          description: "The open grasslands explode with California poppies, lupine, and dozens of other native wildflowers.",
          bestTime: "Mid-March to late April"
        },
        {
          trail: "Dimond Canyon Trail",
          feature: "Creek Flow & Native Plants",
          description: "Sausal Creek runs strong, and the riparian corridor bursts with native trillium, iris, and ferns.",
          bestTime: "After spring rains"
        }
      ]
    },
    {
      season: "Summer (June-August)",
      highlights: [
        {
          trail: "Stream Trail - Redwood Regional Park",
          feature: "Cool Forest Escape",
          description: "When Oakland temperatures soar, this shaded redwood grove stays 10-15°F cooler than downtown.",
          bestTime: "Hot summer afternoons"
        },
        {
          trail: "Lake Chabot Loop",
          feature: "Water Activities",
          description: "Combine hiking with swimming, fishing, or boat rentals during peak lake recreation season.",
          bestTime: "Early morning or evening to avoid heat"
        }
      ]
    },
    {
      season: "Fall (September-November)",
      highlights: [
        {
          trail: "French Trail - Redwood",
          feature: "Mushroom Diversity",
          description: "After the first fall rains, the forest floor comes alive with dozens of mushroom species.",
          bestTime: "2-3 days after significant rainfall"
        },
        {
          trail: "Joaquin Miller Park Loop",
          feature: "Clear Bay Views",
          description: "Fall's clearer atmosphere offers the year's best views of San Francisco and the Golden Gate.",
          bestTime: "Late afternoon for golden light"
        }
      ]
    },
    {
      season: "Winter (December-February)",
      highlights: [
        {
          trail: "Sibley Volcanic Preserve",
          feature: "Green Hills & Vernal Pools",
          description: "Winter rains transform brown summer hills to vibrant green and fill seasonal vernal pools.",
          bestTime: "Sunny days between rain systems"
        },
        {
          trail: "Stream Trail",
          feature: "Creek Flow & Waterfalls",
          description: "Redwood Creek reaches its highest flows, activating small seasonal waterfalls.",
          bestTime: "1-2 days after heavy rain"
        }
      ]
    }
  ];
  


  // Filter trails based on search and filters
  const filteredTrails = trails.filter(trail => {
    const matchesSearch = trail.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           trail.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           trail.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesDifficulty = difficultyFilter.length === 0 || 
                              difficultyFilter.some(diff => trail.difficulty.toLowerCase().includes(diff.toLowerCase()));
    
    const matchesDistance = trail.distance >= distanceRange[0] && trail.distance <= distanceRange[1];
    
    const matchesAmenities = amenitiesFilter.length === 0 ||
                             amenitiesFilter.every(amenity => 
                              trail.amenities.some(a => a.toLowerCase().includes(amenity.toLowerCase())));

    return matchesSearch && matchesDifficulty && matchesDistance && matchesAmenities;
  });

  const handleDifficultyFilter = (value: string) => {
    if (difficultyFilter.includes(value)) {
      setDifficultyFilter(difficultyFilter.filter(item => item !== value));
    } else {
      setDifficultyFilter([...difficultyFilter, value]);
    }
  };
  
  const handleAmenitiesFilter = (value: string) => {
    if (amenitiesFilter.includes(value)) {
      setAmenitiesFilter(amenitiesFilter.filter(item => item !== value));
    } else {
      setAmenitiesFilter([...amenitiesFilter, value]);
    }
  };

  return (
    <PageLayout
      title="Oakland Trail Guides"
      subtitle="Discover the best hiking trails in and around Oakland"
      backgroundImage="https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80"
    >
      <section className="py-16">
        <div className="section-container max-w-6xl mx-auto">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-center text-forest mb-6">Explore Local Trails</h2>
            <p className="text-center text-lg text-gray-700 max-w-3xl mx-auto">
              Oakland and the surrounding East Bay offers an incredible variety of hiking trails, from 
              redwood forests to volcanic preserves. Our club has compiled detailed guides to our favorite 
              local trails, complete with insider tips from our regular outings.
            </p>
          </div>
          
          <Tabs defaultValue="finder" className="mb-12">
            <div className="flex justify-center mb-8">
              <TabsList className="grid w-full max-w-2xl grid-cols-2">
                <TabsTrigger value="finder">Trail Finder</TabsTrigger>
                <TabsTrigger value="seasonal">Seasonal Highlights</TabsTrigger>
              </TabsList>
            </div>
            
            <TabsContent value="finder">
              <div className="grid md:grid-cols-3 gap-8">
                <div className="md:col-span-1">
                  <Card className="sticky top-24">
                    <CardHeader>
                      <CardTitle className="text-forest flex items-center">
                        <Search className="mr-2 h-5 w-5" /> Find Your Trail
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div>
                        <Label htmlFor="search" className="mb-2 block">Search</Label>
                        <Input 
                          id="search"
                          placeholder="Search trails..." 
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                        />
                      </div>
                      
                      <div>
                        <h4 className="font-medium mb-2">Difficulty</h4>
                        <div className="space-y-2">
                          <div className="flex items-center">
                            <Checkbox 
                              id="easy" 
                              checked={difficultyFilter.includes("Easy")}
                              onCheckedChange={() => handleDifficultyFilter("Easy")}
                            />
                            <label htmlFor="easy" className="ml-2 text-sm">Easy</label>
                          </div>
                          <div className="flex items-center">
                            <Checkbox 
                              id="moderate" 
                              checked={difficultyFilter.includes("Moderate")}
                              onCheckedChange={() => handleDifficultyFilter("Moderate")}
                            />
                            <label htmlFor="moderate" className="ml-2 text-sm">Moderate</label>
                          </div>
                          <div className="flex items-center">
                            <Checkbox 
                              id="hard" 
                              checked={difficultyFilter.includes("Hard")}
                              onCheckedChange={() => handleDifficultyFilter("Hard")}
                            />
                            <label htmlFor="hard" className="ml-2 text-sm">Hard</label>
                          </div>
                        </div>
                      </div>
                      
                      <div>
                        <h4 className="font-medium mb-2">Distance (miles)</h4>
                        <div className="px-2">
                          <Slider
                            value={distanceRange}
                            min={0}
                            max={15}
                            step={0.5}
                            onValueChange={setDistanceRange}
                          />
                          <div className="flex justify-between mt-2 text-sm text-gray-600">
                            <span>{distanceRange[0]} mi</span>
                            <span>{distanceRange[1]} mi</span>
                          </div>
                        </div>
                      </div>
                      
                      <div>
                        <h4 className="font-medium mb-2">Amenities</h4>
                        <div className="space-y-2">
                          <div className="flex items-center">
                            <Checkbox 
                              id="parking" 
                              checked={amenitiesFilter.includes("Parking")}
                              onCheckedChange={() => handleAmenitiesFilter("Parking")}
                            />
                            <label htmlFor="parking" className="ml-2 text-sm">Parking</label>
                          </div>
                          <div className="flex items-center">
                            <Checkbox 
                              id="restrooms" 
                              checked={amenitiesFilter.includes("Restrooms")}
                              onCheckedChange={() => handleAmenitiesFilter("Restrooms")}
                            />
                            <label htmlFor="restrooms" className="ml-2 text-sm">Restrooms</label>
                          </div>
                          <div className="flex items-center">
                            <Checkbox 
                              id="dog-friendly" 
                              checked={amenitiesFilter.includes("Dog-friendly")}
                              onCheckedChange={() => handleAmenitiesFilter("Dog-friendly")}
                            />
                            <label htmlFor="dog-friendly" className="ml-2 text-sm">Dog-friendly</label>
                          </div>
                          <div className="flex items-center">
                            <Checkbox 
                              id="bicycle" 
                              checked={amenitiesFilter.includes("Bicycle")}
                              onCheckedChange={() => handleAmenitiesFilter("Bicycle")}
                            />
                            <label htmlFor="bicycle" className="ml-2 text-sm">Bicycle-friendly</label>
                          </div>
                        </div>
                      </div>
                      
                      <Button 
                        className="w-full"
                        variant="outline"
                        onClick={() => {
                          setSearchQuery('');
                          setDifficultyFilter([]);
                          setDistanceRange([0, 15]);
                          setAmenitiesFilter([]);
                        }}
                      >
                        Reset Filters
                      </Button>
                    </CardContent>
                  </Card>
                </div>
                
                <div className="md:col-span-2">
                  {filteredTrails.length > 0 ? (
                    <div className="space-y-8">
                      {filteredTrails.map(trail => (
                        <Card key={trail.id} className="overflow-hidden">
                          <div className="md:flex">
                            <div className="md:w-2/5 h-56 md:h-auto overflow-hidden">
                              <img 
                                src={trail.image} 
                                alt={trail.name} 
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="md:w-3/5 p-6">
                              <div className="flex justify-between items-start mb-2">
                                <div>
                                  <h3 className="text-xl font-bold text-forest">{trail.name}</h3>
                                  <p className="text-gray-500">{trail.location}, {trail.city}</p>
                                </div>
                                <div className="flex items-center">
                                  <Star className="h-4 w-4 text-yellow-400 fill-yellow-400 mr-1" />
                                  <span className="font-medium">{trail.rating}</span>
                                </div>
                              </div>
                              
                              <div className="flex flex-wrap gap-2 mb-4">
                                <Badge variant="outline" className="flex items-center">
                                  <Map className="h-3 w-3 mr-1" />
                                  {trail.distance} miles
                                </Badge>
                                <Badge variant="outline" className="flex items-center">
                                  <Mountain className="h-3 w-3 mr-1" />
                                  {trail.elevation}ft gain
                                </Badge>
                                <Badge variant="outline" className="flex items-center">
                                  <Clock className="h-3 w-3 mr-1" />
                                  {trail.time}
                                </Badge>
                                <Badge className={
                                  trail.difficulty.includes("Easy") ? "bg-green-100 text-green-800 hover:bg-green-200" :
                                  trail.difficulty.includes("Moderate") ? "bg-yellow-100 text-yellow-800 hover:bg-yellow-200" :
                                  "bg-red-100 text-red-800 hover:bg-red-200"
                                }>
                                  {trail.difficulty}
                                </Badge>
                              </div>
                              
                              <p className="text-sm text-gray-700 mb-4 line-clamp-2">{trail.description}</p>
                              
                              <div className="flex flex-wrap gap-2 mb-4">
                                {trail.amenities.slice(0, 3).map((amenity, index) => (
                                  <div key={index} className="text-xs text-gray-600 flex items-center">
                                    {amenity.includes("Parking") ? <ParkingCircle className="h-3 w-3 mr-1" /> :
                                     amenity.includes("Dog") ? <Dog className="h-3 w-3 mr-1" /> :
                                     amenity.includes("Bicycle") ? <Bike className="h-3 w-3 mr-1" /> :
                                     <span className="h-1 w-1 bg-gray-600 rounded-full mx-1"></span>}
                                    {amenity}
                                    {index < Math.min(trail.amenities.length, 3) - 1 && <span className="mx-1">•</span>}
                                  </div>
                                ))}
                                {trail.amenities.length > 3 && (
                                  <div className="text-xs text-gray-600">
                                    +{trail.amenities.length - 3} more
                                  </div>
                                )}
                              </div>
                              
                              <div className="flex items-center text-sm text-gray-600 mb-4">
                                <CalendarClock className="h-4 w-4 mr-2" />
                                <span>Best: {trail.bestSeason}</span>
                              </div>
                              
                              <Button className="bg-forest hover:bg-forest-dark">
                                View Full Guide <ArrowUpRight className="ml-2 h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </Card>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12 bg-gray-50 rounded-lg">
                      <TreePine className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-xl font-medium text-gray-700 mb-2">No trails match your filters</h3>
                      <p className="text-gray-600 mb-4">Try adjusting your search criteria</p>
                      <Button 
                        variant="outline"
                        onClick={() => {
                          setSearchQuery('');
                          setDifficultyFilter([]);
                          setDistanceRange([0, 15]);
                          setAmenitiesFilter([]);
                        }}
                      >
                        Reset All Filters
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="seasonal" className="space-y-8">
              <div className="space-y-8">
                {seasonalHighlights.map((season, index) => (
                  <Card key={index} className="w-full">
                    <CardHeader className="bg-forest-light">
                      <CardTitle className="text-forest">{season.season}</CardTitle>
                      <CardDescription className="text-gray-700">
                        Special features and optimal hiking experiences during this season
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid md:grid-cols-2 gap-6">
                        {season.highlights.map((highlight, i) => (
                          <Card key={i} className="overflow-hidden">
                            <div className="h-48 overflow-hidden relative">
                              <img 
                                src={trails.find(t => t.name === highlight.trail)?.image || ''}
                                alt={highlight.trail} 
                                className="w-full h-full object-cover"
                              />
                              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/50"></div>
                              <div className="absolute bottom-0 left-0 p-4 text-white">
                                <h4 className="font-bold">{highlight.trail}</h4>
                              </div>
                            </div>
                            <CardContent className="p-4">
                              <h4 className="font-bold text-forest flex items-center">
                                <Leaf className="h-4 w-4 mr-2" />
                                {highlight.feature}
                              </h4>
                              <p className="text-sm text-gray-700 mt-2 mb-3">{highlight.description}</p>
                              <div className="flex items-center text-xs text-gray-600">
                                <CalendarClock className="h-3 w-3 mr-1" />
                                <span>Best time: {highlight.bestTime}</span>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="safety">
              <div className="space-y-8">
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <h3 className="text-2xl font-bold text-forest mb-6">Emergency Contacts</h3>
                  <p className="mb-8 text-gray-700">
                    Save these numbers before hitting Oakland trails:
                  </p>
                  <ul className="space-y-2 text-gray-700">
                    <li><span className="font-medium">Emergency:</span> 911</li>
                    <li><span className="font-medium">East Bay Regional Park Police:</span> (510) 881-1833</li>
                    <li><span className="font-medium">Oakland Fire Department:</span> (510) 238-4000</li>
                  </ul>
                </div>
                
                <div className="bg-forest-light p-6 rounded-lg text-center">
                  <h3 className="text-xl font-bold text-forest mb-4">Trail Safety Resources</h3>
                  <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <Button className="bg-forest hover:bg-forest-dark">
                      <Download className="mr-2 h-4 w-4" />
                      Download Trail Safety Guide (PDF)
                    </Button>
                    <Button variant="outline">
                      Join a Guided Hike
                    </Button>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
          
          <div className="mt-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-forest mb-4">Oakland's Trail Network</h2>
              <p className="text-lg max-w-3xl mx-auto text-gray-700">
                Oakland's extensive trail system connects diverse ecosystems and habitats, from redwood forests to 
                open grasslands, providing access to nature right within our urban environment.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="aspect-w-16 aspect-h-9 mb-6">
                <div className="w-full h-96 bg-gray-200 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-gray-500">Interactive Trail Map</h3>
                    <p className="text-gray-500 max-w-sm mx-auto">
                      Our interactive map of Oakland trails is coming soon. Check back for detailed trail routes, 
                      trailheads, and points of interest.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4">
                  <h3 className="text-3xl font-bold text-forest">35+</h3>
                  <p className="text-sm text-gray-600">Miles of Trails</p>
                </div>
                <div className="text-center p-4">
                  <h3 className="text-3xl font-bold text-forest">7</h3>
                  <p className="text-sm text-gray-600">Major Parks</p>
                </div>
                <div className="text-center p-4">
                  <h3 className="text-3xl font-bold text-forest">5</h3>
                  <p className="text-sm text-gray-600">Distinct Ecosystems</p>
                </div>
                <div className="text-center p-4">
                  <h3 className="text-3xl font-bold text-forest">12</h3>
                  <p className="text-sm text-gray-600">Trailheads</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-12 bg-forest-light p-6 rounded-lg text-center">
            <h3 className="text-xl font-bold text-forest mb-4">Join Our Trail Maintenance Team</h3>
            <p className="mb-6 max-w-3xl mx-auto">
              Help preserve Oakland's beautiful trail network by volunteering for our monthly trail maintenance days. 
              No experience necessary—we provide all tools and training.
            </p>
            <Button className="bg-forest hover:bg-forest-dark">
              Sign Up for Volunteer Days
            </Button>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default TrailGuides;
