
import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Compass, MapPin, BookOpen, FileText } from 'lucide-react';

const OutdoorSkills: React.FC = () => {
  return (
    <section id="skills" className="py-16 bg-gradient-to-b from-white to-sky-light">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-forest mb-4">Outdoor Skills & Education</h2>
          <div className="w-20 h-1 bg-forest mx-auto mb-6"></div>
          <p className="text-lg max-w-2xl mx-auto">
            Building essential outdoor skills through hands-on workshops, tutorials, and resources
          </p>
        </div>
        
        <Tabs defaultValue="navigation" className="w-full">
          <TabsList className="grid grid-cols-2 md:grid-cols-4 w-full h-auto">
            <TabsTrigger value="navigation" className="py-3">
              <Compass className="mr-2 h-4 w-4" />
              Navigation
            </TabsTrigger>
            <TabsTrigger value="lnt" className="py-3">
              <MapPin className="mr-2 h-4 w-4" />
              Leave No Trace
            </TabsTrigger>
            <TabsTrigger value="firstaid" className="py-3">
              <FileText className="mr-2 h-4 w-4" />
              First Aid
            </TabsTrigger>
            <TabsTrigger value="backpacking" className="py-3">
              <BookOpen className="mr-2 h-4 w-4" />
              Backpacking 101
            </TabsTrigger>
          </TabsList>
          
          <div className="mt-8">
            <TabsContent value="navigation">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-2xl font-bold mb-4 text-forest">Map & Compass Skills</h3>
                  <p className="mb-4">
                    Learning to navigate with traditional tools is an essential outdoor skill, even in today's GPS-enabled world.
                  </p>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <span className="bg-forest text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">1</span>
                      <span>Understanding topographic maps and contour lines</span>
                    </li>
                    <li className="flex items-start">
                      <span className="bg-forest text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">2</span>
                      <span>Using a compass to find and follow a bearing</span>
                    </li>
                    <li className="flex items-start">
                      <span className="bg-forest text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">3</span>
                      <span>Triangulation to determine your position</span>
                    </li>
                  </ul>
                  
                  <div className="mt-6">
                    <h4 className="font-bold mb-2">Upcoming Workshop:</h4>
                    <p>Map & Compass Basics - Friday, June 7th at 3:30pm in Room 204</p>
                  </div>
                </div>
                
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-xl font-bold mb-4 text-forest">Digital Navigation</h3>
                  <p className="mb-4">
                    Modern GPS tools and smartphone apps can enhance your hiking experience and safety when used properly.
                  </p>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-bold">Recommended Apps:</h4>
                      <ul className="list-disc ml-5 mt-2">
                        <li>AllTrails - Trail maps with reviews</li>
                        <li>Gaia GPS - Advanced navigation</li>
                        <li>Avenza Maps - Offline map storage</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-bold">Important Tips:</h4>
                      <ul className="list-disc ml-5 mt-2">
                        <li>Always bring physical map backups</li>
                        <li>Carry extra batteries or power banks</li>
                        <li>Know how to use your device before heading out</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 bg-forest text-white p-6 rounded-lg">
                <h3 className="text-xl font-bold mb-4">Tutorial Video: Basic Map Reading</h3>
                <div className="aspect-w-16 aspect-h-9 bg-gray-800 rounded">
                  <div className="flex items-center justify-center h-full">
                    <p className="text-center">Video player placeholder - Map reading tutorial</p>
                  </div>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="lnt">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-2xl font-bold mb-4 text-forest">The 7 Principles of Leave No Trace</h3>
                  <p className="mb-4">
                    Leave No Trace is a set of outdoor ethics promoting conservation in the outdoors.
                  </p>
                  <div className="space-y-4">
                    <div className="bg-white p-4 rounded shadow">
                      <h4 className="font-bold text-forest">1. Plan Ahead and Prepare</h4>
                      <p>Know regulations, prepare for weather, schedule to avoid crowds</p>
                    </div>
                    <div className="bg-white p-4 rounded shadow">
                      <h4 className="font-bold text-forest">2. Travel and Camp on Durable Surfaces</h4>
                      <p>Stay on established trails and campsites to minimize impact</p>
                    </div>
                    <div className="bg-white p-4 rounded shadow">
                      <h4 className="font-bold text-forest">3. Dispose of Waste Properly</h4>
                      <p>Pack it in, pack it out. Carry out all trash and leftover food</p>
                    </div>
                    <div className="bg-white p-4 rounded shadow">
                      <h4 className="font-bold text-forest">4. Leave What You Find</h4>
                      <p>Preserve the past, observe but don't take natural objects</p>
                    </div>
                  </div>
                </div>
                
                <div>
                  <img 
                    src="https://images.unsplash.com/photo-1501854140801-50d01698950b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1600&q=80" 
                    alt="Beautiful mountain landscape" 
                    className="rounded-lg shadow-md mb-6 h-64 w-full object-cover"
                  />
                  <div className="space-y-4">
                    <div className="bg-white p-4 rounded shadow">
                      <h4 className="font-bold text-forest">5. Minimize Campfire Impacts</h4>
                      <p>Use established fire rings, keep fires small, burn all wood to ash</p>
                    </div>
                    <div className="bg-white p-4 rounded shadow">
                      <h4 className="font-bold text-forest">6. Respect Wildlife</h4>
                      <p>Observe from a distance, never feed animals, control pets</p>
                    </div>
                    <div className="bg-white p-4 rounded shadow">
                      <h4 className="font-bold text-forest">7. Be Considerate of Other Visitors</h4>
                      <p>Yield to others on the trail, take breaks away from the path</p>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="firstaid">
              <div className="grid md:grid-cols-3 gap-8">
                <Card>
                  <CardHeader>
                    <CardTitle>Basic First Aid Kit</CardTitle>
                    <CardDescription>Essential items for every hiker</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="list-disc ml-5 space-y-2">
                      <li>Adhesive bandages (various sizes)</li>
                      <li>Sterile gauze pads</li>
                      <li>Adhesive tape</li>
                      <li>Antiseptic wipes</li>
                      <li>Tweezers and small scissors</li>
                      <li>Pain relievers (acetaminophen/ibuprofen)</li>
                      <li>Antihistamine for allergic reactions</li>
                      <li>Moleskin for blisters</li>
                      <li>Emergency contact information</li>
                      <li>First aid manual</li>
                    </ul>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle>Common Trail Injuries</CardTitle>
                    <CardDescription>How to handle frequent outdoor issues</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-bold">Blisters</h4>
                      <p className="text-sm">Clean area, apply moleskin around (not on) hot spots, cover with bandage</p>
                    </div>
                    <div>
                      <h4 className="font-bold">Sprains</h4>
                      <p className="text-sm">R.I.C.E: Rest, Ice, Compression, Elevation</p>
                    </div>
                    <div>
                      <h4 className="font-bold">Cuts & Scrapes</h4>
                      <p className="text-sm">Clean with water/antiseptic, cover with sterile bandage</p>
                    </div>
                    <div>
                      <h4 className="font-bold">Insect Stings</h4>
                      <p className="text-sm">Remove stinger if present, clean area, apply cold compress</p>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle>Emergency Procedures</CardTitle>
                    <CardDescription>When things get serious</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-bold">If Someone is Lost</h4>
                      <p className="text-sm">Stay put if you're the one lost. If searching, contact park rangers immediately</p>
                    </div>
                    <div>
                      <h4 className="font-bold">Severe Injuries</h4>
                      <p className="text-sm">Call 911, keep victim warm, monitor breathing/consciousness</p>
                    </div>
                    <div>
                      <h4 className="font-bold">Weather Emergency</h4>
                      <p className="text-sm">Seek appropriate shelter from lightning, flash floods, or extreme heat</p>
                    </div>
                    <div className="bg-forest-light text-forest p-2 rounded mt-4">
                      <p className="text-sm font-bold">Next Workshop:</p>
                      <p className="text-sm">Wilderness First Aid Basics - June 12th at 4:00pm</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
            
            <TabsContent value="backpacking">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-2xl font-bold mb-4 text-forest">Backpacking Essentials</h3>
                  <p className="mb-6">
                    Multi-day adventures require careful planning and the right equipment.
                  </p>
                  
                  <div className="bg-white rounded-lg shadow-md p-6">
                    <h4 className="text-lg font-bold mb-3">The 10 Essentials:</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex items-start">
                        <span className="bg-forest text-white rounded-full w-6 h-6 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0">1</span>
                        <div>
                          <p className="font-medium">Navigation</p>
                          <p className="text-sm">Map, compass, GPS</p>
                        </div>
                      </div>
                      <div className="flex items-start">
                        <span className="bg-forest text-white rounded-full w-6 h-6 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0">2</span>
                        <div>
                          <p className="font-medium">Sun Protection</p>
                          <p className="text-sm">Sunscreen, hat, sunglasses</p>
                        </div>
                      </div>
                      <div className="flex items-start">
                        <span className="bg-forest text-white rounded-full w-6 h-6 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0">3</span>
                        <div>
                          <p className="font-medium">Insulation</p>
                          <p className="text-sm">Extra clothing, layers</p>
                        </div>
                      </div>
                      <div className="flex items-start">
                        <span className="bg-forest text-white rounded-full w-6 h-6 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0">4</span>
                        <div>
                          <p className="font-medium">Illumination</p>
                          <p className="text-sm">Headlamp, flashlight</p>
                        </div>
                      </div>
                      <div className="flex items-start">
                        <span className="bg-forest text-white rounded-full w-6 h-6 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0">5</span>
                        <div>
                          <p className="font-medium">First Aid</p>
                          <p className="text-sm">First aid kit, medications</p>
                        </div>
                      </div>
                      <div className="flex items-start">
                        <span className="bg-forest text-white rounded-full w-6 h-6 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0">6</span>
                        <div>
                          <p className="font-medium">Fire</p>
                          <p className="text-sm">Waterproof matches, lighter</p>
                        </div>
                      </div>
                      <div className="flex items-start">
                        <span className="bg-forest text-white rounded-full w-6 h-6 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0">7</span>
                        <div>
                          <p className="font-medium">Repair Kit</p>
                          <p className="text-sm">Knife, repair tools</p>
                        </div>
                      </div>
                      <div className="flex items-start">
                        <span className="bg-forest text-white rounded-full w-6 h-6 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0">8</span>
                        <div>
                          <p className="font-medium">Nutrition</p>
                          <p className="text-sm">Extra food</p>
                        </div>
                      </div>
                      <div className="flex items-start">
                        <span className="bg-forest text-white rounded-full w-6 h-6 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0">9</span>
                        <div>
                          <p className="font-medium">Hydration</p>
                          <p className="text-sm">Water, filtration</p>
                        </div>
                      </div>
                      <div className="flex items-start">
                        <span className="bg-forest text-white rounded-full w-6 h-6 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0">10</span>
                        <div>
                          <p className="font-medium">Shelter</p>
                          <p className="text-sm">Tent, emergency blanket</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-6">
                  <div className="bg-white rounded-lg shadow-md p-6">
                    <h4 className="text-lg font-bold mb-3 text-forest">Packing Lists by Trip Length:</h4>
                    <div className="space-y-4">
                      <div>
                        <h5 className="font-medium">Day Hike</h5>
                        <p className="text-sm">Water, snacks, first aid kit, sun protection, map</p>
                      </div>
                      <div>
                        <h5 className="font-medium">Overnight (1-2 nights)</h5>
                        <p className="text-sm">Everything above plus: tent, sleeping bag, pad, cooking gear, extra clothes</p>
                      </div>
                      <div>
                        <h5 className="font-medium">Multi-day (3+ nights)</h5>
                        <p className="text-sm">All the above plus: extra food, water filter, weather contingencies</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-white rounded-lg shadow-md p-6">
                    <h4 className="text-lg font-bold mb-3 text-forest">Gear Recommendations:</h4>
                    <h5 className="font-medium">Budget-Friendly Options for Students</h5>
                    <div className="mt-2 space-y-2">
                      <div className="flex items-center">
                        <span className="font-medium w-24">Backpacks:</span>
                        <span className="text-sm">REI Co-op Flash, Osprey Hikelite</span>
                      </div>
                      <div className="flex items-center">
                        <span className="font-medium w-24">Tents:</span>
                        <span className="text-sm">REI Passage, Kelty Discovery</span>
                      </div>
                      <div className="flex items-center">
                        <span className="font-medium w-24">Sleeping Bags:</span>
                        <span className="text-sm">Marmot Trestles, Kelty Cosmic</span>
                      </div>
                    </div>
                    <div className="mt-4">
                      <p className="text-sm">Club members can borrow some gear - ask leadership team!</p>
                    </div>
                  </div>
                  
                  <div className="bg-forest-light text-forest p-4 rounded">
                    <p className="font-bold">Next Workshop:</p>
                    <p>Backpacking Basics - May 25th at 3:30pm in Room 204</p>
                  </div>
                </div>
              </div>
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </section>
  );
};

export default OutdoorSkills;
