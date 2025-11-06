import React, { useState } from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Filter, MapPin, CalendarDays, Mountain, Tent, Star, Info, UserCircle, Mail, Phone, Calendar } from 'lucide-react';

// Define types for our data
interface TripIdea {
  id: number;
  name: string;
  location: string;
  description: string;
  bestSeasons: string[];
  duration: string;
  difficulty: string;
  difficultyLevel: number; // 1-5 scale
  image: string;
  permits: string;
  capacity: number;
  price: string;
  dates?: string[];
}

const tripIdeas: TripIdea[] = [
  {
    id: 1,
    name: "Henry W. Coe State Park",
    location: "Morgan Hill",
    description: "California's largest state park (87,000 acres) in the Diablo Range with rugged hills, miles of trails and primitive camps.",
    bestSeasons: ["Spring", "Fall"],
    duration: "1-3 nights",
    difficulty: "Moderate to Hard",
    image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    permits: "Permits and camping fees required",
    difficultyLevel: 4,
    capacity: 12,
    price: "$75",
    dates: ["June 15-17, 2025", "July 20-22, 2025", "August 10-12, 2025"]
  },
  {
    id: 2,
    name: "Sunol Ohlone Wilderness",
    location: "Fremont",
    description: "East Bay Regional Park with a dedicated backpack camp. Multi-night loop via the Ohlone Wilderness Trail to Mission Peak.",
    bestSeasons: ["Spring", "Fall"],
    duration: "1-2 nights",
    difficulty: "Moderate",
    image: "https://images.unsplash.com/photo-1501854140801-50d01698950b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    permits: "Ohlone Wilderness trail permits required",
    difficultyLevel: 3,
    capacity: 10,
    price: "$60",
    dates: ["May 8-9, 2025", "September 18-19, 2025", "October 1-2, 2025"]
  },
  {
    id: 3,
    name: "Yosemite National Park",
    location: "Central Sierras",
    description: "Iconic backcountry with options in Yosemite Valley, Tuolumne Meadows, and Hetch Hetchy areas for multi-day adventures.",
    bestSeasons: ["Late Spring", "Summer", "Early Fall"],
    duration: "2-3 nights",
    difficulty: "Moderate to Hard",
    image: "https://images.unsplash.com/photo-1482938289607-e9573fc25ebb?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    permits: "Wilderness permits required year-round",
    difficultyLevel: 5,
    capacity: 8,
    price: "$120",
    dates: ["July 1-3, 2025", "August 5-7, 2025"]
  }
];

const TripIdeas: React.FC = () => {
  const [filter, setFilter] = useState<string>('all');
  const [registerDialogOpen, setRegisterDialogOpen] = useState(false);
  const [selectedTrip, setSelectedTrip] = useState<TripIdea | null>(null);
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    participants: '1',
    notes: ''
  });
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleSelectChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleRegister = (trip: TripIdea) => {
    setSelectedTrip(trip);
    setRegisterDialogOpen(true);
  };
  
  const handleViewDetails = (trip: TripIdea) => {
    setSelectedTrip(trip);
    setDetailsDialogOpen(true);
  };
  
  const handleSubmitRegistration = () => {
    // In a real app, you would submit this data to a server
    console.log('Registration submitted:', { trip: selectedTrip, formData });
    
    // Reset form and close dialog
    setFormData({
      name: '',
      email: '',
      phone: '',
      date: '',
      participants: '1',
      notes: ''
    });
    setRegisterDialogOpen(false);
    alert('Thanks for registering! We will contact you soon with more details.');
  };
  
  const filteredTrips = tripIdeas.filter(trip => {
    if (filter === 'all') return true;
    if (filter === 'easy') return trip.difficultyLevel <= 2;
    if (filter === 'moderate') return trip.difficultyLevel > 2 && trip.difficultyLevel < 4;
    if (filter === 'hard') return trip.difficultyLevel >= 4;
    if (filter === 'spring') return trip.bestSeasons.some(s => s.toLowerCase().includes('spring'));
    if (filter === 'summer') return trip.bestSeasons.some(s => s.toLowerCase().includes('summer'));
    if (filter === 'fall') return trip.bestSeasons.some(s => s.toLowerCase().includes('fall'));
    return true;
  });
  return (
    <section id="trips" className="py-16">
      <div className="section-container">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="section-title">Multi-Day Adventures</h2>
          <p className="text-lg text-gray-700">
            For more experienced hikers, we occasionally organize multi-day backpacking trips to these amazing destinations.
          </p>
          <div className="flex flex-wrap justify-center gap-2 mt-6">
            <Button 
              variant={filter === 'all' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter('all')}
              className="min-w-20"
            >
              All
            </Button>
            <Button 
              variant={filter === 'easy' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter('easy')}
              className="min-w-20"
            >
              Easy
            </Button>
            <Button 
              variant={filter === 'moderate' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter('moderate')}
              className="min-w-20"
            >
              Moderate
            </Button>
            <Button 
              variant={filter === 'hard' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter('hard')}
              className="min-w-20"
            >
              Hard
            </Button>
            <Button 
              variant={filter === 'spring' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter('spring')}
              className="min-w-20"
            >
              Spring
            </Button>
            <Button 
              variant={filter === 'summer' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter('summer')}
              className="min-w-20"
            >
              Summer
            </Button>
            <Button 
              variant={filter === 'fall' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter('fall')}
              className="min-w-20"
            >
              Fall
            </Button>
          </div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {filteredTrips.length > 0 ? filteredTrips.map((trip) => (
            <Card key={trip.id} className="nature-card overflow-hidden h-full flex flex-col hover:shadow-lg transition-shadow duration-300">
              <div 
                className="h-48 bg-cover bg-center" 
                style={{ backgroundImage: `url(${trip.image})` }}
              ></div>
              <CardContent className="p-6 flex flex-col flex-grow">
                <div>
                  <h3 className="text-xl font-bold mb-1">{trip.name}</h3>
                  <div className="flex items-center text-gray-600 mb-3">
                    <MapPin className="h-4 w-4 mr-1" />
                    <span className="text-sm">{trip.location}</span>
                  </div>
                </div>
                
                <p className="text-gray-700 mb-4">{trip.description}</p>
                
                <div className="mt-auto">
                  <div className="flex items-center mb-2">
                    <CalendarDays className="h-4 w-4 mr-2 text-forest" />
                    <span className="text-sm font-medium">{trip.bestSeasons.join(", ")}</span>
                  </div>
                  
                  <div className="flex items-center mb-2">
                    <Tent className="h-4 w-4 mr-2 text-forest" />
                    <span className="text-sm font-medium">{trip.duration}</span>
                  </div>
                  
                  <div className="flex items-center mb-2">
                    <Mountain className="h-4 w-4 mr-2 text-forest" />
                    <span className="text-sm font-medium">{trip.difficulty}</span>
                    <div className="ml-2 flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-3 w-3 ${i < trip.difficultyLevel ? 'text-amber-500 fill-amber-500' : 'text-gray-300'}`}
                        />
                      ))}
                    </div>
                  </div>
                  
                  <div className="mt-3 space-y-3">
                    <Badge variant="outline" className="bg-earth-light text-earth-dark border-earth-dark">
                      {trip.permits}
                    </Badge>
                    
                    <div className="flex items-center text-sm text-gray-600">
                      <UserCircle className="h-4 w-4 mr-1" />
                      <span>Capacity: {trip.capacity} people</span>
                    </div>
                    
                    <div className="flex items-center text-sm text-gray-600">
                      <span className="font-medium">{trip.price}</span>
                      <span className="ml-1">per person</span>
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="mt-auto pt-4 flex justify-between">
                <Button 
                  variant="outline" 
                  size="sm"
                  className="text-forest border-forest hover:bg-forest-light"
                  onClick={() => handleViewDetails(trip)}
                >
                  <Info className="h-4 w-4 mr-2" />
                  Details
                </Button>
                <Button 
                  size="sm"
                  className="bg-forest hover:bg-forest-dark"
                  onClick={() => handleRegister(trip)}
                >
                  Register
                </Button>
              </CardFooter>
            </Card>
          )) : (
            <div className="col-span-3 py-16 text-center">
              <Mountain className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-500 mb-2">No trips match your filters</h3>
              <p className="text-gray-500 mb-4">Try adjusting your filter criteria</p>
              <Button 
                onClick={() => setFilter('all')} 
                variant="outline"
              >
                Show All Trips
              </Button>
            </div>
          )}
        </div>
        
        <div className="mt-10 text-center">
          <p className="text-gray-600 italic">
            All multi-day trips require additional preparation, permits, and parent permission.
            These trips are scheduled during school breaks and long weekends.
          </p>
        </div>
      </div>
      
      {/* Registration Dialog */}
      <Dialog open={registerDialogOpen} onOpenChange={setRegisterDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Register for {selectedTrip?.name}</DialogTitle>
            <DialogDescription>
              Fill out this form to register your interest. We'll contact you with more details.
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">Name</Label>
              <Input 
                id="name" 
                name="name" 
                value={formData.name} 
                onChange={handleInputChange} 
                className="col-span-3" 
                required 
              />
            </div>
            
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="email" className="text-right">Email</Label>
              <Input 
                id="email" 
                name="email" 
                type="email" 
                value={formData.email} 
                onChange={handleInputChange} 
                className="col-span-3" 
                required 
              />
            </div>
            
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="phone" className="text-right">Phone</Label>
              <Input 
                id="phone" 
                name="phone" 
                value={formData.phone} 
                onChange={handleInputChange} 
                className="col-span-3" 
              />
            </div>
            
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="date" className="text-right">Preferred Date</Label>
              <Select 
                name="date" 
                onValueChange={(value) => handleSelectChange('date', value)}
                value={formData.date}
              >
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Select a date" />
                </SelectTrigger>
                <SelectContent>
                  {selectedTrip?.dates?.map((date, index) => (
                    <SelectItem key={index} value={date}>{date}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="participants" className="text-right">Participants</Label>
              <Select 
                name="participants" 
                onValueChange={(value) => handleSelectChange('participants', value)}
                value={formData.participants}
              >
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Number of participants" />
                </SelectTrigger>
                <SelectContent>
                  {[...Array(selectedTrip?.capacity || 10)].map((_, i) => (
                    <SelectItem key={i} value={(i+1).toString()}>{i+1}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="notes" className="text-right">Notes</Label>
              <Textarea 
                id="notes" 
                name="notes" 
                value={formData.notes} 
                onChange={handleInputChange} 
                className="col-span-3" 
                placeholder="Any special requirements or questions?" 
              />
            </div>
          </div>
          
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setRegisterDialogOpen(false)}>Cancel</Button>
            <Button type="button" onClick={handleSubmitRegistration} className="bg-forest hover:bg-forest-dark">Submit Registration</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      {/* Trip Details Dialog */}
      <Dialog open={detailsDialogOpen} onOpenChange={setDetailsDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>{selectedTrip?.name}</DialogTitle>
            <DialogDescription>
              Complete trip details and information
            </DialogDescription>
          </DialogHeader>
          
          {selectedTrip && (
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <div 
                  className="h-48 rounded-md bg-cover bg-center" 
                  style={{ backgroundImage: `url(${selectedTrip.image})` }}
                ></div>
                
                <div className="space-y-3 mt-4">
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 mr-2 text-forest" />
                    <span className="text-sm">{selectedTrip.location}</span>
                  </div>
                  
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-2 text-forest" />
                    <span className="text-sm">{selectedTrip.bestSeasons.join(', ')}</span>
                  </div>
                  
                  <div className="flex items-center">
                    <UserCircle className="h-4 w-4 mr-2 text-forest" />
                    <span className="text-sm">Capacity: {selectedTrip.capacity} people</span>
                  </div>
                  
                  <div className="flex items-center">
                    <Mountain className="h-4 w-4 mr-2 text-forest" />
                    <span className="text-sm font-medium mr-2">{selectedTrip.difficulty}</span>
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-3 w-3 ${i < selectedTrip.difficultyLevel ? 'text-amber-500 fill-amber-500' : 'text-gray-300'}`}
                        />
                      ))}
                    </div>
                  </div>
                  
                  <Badge variant="outline" className="bg-earth-light text-earth-dark border-earth-dark">
                    {selectedTrip.permits}
                  </Badge>
                </div>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h3 className="font-medium mb-1">Description</h3>
                  <p className="text-sm text-gray-700">{selectedTrip.description}</p>
                </div>
                
                <div>
                  <h3 className="font-medium mb-1">Duration</h3>
                  <p className="text-sm text-gray-700">{selectedTrip.duration}</p>
                </div>
                
                <div>
                  <h3 className="font-medium mb-1">Price</h3>
                  <p className="text-sm text-gray-700">{selectedTrip.price} per person</p>
                  <p className="text-xs text-gray-500">Includes permits, guides, and group equipment</p>
                </div>
                
                <div>
                  <h3 className="font-medium mb-1">Upcoming Dates</h3>
                  <ul className="text-sm text-gray-700 space-y-1">
                    {selectedTrip.dates?.map((date, index) => (
                      <li key={index} className="flex items-center">
                        <Calendar className="h-3 w-3 mr-2 text-forest" />
                        {date}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="pt-4">
                  <Button 
                    onClick={() => {
                      setDetailsDialogOpen(false);
                      handleRegister(selectedTrip);
                    }}
                    className="w-full bg-forest hover:bg-forest-dark"
                  >
                    Register for This Trip
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default TripIdeas;
