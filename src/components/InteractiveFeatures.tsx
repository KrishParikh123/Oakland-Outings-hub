
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MapPin, TreePine, Mountain, Compass, BookOpen } from 'lucide-react';

const InteractiveFeatures: React.FC = () => {
  const [selectedLocation, setSelectedLocation] = useState('redwood');
  
  // Mock voting poll data
  const [pollOptions, setPollOptions] = useState([
    { id: 1, text: "Mount Diablo State Park", votes: 14 },
    { id: 2, text: "Point Reyes National Seashore", votes: 11 },
    { id: 3, text: "Big Basin Redwoods", votes: 8 },
    { id: 4, text: "Yosemite National Park", votes: 19 },
  ]);
  
  const [userVoted, setUserVoted] = useState(false);
  
  const handleVote = (id: number) => {
    if (!userVoted) {
      setPollOptions(pollOptions.map(option => 
        option.id === id ? {...option, votes: option.votes + 1} : option
      ));
      setUserVoted(true);
    }
  };
  
  const totalVotes = pollOptions.reduce((sum, option) => sum + option.votes, 0);

  return (
    <section id="interactive" className="py-16 bg-earth-light">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-forest mb-4">Interactive Features</h2>
          <div className="w-20 h-1 bg-forest mx-auto mb-6"></div>
          <p className="text-lg max-w-2xl mx-auto">
            Explore our hiking spots, vote on destinations, and earn badges
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div>
            <h3 className="text-2xl font-bold mb-6 text-forest">Interactive Trail Map</h3>
            <Card>
              <CardHeader className="bg-forest text-white">
                <CardTitle className="flex items-center">
                  <MapPin className="h-5 w-5 mr-2" />
                  Bay Area Hiking Destinations
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="mb-6">
                  <div className="aspect-w-16 aspect-h-9 bg-gray-200 rounded mb-4 overflow-hidden">
                    {/* Map placeholder - In a real implementation, this would be a Google Map or similar */}
                    <div className="w-full h-64 relative bg-sky-dark flex items-center justify-center text-white">
                      <div className="text-center">
                        <p className="mb-2">Interactive map would be embedded here</p>
                        <p className="text-sm">Currently showing: {
                          selectedLocation === 'redwood' ? 'Redwood Regional Park' :
                          selectedLocation === 'joaquin' ? 'Joaquin Miller Park' :
                          selectedLocation === 'tilden' ? 'Tilden Regional Park' :
                          'East Bay Hiking Areas'
                        }</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    <Button
                      variant={selectedLocation === 'redwood' ? 'default' : 'outline'} 
                      className={selectedLocation === 'redwood' ? 'bg-forest hover:bg-forest-dark' : ''} 
                      onClick={() => setSelectedLocation('redwood')}
                    >
                      Redwood Regional
                    </Button>
                    <Button
                      variant={selectedLocation === 'joaquin' ? 'default' : 'outline'} 
                      className={selectedLocation === 'joaquin' ? 'bg-forest hover:bg-forest-dark' : ''} 
                      onClick={() => setSelectedLocation('joaquin')}
                    >
                      Joaquin Miller
                    </Button>
                    <Button
                      variant={selectedLocation === 'tilden' ? 'default' : 'outline'} 
                      className={selectedLocation === 'tilden' ? 'bg-forest hover:bg-forest-dark' : ''} 
                      onClick={() => setSelectedLocation('tilden')}
                    >
                      Tilden Regional
                    </Button>
                  </div>
                </div>
                
                <div className="bg-forest-light p-4 rounded">
                  <h4 className="font-bold mb-2">Location Details</h4>
                  {selectedLocation === 'redwood' && (
                    <>
                      <p className="mb-2">
                        <span className="font-medium">Redwood Regional Park</span> - Vast second-growth redwood forest just 20 minutes from campus.
                      </p>
                      <ul className="list-disc ml-5 text-sm">
                        <li>Popular trails: Tres Sendas, French, Redwood Creek Loop</li>
                        <li>Distance from school: 4.5 miles (15 min drive)</li>
                        <li>Best season: Year-round, especially spring for wildflowers</li>
                      </ul>
                    </>
                  )}
                  {selectedLocation === 'joaquin' && (
                    <>
                      <p className="mb-2">
                        <span className="font-medium">Joaquin Miller Park</span> - Wooded park with redwoods, cypresses and eucalyptus.
                      </p>
                      <ul className="list-disc ml-5 text-sm">
                        <li>Popular trails: Sequoia-Bayview, Sunset, Cinderella</li>
                        <li>Distance from school: 2.3 miles (8 min drive)</li>
                        <li>Best season: Spring/fall for mild weather</li>
                      </ul>
                    </>
                  )}
                  {selectedLocation === 'tilden' && (
                    <>
                      <p className="mb-2">
                        <span className="font-medium">Tilden Regional Park</span> - Huge 2,000+ acre park with mixed forests and meadows.
                      </p>
                      <ul className="list-disc ml-5 text-sm">
                        <li>Popular trails: Nimitz Way, Wildcat Gorge, Meadows Canyon</li>
                        <li>Distance from school: 10 miles (25 min drive)</li>
                        <li>Best season: Spring for wildflowers, fall for clear views</li>
                      </ul>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
          
          <div>
            <h3 className="text-2xl font-bold mb-6 text-forest">Vote on Next Destinations</h3>
            <Card>
              <CardHeader className="bg-forest text-white">
                <CardTitle>Where Should We Go Next?</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <p className="mb-6">Cast your vote for our next multi-day trip destination:</p>
                
                <div className="space-y-4">
                  {pollOptions.map(option => (
                    <div key={option.id} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">{option.text}</span>
                        <span className="text-sm text-gray-600">{option.votes} votes</span>
                      </div>
                      <div className="bg-gray-200 h-8 rounded-full relative overflow-hidden">
                        <div 
                          className="bg-forest h-full rounded-full flex items-center justify-end pr-2 text-white text-xs transition-all duration-500"
                          style={{ width: `${(option.votes / totalVotes) * 100}%` }}
                        >
                          {Math.round((option.votes / totalVotes) * 100)}%
                        </div>
                      </div>
                      {!userVoted && (
                        <Button 
                          variant="outline" 
                          className="w-full mt-1 border-forest text-forest hover:bg-forest hover:text-white"
                          onClick={() => handleVote(option.id)}
                        >
                          Vote
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
                
                {userVoted && (
                  <p className="text-center mt-6 text-green-600 font-medium">
                    Thanks for voting! Poll closes June 1st.
                  </p>
                )}
              </CardContent>
            </Card>
            
            <h3 className="text-2xl font-bold my-6 text-forest">Achievement Badges</h3>
            <Card>
              <CardHeader className="bg-forest text-white">
                <CardTitle>Earn Badges on Your Hiking Journey</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <Tabs defaultValue="available">
                  <TabsList className="w-full mb-4">
                    <TabsTrigger value="available" className="flex-1">Available</TabsTrigger>
                    <TabsTrigger value="earned" className="flex-1">Earned</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="available">
                    <div className="grid grid-cols-3 gap-4">
                      <div className="flex flex-col items-center">
                        <div className="bg-gray-200 rounded-full w-16 h-16 flex items-center justify-center mb-2">
                          <TreePine className="h-8 w-8 text-gray-400" />
                        </div>
                        <span className="text-xs text-center">5 Hikes</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <div className="bg-gray-200 rounded-full w-16 h-16 flex items-center justify-center mb-2">
                          <Mountain className="h-8 w-8 text-gray-400" />
                        </div>
                        <span className="text-xs text-center">Summit Seeker</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <div className="bg-gray-200 rounded-full w-16 h-16 flex items-center justify-center mb-2">
                          <Compass className="h-8 w-8 text-gray-400" />
                        </div>
                        <span className="text-xs text-center">Navigation Pro</span>
                      </div>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="earned">
                    <div className="grid grid-cols-3 gap-4">
                      <div className="flex flex-col items-center">
                        <div className="bg-forest rounded-full w-16 h-16 flex items-center justify-center mb-2">
                          <TreePine className="h-8 w-8 text-white" />
                        </div>
                        <span className="text-xs text-center">First Hike</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <div className="bg-forest rounded-full w-16 h-16 flex items-center justify-center mb-2">
                          <MapPin className="h-8 w-8 text-white" />
                        </div>
                        <span className="text-xs text-center">Trail Cleaner</span>
                      </div>
                      <div className="flex flex-col items-center opacity-50">
                        <div className="bg-gray-200 rounded-full w-16 h-16 flex items-center justify-center mb-2">
                          <BookOpen className="h-8 w-8 text-gray-400" />
                        </div>
                        <span className="text-xs text-center">Not Yet Earned</span>
                      </div>
                    </div>
                    
                    <p className="text-center mt-6 text-sm text-gray-600">
                      You've earned 2 out of 8 available badges!
                    </p>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InteractiveFeatures;
