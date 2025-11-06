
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
  Calendar, 
  MapPin, 
  Users,
  ChevronLeft,
  ChevronRight,
  Download,
  Search,
  Filter
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const PastGalleries = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    year: 'all',
    location: 'all',
    tag: 'all',
    difficulty: 'all'
  });
  const [activeTab, setActiveTab] = useState("galleries");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [currentGalleryIndex, setCurrentGalleryIndex] = useState(0);
  const [selectedGallery, setSelectedGallery] = useState<number | null>(null);

  const galleries = [
    {
      id: 1,
      title: "Redwood Regional Park Day Hike",
      date: "April 12, 2025",
      location: "Redwood Regional Park, Oakland",
      description: "A beautiful spring day exploring the Stream Trail and observing seasonal wildflowers in bloom. Our group of 12 students hiked 5 miles through towering redwoods.",
      coverImage: "https://images.unsplash.com/photo-1511497584788-876760111969?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
      images: [
        "https://images.unsplash.com/photo-1511497584788-876760111969?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1448375240586-882707db888b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1473773508845-188df298d2d1?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1418065460487-3e41a6c84dc5?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80"
      ],
      tags: ["Hiking", "Spring", "Redwoods", "Day Trip"],
      participants: 12,
      photographer: "Marcus Chen",
      year: "2025",
      highlights: [
        "Spotting a family of deer along the creek",
        "Identifying 15 native wildflower species",
        "Learning about redwood ecology from Ranger Thompson"
      ],
      difficulty: "Easy"
    },
    {
      id: 2,
      title: "Point Reyes Backpacking Weekend",
      date: "March 22-24, 2025",
      location: "Point Reyes National Seashore",
      description: "Our annual overnight trip to Coast Camp at Point Reyes. Students experienced coastal camping, tide pooling, and a night hike under the stars.",
      coverImage: "https://images.unsplash.com/photo-1533153900060-89f9e016ce0e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
      images: [
        "https://images.unsplash.com/photo-1533153900060-89f9e016ce0e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1439853949127-fa647821eba0?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1444492417251-9c84a5fa18e0?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1446329813274-7c9036bd9a1f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1445308394109-4ec2920981b1?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1502082553048-f009c37129b9?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80"
      ],
      tags: ["Backpacking", "Camping", "Coast", "Overnight", "Point Reyes"],
      participants: 8,
      photographer: "Emma Johnson",
      year: "2025",
      highlights: [
        "Sunset beach dinner and campfire stories",
        "Marine biology workshop with tide pool exploration",
        "Learning to set up tents and outdoor cooking"
      ],
      difficulty: "Backpacking"
    },
    {
      id: 3,
      title: "Mount Diablo Summit Hike",
      date: "February 15, 2025",
      location: "Mount Diablo State Park",
      description: "An ambitious day hike to the summit of Mount Diablo. Despite the challenging terrain, our group was rewarded with 360° views of the Bay Area.",
      coverImage: "https://images.unsplash.com/photo-1483197452165-7abc4b248905?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
      images: [
        "https://images.unsplash.com/photo-1483197452165-7abc4b248905?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1465310477141-6fb93167a273?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1496060169243-453fde45943b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1459213599465-03ab6a4d5931?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80"
      ],
      tags: ["Hiking", "Summit", "Mountain", "Winter", "Advanced"],
      participants: 10,
      photographer: "Tyler Williams",
      year: "2025",
      highlights: [
        "Reaching the 3,849-foot summit together",
        "Spotting San Francisco, Oakland, and Mount Tamalpais from the peak",
        "Learning about navigation and topographical maps"
      ],
      difficulty: "Challenging"
    },
    {
      id: 4,
      title: "Tilden Park Nature Exploration",
      date: "January 20, 2025",
      location: "Tilden Regional Park, Berkeley",
      description: "A winter exploration of Tilden's diverse habitats, including woodland, grassland, and aquatic ecosystems. Club members practiced nature photography and species identification.",
      coverImage: "https://images.unsplash.com/photo-1485163819542-13adeb5e0068?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
      images: [
        "https://images.unsplash.com/photo-1485163819542-13adeb5e0068?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1504567961542-e24d9439a724?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1421789665209-c9b2a435e3dc?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1426604966848-d7adac402bff?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1472060957802-b82d2aaa0161?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80"
      ],
      tags: ["Nature Study", "Photography", "Winter", "Ecology"],
      participants: 15,
      photographer: "Aisha Patel",
      year: "2025",
      highlights: [
        "Photography workshop led by local nature photographer",
        "Bird watching identified 12 winter species",
        "Botanical sketch workshop at the Native Plant Garden"
      ],
      difficulty: "Easy"
    },
    {
      id: 5,
      title: "Angel Island Day Trip",
      date: "November 12, 2024",
      location: "Angel Island State Park",
      description: "A ferry trip from Oakland to Angel Island with a circumnavigation hike of the island. Students learned about the island's Native American, immigration, and military history.",
      coverImage: "https://images.unsplash.com/photo-1516690553959-71a414d6b9b8?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
      images: [
        "https://images.unsplash.com/photo-1516690553959-71a414d6b9b8?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1536334911636-89c4b1dcaa8c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1537578636753-d09808632ad9?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1520454598632-246dacb411b9?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1511884642898-4c92249e20b6?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80"
      ],
      tags: ["Island", "History", "Fall", "Ferry", "Bay"],
      participants: 20,
      photographer: "Marcus Chen",
      year: "2024",
      highlights: [
        "360° views of San Francisco, Oakland, and Marin",
        "Guided tour of the Immigration Station",
        "Group picnic at Ayala Cove"
      ],
      difficulty: "Easy"
    },
    {
      id: 6,
      title: "Sausal Creek Restoration Project",
      date: "October 18, 2024",
      location: "Dimond Canyon Park, Oakland",
      description: "A combination of service and exploration, club members removed invasive plants along Sausal Creek and learned about urban watershed management.",
      coverImage: "https://images.unsplash.com/photo-1565100226017-1403aacc6b77?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
      images: [
        "https://images.unsplash.com/photo-1565100226017-1403aacc6b77?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1438449805896-28a666819a20?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1502700807168-484a3e7889d0?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1460904577954-6c73c26f5e07?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1463780324318-d1a8ddc05a11?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80"
      ],
      tags: ["Conservation", "Service", "Urban", "Creek", "Fall"],
      participants: 18,
      photographer: "Samantha Lee",
      year: "2024",
      highlights: [
        "Removed 40+ French broom plants and other invasives",
        "Water quality testing workshop",
        "Learning about Oakland's watershed from environmental scientist"
      ],
      difficulty: "Easy"
    }
  ];

  const photoContests = [
    {
      year: "2024-2025",
      theme: "Oakland's Hidden Natural Treasures",
      winner: {
        name: "Marcus Chen",
        title: "Dawn Reflection at Lake Temescal",
        image: "https://images.unsplash.com/photo-1500964757637-c85e8a162699?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
        description: "Early morning fog creates a mystical atmosphere as the first light reflects off the still waters of Lake Temescal in Oakland."
      },
      runners_up: [
        {
          name: "Emma Johnson",
          title: "Redwood Cathedral",
          image: "https://images.unsplash.com/photo-1473773508845-188df298d2d1?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
          description: "Looking up through a circular arrangement of coast redwoods creates a natural cathedral effect in Redwood Regional Park."
        },
        {
          name: "Tyler Williams",
          title: "Urban Wildlife: Great Blue Heron",
          image: "https://images.unsplash.com/photo-1579247111989-b712489623b9?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
          description: "A great blue heron hunts in the shallows of Lake Merritt, demonstrating wildlife resilience in Oakland's urban environment."
        }
      ]
    },
    {
      year: "2023-2024",
      theme: "Seasons of the Oakland Hills",
      winner: {
        name: "Aisha Patel",
        title: "Winter Oak",
        image: "https://images.unsplash.com/photo-1485081669829-bacb8c7bb1f3?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
        description: "A solitary oak stands silhouetted against a dramatic winter sky in Joaquin Miller Park after a rainstorm."
      },
      runners_up: [
        {
          name: "David Torres",
          title: "Spring Wildflower Explosion",
          image: "https://images.unsplash.com/photo-1465156799763-2c087c332922?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
          description: "California poppies and lupine create a colorful carpet on Sibley Volcanic Preserve's hillsides."
        },
        {
          name: "Jasmine Rodriguez",
          title: "Summer Fog Rolling In",
          image: "https://images.unsplash.com/photo-1462824096902-7fb3cb90a9b0?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
          description: "Late afternoon fog spills over the Oakland hills, creating dynamic light patterns through the trees."
        }
      ]
    }
  ];

  const testimonials = [
    {
      name: "Emma Johnson",
      grade: "Senior",
      quote: "The Point Reyes overnight trip was transformative. Watching the sunset from our campsite and waking up to the sound of waves completely changed my relationship with nature.",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
      trip: "Point Reyes Backpacking Weekend"
    },
    {
      name: "Jamal Washington",
      grade: "Junior",
      quote: "I'd never been hiking before joining the club. Climbing Mount Diablo was the hardest physical challenge I've ever done, but reaching the summit with my friends made it all worthwhile.",
      image: "https://images.unsplash.com/photo-1507003211169-4ec2920981b1?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
      trip: "Mount Diablo Summit Hike"
    },
    {
      name: "Sofia Garcia",
      grade: "Sophomore",
      quote: "The restoration work at Sausal Creek gave me a new appreciation for Oakland's natural spaces. It feels amazing knowing the native plants we put in the ground will be there for years to come.",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
      trip: "Sausal Creek Restoration Project"
    }
  ];

  // Filter galleries based on search and filters
  const filteredGalleries = galleries.filter(gallery => {
    const matchesSearch = gallery.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         gallery.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         gallery.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         gallery.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesYear = filters.year === 'all' || gallery.year === filters.year;
    const matchesLocation = filters.location === 'all' || gallery.location.includes(filters.location);
    const matchesTag = filters.tag === 'all' || gallery.tags.includes(filters.tag);
    const matchesDifficulty = filters.difficulty === 'all' || gallery.difficulty === filters.difficulty;
    
    return matchesSearch && matchesYear && matchesLocation && matchesTag && matchesDifficulty;
  });

  // Get unique years, locations, tags, and difficulties for filters
  const years = Array.from(new Set(galleries.map(gallery => gallery.year)));
  const locations = Array.from(new Set(galleries.map(gallery => {
    const parts = gallery.location.split(', ');
    return parts[0];
  })));
  const tags = Array.from(new Set(galleries.flatMap(gallery => gallery.tags)));
  const difficulties = Array.from(new Set(['Easy', 'Challenging', 'Backpacking']));

  return (
    <PageLayout
      title="Adventure Galleries"
      subtitle="Memories and photos from our past trips"
      backgroundImage="https://images.unsplash.com/photo-1500964757637-c85e8a162699?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80"
    >
      <section className="py-16">
        <div className="section-container max-w-6xl mx-auto">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-center text-forest mb-6">Our Adventures in Pictures</h2>
            <p className="text-center text-lg text-gray-700 max-w-3xl mx-auto">
              Browse through memories from our past adventures and explorations throughout the Bay Area's natural spaces. 
              Each gallery captures unique moments, highlights, and the special connections formed during our trips.
            </p>
          </div>
          
          <Tabs defaultValue="galleries" className="mb-12" onValueChange={setActiveTab}>
            <div className="flex justify-center mb-8">
              <TabsList className="grid w-full max-w-2xl grid-cols-3">
                <TabsTrigger value="galleries">Photo Galleries</TabsTrigger>
                <TabsTrigger value="contests">Photo Contests</TabsTrigger>
                <TabsTrigger value="testimonials">Trip Testimonials</TabsTrigger>
              </TabsList>
            </div>
            
            <TabsContent value="galleries">
              <div className="flex flex-col md:flex-row gap-4 mb-8">
                <div className="w-full md:w-2/3 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 h-5 w-5" />
                  <Input 
                    className="pl-10"
                    placeholder="Search galleries by title, location, or tags..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <div className="w-full md:w-1/3 flex flex-wrap gap-2">
                  <select 
                    className="flex-1 border border-gray-300 rounded-md p-2"
                    value={filters.year}
                    onChange={(e) => setFilters(prev => ({...prev, year: e.target.value}))}
                  >
                    <option value="all">All Years</option>
                    {years.map(year => (
                      <option key={year} value={year}>{year}</option>
                    ))}
                  </select>
                  <select 
                    className="flex-1 border border-gray-300 rounded-md p-2"
                    value={filters.location}
                    onChange={(e) => setFilters(prev => ({...prev, location: e.target.value}))}
                  >
                    <option value="all">All Locations</option>
                    {locations.map(location => (
                      <option key={location} value={location}>{location}</option>
                    ))}
                  </select>
                  <select 
                    className="flex-1 border border-gray-300 rounded-md p-2"
                    value={filters.tag}
                    onChange={(e) => setFilters(prev => ({...prev, tag: e.target.value}))}
                  >
                    <option value="all">All Tags</option>
                    {tags.map(tag => (
                      <option key={tag} value={tag}>{tag}</option>
                    ))}
                  </select>
                  <select 
                    className="flex-1 border border-gray-300 rounded-md p-2"
                    value={filters.difficulty}
                    onChange={(e) => setFilters(prev => ({...prev, difficulty: e.target.value}))}
                  >
                    <option value="all">All Difficulties</option>
                    {difficulties.map(difficulty => (
                      <option key={difficulty} value={difficulty}>{difficulty}</option>
                    ))}
                  </select>
                </div>
              </div>
              
              {filteredGalleries.length > 0 ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredGalleries.map((gallery, index) => (
                    <Card key={gallery.id} className="overflow-hidden">
                      <div className="h-48 overflow-hidden">
                        <img 
                          src={gallery.coverImage} 
                          alt={gallery.title} 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-lg line-clamp-2">{gallery.title}</CardTitle>
                        <CardDescription className="flex items-center">
                          <Calendar className="h-4 w-4 mr-1" />
                          {gallery.date}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="pb-2">
                        <div className="flex items-center text-sm text-gray-500 mb-3">
                          <MapPin className="h-4 w-4 mr-1" />
                          <span>{gallery.location}</span>
                        </div>
                        <p className="text-sm text-gray-700 line-clamp-2 mb-3">{gallery.description}</p>
                        <div className="flex flex-wrap gap-2 mb-3">
                          {gallery.tags.map((tag, i) => (
                            <Badge key={i} variant="outline">{tag}</Badge>
                          ))}
                        </div>
                        <div className="flex items-center text-sm text-gray-500">
                          <Users className="h-4 w-4 mr-1" />
                          <span>{gallery.participants} participants</span>
                        </div>
                      </CardContent>
                      <CardFooter className="pt-0">
                        <Button 
                          className="w-full bg-forest hover:bg-forest-dark"
                          onClick={() => {
                            setCurrentGalleryIndex(index);
                            setSelectedGallery(index);
                          }}
                        >
                          View Gallery
                        </Button>
                      </CardFooter>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 bg-gray-50 rounded-lg">
                  <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-medium text-gray-700 mb-2">No galleries match your filters</h3>
                  <p className="text-gray-600 mb-4">Try adjusting your search or filters</p>
                  <Button 
                    variant="outline"
                    onClick={() => {
                      setSearchQuery('');
                      setFilters({
                        year: 'all',
                        location: 'all',
                        tag: 'all',
                        difficulty: 'all'
                      });
                    }}
                  >
                    Reset All Filters
                  </Button>
                </div>
              )}
              
              {filteredGalleries.length > 0 && (
                <Dialog open={selectedImage !== null} onOpenChange={(open) => !open && setSelectedImage(null)}>
                  <DialogContent className="max-w-5xl p-0 bg-black">
                    {selectedImage && (
                      <div className="relative">
                        <img 
                          src={selectedImage} 
                          alt="Enlarged view" 
                          className="w-full max-h-[80vh] object-contain"
                        />
                        <div className="absolute top-0 left-0 w-full flex justify-between p-4">
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="bg-black/50 text-white rounded-full h-10 w-10 hover:bg-black/70"
                            onClick={() => {
                              setSelectedImage(null);
                              setSelectedGallery(null);
                            }}
                          >
                            ✕
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="bg-black/50 text-white rounded-full h-10 w-10 hover:bg-black/70"
                            onClick={() => {
                              const link = document.createElement('a');
                              link.href = selectedImage;
                              link.download = selectedImage.split('/').pop() || 'image.jpg';
                              link.click();
                            }}
                          >
                            <Download className="h-5 w-5" />
                          </Button>
                        </div>
                        <div className="absolute bottom-0 left-0 w-full flex justify-between p-4">
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="bg-black/50 text-white rounded-full h-10 w-10 hover:bg-black/70"
                            onClick={() => {
                              const currentIndex = filteredGalleries[selectedGallery!].images.indexOf(selectedImage);
                              if (currentIndex > 0) {
                                setSelectedImage(filteredGalleries[selectedGallery!].images[currentIndex - 1]);
                              }
                            }}
                            disabled={selectedGallery === null || filteredGalleries[selectedGallery!].images.indexOf(selectedImage) === 0}
                          >
                            <ChevronLeft className="h-5 w-5" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="bg-black/50 text-white rounded-full h-10 w-10 hover:bg-black/70"
                            onClick={() => {
                              const currentIndex = filteredGalleries[selectedGallery!].images.indexOf(selectedImage);
                              if (currentIndex < filteredGalleries[selectedGallery!].images.length - 1) {
                                setSelectedImage(filteredGalleries[selectedGallery!].images[currentIndex + 1]);
                              }
                            }}
                            disabled={selectedGallery === null || filteredGalleries[selectedGallery!].images.indexOf(selectedImage) === filteredGalleries[selectedGallery!].images.length - 1}
                          >
                            <ChevronRight className="h-5 w-5" />
                          </Button>
                        </div>
                      </div>
                    )}
                  </DialogContent>
                </Dialog>
              )}
              
              {filteredGalleries.length > 0 && (
                <Dialog 
                  open={selectedGallery !== null && selectedImage === null} 
                  onOpenChange={(open) => !open && setSelectedGallery(null)}
                >
                  <DialogContent className="max-w-5xl">
                    {selectedGallery !== null && selectedGallery < filteredGalleries.length && (
                      <div>
                        <div className="mb-6">
                          <h3 className="text-2xl font-bold text-forest">{filteredGalleries[selectedGallery!].title}</h3>
                          <div className="flex items-center text-sm text-gray-500 mt-1">
                            <Calendar className="h-4 w-4 mr-1" />
                            <span>{filteredGalleries[selectedGallery!].date}</span>
                            <span className="mx-2">•</span>
                            <MapPin className="h-4 w-4 mr-1" />
                            <span>{filteredGalleries[selectedGallery!].location}</span>
                          </div>
                        </div>
                        
                        <div className="mb-6">
                          <p className="text-gray-700">{filteredGalleries[selectedGallery!].description}</p>
                        </div>
                        
                        <div className="mb-6">
                          <h4 className="font-bold mb-2">Trip Highlights:</h4>
                          <ul className="list-disc pl-5 space-y-1">
                            {filteredGalleries[selectedGallery!].highlights.map((highlight, i) => (
                              <li key={i} className="text-gray-700">{highlight}</li>
                            ))}
                          </ul>
                        </div>
                        
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                          {filteredGalleries[selectedGallery!].images.map((image, i) => (
                            <div 
                              key={i} 
                              className="aspect-square overflow-hidden rounded-md cursor-pointer"
                              onClick={() => {
                                setSelectedImage(image);
                                setSelectedGallery(selectedGallery);
                              }}
                            >
                              <img 
                                src={image} 
                                alt={`${filteredGalleries[selectedGallery!].title} - Image ${i+1}`} 
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                              />
                            </div>
                          ))}
                        </div>
                        
                        <div className="mt-6 flex items-center justify-between">
                          <div className="text-sm text-gray-600">
                            Photos by: {filteredGalleries[selectedGallery!].photographer}
                          </div>
                          <Button
                            onClick={() => {
                              const zip = new Blob([], { type: 'application/zip' });
                              const link = document.createElement('a');
                              link.href = URL.createObjectURL(zip);
                              link.download = `${filteredGalleries[selectedGallery!].title.replace(/[^a-zA-Z0-9]/g, '_')}_photos.zip`;
                              link.click();
                            }}
                          >
                            <Download className="mr-2 h-4 w-4" /> Download All Photos
                          </Button>
                        </div>
                      </div>
                    )}
                  </DialogContent>
                </Dialog>
              )}
            </TabsContent>
            
            <TabsContent value="contests">
              <div className="space-y-12">
                {photoContests.map((contest, index) => (
                  <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden">
                    <div className="bg-forest text-white p-6">
                      <h3 className="text-2xl font-bold">{contest.year} Photo Contest</h3>
                      <p className="text-lg">Theme: {contest.theme}</p>
                    </div>
                    
                    <div className="p-6">
                      <div className="mb-8">
                        <div className="flex items-center mb-4">
                          <div className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium mr-3">
                            Winner
                          </div>
                          <h4 className="text-xl font-bold">{contest.winner.title} by {contest.winner.name}</h4>
                        </div>
                        
                        <div className="relative">
                          <img 
                            src={contest.winner.image} 
                            alt={contest.winner.title}
                            className="w-full rounded-lg max-h-[60vh] object-cover" 
                          />
                          <div className="absolute top-4 right-4">
                            <span className="bg-yellow-500 text-white p-2 rounded-full">
                              🏆
                            </span>
                          </div>
                        </div>
                        
                        <p className="mt-4 text-gray-700 italic">"{contest.winner.description}"</p>
                      </div>
                      
                      <h4 className="text-xl font-bold mb-4">Runners Up</h4>
                      <div className="grid md:grid-cols-2 gap-6">
                        {contest.runners_up.map((photo, i) => (
                          <Card key={i}>
                            <div className="h-64 overflow-hidden">
                              <img 
                                src={photo.image} 
                                alt={photo.title}
                                className="w-full h-full object-cover" 
                              />
                            </div>
                            <CardContent className="pt-4">
                              <h5 className="font-bold">{photo.title}</h5>
                              <p className="text-sm text-gray-500 mb-2">by {photo.name}</p>
                              <p className="text-sm text-gray-700 italic">"{photo.description}"</p>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
                
                <div className="bg-forest-light p-6 rounded-lg text-center">
                  <h3 className="text-xl font-bold text-forest mb-4">Enter Our Photo Contest</h3>
                  <p className="mb-6">
                    Are you a photography enthusiast? Our annual photo contest is open to all club members.
                    Submit your best nature photos from our trips for a chance to win recognition and prizes!
                  </p>
                  <Button className="bg-forest hover:bg-forest-dark">
                    View Contest Details
                  </Button>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="testimonials">
              <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12">
                  <h3 className="text-2xl font-bold text-forest mb-4">Student Voices</h3>
                  <p className="text-gray-700">
                    Hear directly from our members about their experiences on Oakland Outings Hub trips
                    and how these adventures have impacted them.
                  </p>
                </div>
                
                <div className="space-y-12">
                  {testimonials.map((testimonial, index) => (
                    <Card key={index} className="overflow-hidden">
                      <div className="md:flex">
                        <div className="md:w-1/3 bg-forest-light p-6 flex flex-col items-center justify-center">
                          <div className="h-32 w-32 rounded-full overflow-hidden mb-4">
                            <img 
                              src={testimonial.image} 
                              alt={testimonial.name}
                              className="w-full h-full object-cover" 
                            />
                          </div>
                          <h4 className="font-bold text-lg text-center">{testimonial.name}</h4>
                          <p className="text-gray-600 text-center">{testimonial.grade}</p>
                          <p className="text-sm text-gray-600 text-center mt-2">{testimonial.trip}</p>
                        </div>
                        <div className="md:w-2/3 p-8 flex items-center">
                          <blockquote>
                            <p className="text-xl italic text-gray-700">"{testimonial.quote}"</p>
                          </blockquote>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
                
                <div className="mt-16 bg-white p-8 rounded-lg shadow-md text-center">
                  <h3 className="text-2xl font-bold text-forest mb-6">Share Your Story</h3>
                  <p className="mb-6 text-gray-700 max-w-2xl mx-auto">
                    Have you had a meaningful experience on one of our trips? We'd love to feature your story!
                    Submit a testimonial about how our outdoor adventures have impacted you.
                  </p>
                  <Button className="bg-forest hover:bg-forest-dark">
                    Submit Your Testimonial
                  </Button>
                </div>
              </div>
            </TabsContent>
          </Tabs>
          
          <div className="mt-16">
            <h2 className="text-3xl font-bold text-center text-forest mb-8">Adventure Stats</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <Card className="text-center p-6">
                <h3 className="text-4xl font-bold text-forest">28</h3>
                <p className="text-gray-600">Total Adventures</p>
              </Card>
              <Card className="text-center p-6">
                <h3 className="text-4xl font-bold text-forest">650+</h3>
                <p className="text-gray-600">Photos Taken</p>
              </Card>
              <Card className="text-center p-6">
                <h3 className="text-4xl font-bold text-forest">12</h3>
                <p className="text-gray-600">Parks Visited</p>
              </Card>
              <Card className="text-center p-6">
                <h3 className="text-4xl font-bold text-forest">180</h3>
                <p className="text-gray-600">Miles Hiked</p>
              </Card>
            </div>
          </div>
          
          <div className="mt-12 bg-forest-light p-6 rounded-lg text-center">
            <h3 className="text-xl font-bold text-forest mb-4">Join Our Next Adventure</h3>
            <p className="mb-6 max-w-3xl mx-auto">
              Want to be part of our next photo gallery? Join Oakland Outings Hub on our upcoming trips 
              and create memories while exploring the beautiful natural areas around Oakland.
            </p>
            <Button className="bg-forest hover:bg-forest-dark">
              View Upcoming Trips
            </Button>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default PastGalleries;
