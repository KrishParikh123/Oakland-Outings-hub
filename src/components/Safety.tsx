
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FileText, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Safety: React.FC = () => {
  return (
    <section id="safety" className="py-16 bg-white">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-forest mb-4">Safety & Guidelines</h2>
          <div className="w-20 h-1 bg-forest mx-auto mb-6"></div>
          <p className="text-lg max-w-2xl mx-auto">
            Important information to ensure safe and enjoyable outdoor experiences
          </p>
        </div>
        
        <Tabs defaultValue="rules" className="w-full">
          <TabsList className="grid grid-cols-3 w-full h-auto">
            <TabsTrigger value="rules" className="py-3">
              <FileText className="mr-2 h-4 w-4" />
              Club Rules
            </TabsTrigger>
            <TabsTrigger value="emergency" className="py-3">
              <FileText className="mr-2 h-4 w-4" />
              Emergency Protocols
            </TabsTrigger>
            <TabsTrigger value="gear" className="py-3">
              <FileText className="mr-2 h-4 w-4" />
              Gear Checklists
            </TabsTrigger>
          </TabsList>
          
          <div className="mt-8">
            <TabsContent value="rules">
              <div className="grid md:grid-cols-2 gap-8">
                <Card>
                  <CardHeader className="bg-forest text-white">
                    <CardTitle>Behavior Expectations</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 space-y-4">
                    <div className="space-y-2">
                      <h4 className="font-bold">Group Safety</h4>
                      <ul className="list-disc ml-5">
                        <li>Always hike with at least one partner - never alone</li>
                        <li>Stay with the group; inform leaders if you need to step away</li>
                        <li>Maintain visual or verbal contact with those ahead and behind you</li>
                        <li>No running on trails or climbing unsafe features</li>
                        <li>Listen to and follow all leader instructions promptly</li>
                      </ul>
                    </div>
                    
                    <div className="space-y-2">
                      <h4 className="font-bold">Communication</h4>
                      <ul className="list-disc ml-5">
                        <li>Bring a charged cell phone for emergencies</li>
                        <li>Know who the designated first aid leaders are</li>
                        <li>Use established hand signals on the trail</li>
                        <li>Report hazards or concerns to trip leaders immediately</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="bg-forest text-white">
                    <CardTitle>Inclusivity & Respect</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 space-y-4">
                    <div className="space-y-2">
                      <h4 className="font-bold">Community Values</h4>
                      <ul className="list-disc ml-5">
                        <li>Treat all members with respect and kindness</li>
                        <li>Support hikers of all experience levels and abilities</li>
                        <li>Share knowledge and help others learn</li>
                        <li>Respect cultural and historical significance of lands we visit</li>
                        <li>Create a welcoming environment for everyone</li>
                      </ul>
                    </div>
                    
                    <div className="space-y-2">
                      <h4 className="font-bold">Environmental Respect</h4>
                      <ul className="list-disc ml-5">
                        <li>Follow Leave No Trace principles at all times</li>
                        <li>Stay on designated trails to prevent erosion</li>
                        <li>Respect wildlife by observing from a distance</li>
                        <li>Pack out all trash, including biodegradable items</li>
                        <li>No collecting natural items (flowers, rocks, etc.)</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </div>
              
              <div className="mt-8 bg-sky-light p-6 rounded-lg shadow">
                <h3 className="text-xl font-bold mb-4 text-forest">School Policies</h3>
                <p className="mb-4">
                  All outings are subject to Head-Royce School policies, including:
                </p>
                <ul className="list-disc ml-6 grid md:grid-cols-2 gap-x-8 gap-y-2">
                  <li>Student Code of Conduct applies on all trips</li>
                  <li>Parental permission required for all off-campus activities</li>
                  <li>Zero tolerance for alcohol, drugs, or tobacco products</li>
                  <li>All drivers must be pre-approved by school administration</li>
                  <li>Electronic devices should be used minimally during outings</li>
                  <li>Photos must respect privacy; get permission before posting</li>
                  <li>Students must return completed health forms before trips</li>
                  <li>Any safety incidents will be reported to school administration</li>
                </ul>
              </div>
            </TabsContent>
            
            <TabsContent value="emergency">
              <div className="bg-forest-light p-6 rounded-lg mb-8">
                <h3 className="text-xl font-bold mb-4 text-forest">Emergency Contacts</h3>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-white p-4 rounded shadow">
                    <h4 className="font-bold text-forest">Emergency Services</h4>
                    <p className="font-bold text-xl mb-2">Call 911</p>
                    <p className="text-sm">For life-threatening emergencies, serious injuries, or lost hikers</p>
                  </div>
                  <div className="bg-white p-4 rounded shadow">
                    <h4 className="font-bold text-forest">Trip Leaders</h4>
                    <p className="font-bold mb-2">Primary: (510) 555-0123</p>
                    <p className="text-sm">Ms. Rivera & Student Leaders - On-site assistance and guidance</p>
                  </div>
                  <div className="bg-white p-4 rounded shadow">
                    <h4 className="font-bold text-forest">School Emergency Line</h4>
                    <p className="font-bold mb-2">(510) 555-0145</p>
                    <p className="text-sm">24-hour emergency contact for all school activities</p>
                  </div>
                </div>
              </div>
              
              <h3 className="text-2xl font-bold mb-6 text-forest">Emergency Protocols</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <Card className="mb-6">
                    <CardHeader className="bg-red-100 text-red-800">
                      <CardTitle className="text-red-800">If Someone is Injured</CardTitle>
                    </CardHeader>
                    <CardContent className="p-6 space-y-3">
                      <ol className="list-decimal ml-5">
                        <li>Stay calm and assess the situation</li>
                        <li>Alert the nearest trip leader</li>
                        <li>For serious injuries, designate someone to call 911</li>
                        <li>Provide first aid if trained and it's safe to do so</li>
                        <li>Do not move someone with potential neck/back injuries</li>
                        <li>Send two people for help if no cell service available</li>
                        <li>Keep the injured person comfortable and reassured</li>
                        <li>Document the incident for school records</li>
                      </ol>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardHeader className="bg-yellow-100 text-yellow-800">
                      <CardTitle className="text-yellow-800">If Someone is Lost</CardTitle>
                    </CardHeader>
                    <CardContent className="p-6 space-y-3">
                      <p className="font-bold mb-2">If YOU are lost:</p>
                      <ol className="list-decimal ml-5 mb-4">
                        <li>Stop walking immediately - STAY PUT</li>
                        <li>Use your whistle: 3 short blasts = emergency</li>
                        <li>Call trip leaders or 911 if you have cell service</li>
                        <li>Conserve phone battery</li>
                        <li>Find a safe, open area if possible</li>
                        <li>Stay warm and hydrated while waiting for help</li>
                      </ol>
                      
                      <p className="font-bold mb-2">If someone in your group is missing:</p>
                      <ol className="list-decimal ml-5">
                        <li>Notify trip leaders immediately</li>
                        <li>Note where/when they were last seen</li>
                        <li>Leaders will organize a search or contact authorities</li>
                        <li>Remaining group should stay together</li>
                      </ol>
                    </CardContent>
                  </Card>
                </div>
                
                <div>
                  <Card className="mb-6">
                    <CardHeader className="bg-blue-100 text-blue-800">
                      <CardTitle className="text-blue-800">Weather Emergencies</CardTitle>
                    </CardHeader>
                    <CardContent className="p-6 space-y-3">
                      <div className="mb-4">
                        <h4 className="font-bold">Lightning</h4>
                        <ul className="list-disc ml-5">
                          <li>Avoid open areas, ridgelines, and tall isolated trees</li>
                          <li>Seek shelter in a building or car if possible</li>
                          <li>If caught in the open, squat low with feet together</li>
                          <li>Stay away from water and metal objects</li>
                        </ul>
                      </div>
                      
                      <div className="mb-4">
                        <h4 className="font-bold">Flash Floods</h4>
                        <ul className="list-disc ml-5">
                          <li>Move to higher ground immediately</li>
                          <li>Never attempt to cross flooding streams</li>
                          <li>Avoid narrow canyons during rain</li>
                        </ul>
                      </div>
                      
                      <div>
                        <h4 className="font-bold">Extreme Heat</h4>
                        <ul className="list-disc ml-5">
                          <li>Find shade and rest frequently</li>
                          <li>Drink water continuously</li>
                          <li>Watch for signs of heat exhaustion in yourself and others</li>
                          <li>Apply cool water to neck, armpits, and groin if overheating</li>
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardHeader className="bg-green-100 text-green-800">
                      <CardTitle className="text-green-800">Wildlife Encounters</CardTitle>
                    </CardHeader>
                    <CardContent className="p-6 space-y-3">
                      <div className="mb-4">
                        <h4 className="font-bold">Mountain Lions</h4>
                        <ul className="list-disc ml-5">
                          <li>Make yourself appear larger by raising arms</li>
                          <li>Make noise, speak firmly, throw objects if needed</li>
                          <li>Never run - this may trigger predatory instinct</li>
                          <li>Back away slowly while facing the animal</li>
                          <li>If attacked, fight back vigorously</li>
                        </ul>
                      </div>
                      
                      <div>
                        <h4 className="font-bold">Snakes</h4>
                        <ul className="list-disc ml-5">
                          <li>Watch where you step and place hands</li>
                          <li>Back away slowly if you encounter a snake</li>
                          <li>If bitten, keep calm and seek medical help immediately</li>
                          <li>Do not attempt to catch or kill the snake</li>
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="gear">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card>
                  <CardHeader className="bg-forest text-white">
                    <CardTitle>Essential Day Hike Checklist</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <ul className="space-y-2">
                      <li className="flex items-start">
                        <span className="bg-forest text-white rounded-full w-5 h-5 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0 text-xs">✓</span>
                        <span><span className="font-bold">Backpack</span>: 15-25 liter capacity</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-forest text-white rounded-full w-5 h-5 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0 text-xs">✓</span>
                        <span><span className="font-bold">Water</span>: At least 2 liters for most hikes</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-forest text-white rounded-full w-5 h-5 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0 text-xs">✓</span>
                        <span><span className="font-bold">Food</span>: Lunch plus energy-rich snacks</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-forest text-white rounded-full w-5 h-5 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0 text-xs">✓</span>
                        <span><span className="font-bold">Navigation</span>: Map, compass, and/or GPS</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-forest text-white rounded-full w-5 h-5 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0 text-xs">✓</span>
                        <span><span className="font-bold">Sun protection</span>: Hat, sunglasses, sunscreen</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-forest text-white rounded-full w-5 h-5 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0 text-xs">✓</span>
                        <span><span className="font-bold">First aid kit</span>: Personal basics</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-forest text-white rounded-full w-5 h-5 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0 text-xs">✓</span>
                        <span><span className="font-bold">Footwear</span>: Trail shoes or hiking boots</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-forest text-white rounded-full w-5 h-5 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0 text-xs">✓</span>
                        <span><span className="font-bold">Clothing</span>: Weather-appropriate layers</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-forest text-white rounded-full w-5 h-5 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0 text-xs">✓</span>
                        <span><span className="font-bold">Rain gear</span>: Jacket/poncho if forecasted</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-forest text-white rounded-full w-5 h-5 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0 text-xs">✓</span>
                        <span><span className="font-bold">Phone</span>: Fully charged + emergency contacts</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-forest text-white rounded-full w-5 h-5 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0 text-xs">✓</span>
                        <span><span className="font-bold">Whistle</span>: For emergency signaling</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-forest text-white rounded-full w-5 h-5 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0 text-xs">✓</span>
                        <span><span className="font-bold">Personal medications</span>: As needed</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="bg-forest text-white">
                    <CardTitle>Overnight Trip Additions</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <p className="mb-4 italic">Include everything from the Day Hike list, plus:</p>
                    <ul className="space-y-2">
                      <li className="flex items-start">
                        <span className="bg-forest text-white rounded-full w-5 h-5 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0 text-xs">✓</span>
                        <span><span className="font-bold">Larger backpack</span>: 45-65 liter capacity</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-forest text-white rounded-full w-5 h-5 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0 text-xs">✓</span>
                        <span><span className="font-bold">Tent</span>: With rainfly and footprint</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-forest text-white rounded-full w-5 h-5 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0 text-xs">✓</span>
                        <span><span className="font-bold">Sleeping bag</span>: Appropriate for season</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-forest text-white rounded-full w-5 h-5 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0 text-xs">✓</span>
                        <span><span className="font-bold">Sleeping pad</span>: For insulation and comfort</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-forest text-white rounded-full w-5 h-5 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0 text-xs">✓</span>
                        <span><span className="font-bold">Cooking system</span>: Stove, fuel, pot/pan</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-forest text-white rounded-full w-5 h-5 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0 text-xs">✓</span>
                        <span><span className="font-bold">Food</span>: All meals plus extra day's worth</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-forest text-white rounded-full w-5 h-5 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0 text-xs">✓</span>
                        <span><span className="font-bold">Water filter/purifier</span>: For refilling bottles</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-forest text-white rounded-full w-5 h-5 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0 text-xs">✓</span>
                        <span><span className="font-bold">Headlamp</span>: With extra batteries</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-forest text-white rounded-full w-5 h-5 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0 text-xs">✓</span>
                        <span><span className="font-bold">Extra clothing</span>: Include warm layer for night</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-forest text-white rounded-full w-5 h-5 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0 text-xs">✓</span>
                        <span><span className="font-bold">Toiletries</span>: Biodegradable soap, toothbrush</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-forest text-white rounded-full w-5 h-5 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0 text-xs">✓</span>
                        <span><span className="font-bold">Trowel</span>: For digging catholes</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-forest text-white rounded-full w-5 h-5 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0 text-xs">✓</span>
                        <span><span className="font-bold">Trash bags</span>: For packing out all waste</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="bg-forest text-white">
                    <CardTitle>Seasonal Considerations</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="mb-4">
                      <h4 className="font-bold">Summer (June-August)</h4>
                      <ul className="list-disc ml-5 text-sm">
                        <li>Extra water (3+ liters on hot days)</li>
                        <li>Electrolyte supplements</li>
                        <li>Sun protection (higher SPF)</li>
                        <li>Light, breathable clothing</li>
                        <li>Insect repellent</li>
                        <li>Bandana/buff for cooling</li>
                      </ul>
                    </div>
                    
                    <div className="mb-4">
                      <h4 className="font-bold">Fall (September-November)</h4>
                      <ul className="list-disc ml-5 text-sm">
                        <li>Additional warm layer</li>
                        <li>Light gloves</li>
                        <li>Rain gear (more likely)</li>
                        <li>Waterproof boots</li>
                        <li>Extra dry socks</li>
                      </ul>
                    </div>
                    
                    <div className="mb-4">
                      <h4 className="font-bold">Winter (December-February)</h4>
                      <ul className="list-disc ml-5 text-sm">
                        <li>Warm hat/beanie</li>
                        <li>Insulated gloves</li>
                        <li>Base layers (thermal underwear)</li>
                        <li>Waterproof outer layer</li>
                        <li>Hot beverage in thermos</li>
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-bold">Spring (March-May)</h4>
                      <ul className="list-disc ml-5 text-sm">
                        <li>Layered clothing (variable weather)</li>
                        <li>Rain gear</li>
                        <li>Waterproof boots (muddy trails)</li>
                        <li>Allergy medications if needed</li>
                        <li>Gaiters for wet grass/mud</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </div>
              
              <div className="mt-8 bg-white p-6 rounded-lg shadow border border-gray-200">
                <h3 className="text-xl font-bold mb-4 text-forest">Downloadable Checklists</h3>
                <p className="mb-6">
                  Click to download printable versions of our gear checklists:
                </p>
                <div className="flex flex-wrap gap-4">
                  <Button className="bg-forest hover:bg-forest-dark flex items-center">
                    <FileText className="mr-2 h-4 w-4" />
                    Day Hike Checklist (PDF)
                  </Button>
                  <Button className="bg-forest hover:bg-forest-dark flex items-center">
                    <FileText className="mr-2 h-4 w-4" />
                    Overnight Trip Checklist (PDF)
                  </Button>
                  <Button className="bg-forest hover:bg-forest-dark flex items-center">
                    <FileText className="mr-2 h-4 w-4" />
                    Group Equipment List (PDF)
                  </Button>
                </div>
              </div>
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </section>
  );
};

export default Safety;
