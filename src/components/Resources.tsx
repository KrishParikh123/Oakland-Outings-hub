
import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, Link, FileText } from 'lucide-react';

const Resources: React.FC = () => {
  return (
    <section id="resources" className="py-16 bg-sky-light">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-forest mb-4">Resources & Links</h2>
          <div className="w-20 h-1 bg-forest mx-auto mb-6"></div>
          <p className="text-lg max-w-2xl mx-auto">
            Helpful tools and information for your outdoor adventures
          </p>
        </div>
        
        <Tabs defaultValue="gear" className="w-full">
          <TabsList className="grid grid-cols-3 w-full h-auto mb-8">
            <TabsTrigger value="gear" className="py-3">
              <BookOpen className="mr-2 h-4 w-4" />
              Recommended Gear
            </TabsTrigger>
            <TabsTrigger value="books" className="py-3">
              <FileText className="mr-2 h-4 w-4" />
              Books & Guides
            </TabsTrigger>
            <TabsTrigger value="links" className="py-3">
              <Link className="mr-2 h-4 w-4" />
              Useful Links
            </TabsTrigger>
          </TabsList>
          
          <div>
            <TabsContent value="gear">
              <div className="grid md:grid-cols-3 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-forest">Day Hiking Essentials</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-bold">Backpacks</h4>
                      <ul className="list-disc ml-5 space-y-1 text-sm">
                        <li>Budget: REI Flash 18 ($40)</li>
                        <li>Mid-range: Osprey Talon 22 ($130)</li>
                        <li>Premium: Deuter Speed Lite 24 ($115)</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-bold">Footwear</h4>
                      <ul className="list-disc ml-5 space-y-1 text-sm">
                        <li>Budget: Columbia Newton Ridge ($80)</li>
                        <li>Mid-range: Merrell Moab 2 ($110)</li>
                        <li>Premium: Salomon X Ultra 4 ($150)</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-bold">Water Bottles</h4>
                      <ul className="list-disc ml-5 space-y-1 text-sm">
                        <li>Budget: Nalgene Wide Mouth ($15)</li>
                        <li>Mid-range: Hydro Flask Standard ($35)</li>
                        <li>Premium: YETI Rambler ($30)</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle className="text-forest">Overnight Gear</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-bold">Tents</h4>
                      <ul className="list-disc ml-5 space-y-1 text-sm">
                        <li>Budget: REI Passage 2 ($159)</li>
                        <li>Mid-range: North Face Stormbreak 2 ($199)</li>
                        <li>Premium: MSR Hubba Hubba NX ($450)</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-bold">Sleeping Bags</h4>
                      <ul className="list-disc ml-5 space-y-1 text-sm">
                        <li>Budget: Kelty Cosmic 20 ($170)</li>
                        <li>Mid-range: REI Magma 15 ($399)</li>
                        <li>Premium: Marmot Trestles Elite ($199)</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-bold">Sleeping Pads</h4>
                      <ul className="list-disc ml-5 space-y-1 text-sm">
                        <li>Budget: Thermarest Z Lite Sol ($45)</li>
                        <li>Mid-range: REI Flash Pad ($100)</li>
                        <li>Premium: Nemo Tensor ($190)</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle className="text-forest">Clothing & Accessories</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-bold">Outer Layers</h4>
                      <ul className="list-disc ml-5 space-y-1 text-sm">
                        <li>Budget: Columbia Watertight II Jacket ($60)</li>
                        <li>Mid-range: Patagonia Torrentshell ($149)</li>
                        <li>Premium: Arc'teryx Beta AR ($599)</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-bold">Navigation</h4>
                      <ul className="list-disc ml-5 space-y-1 text-sm">
                        <li>Budget: Silva Starter Compass ($15)</li>
                        <li>Mid-range: Suunto MC-2 Compass ($40)</li>
                        <li>Premium: Garmin eTrex 32x GPS ($300)</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-bold">First Aid</h4>
                      <ul className="list-disc ml-5 space-y-1 text-sm">
                        <li>Budget: Adventure Medical .5 ($19)</li>
                        <li>Mid-range: REI Backpacker Kit ($30)</li>
                        <li>Premium: NOLS Med Kit 4.0 ($80)</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </div>
              
              <div className="mt-8 bg-white p-6 rounded-lg shadow">
                <h3 className="text-xl font-bold mb-4 text-forest">Gear Borrowing Program</h3>
                <p className="mb-4">
                  Don't have the gear you need? Club members can borrow essential equipment for outings! 
                  We have backpacks, tents, sleeping bags, and other items available.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                  <p className="font-medium">Contact the club leadership to check availability.</p>
                  <Button className="bg-forest hover:bg-forest-dark whitespace-nowrap">
                    Check Gear Inventory
                  </Button>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="books">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-2xl font-bold mb-6 text-forest">Field Guides & Maps</h3>
                  <div className="space-y-6">
                    <Card className="flex overflow-hidden h-36">
                      <div className="w-1/4 bg-sky-dark flex items-center justify-center">
                        <BookOpen className="text-white h-8 w-8" />
                      </div>
                      <CardContent className="w-3/4 p-4">
                        <h4 className="font-bold">East Bay Trails by David Weintraub</h4>
                        <p className="text-sm mt-1 mb-2">Comprehensive guide to hiking trails in the East Bay with detailed maps and descriptions.</p>
                        <a href="#" className="text-forest text-sm hover:underline">View on Amazon</a>
                      </CardContent>
                    </Card>
                    
                    <Card className="flex overflow-hidden h-36">
                      <div className="w-1/4 bg-forest flex items-center justify-center">
                        <BookOpen className="text-white h-8 w-8" />
                      </div>
                      <CardContent className="w-3/4 p-4">
                        <h4 className="font-bold">California Plants: A Guide to Our Iconic Flora</h4>
                        <p className="text-sm mt-1 mb-2">Beautiful photography and information on California's native plants.</p>
                        <a href="#" className="text-forest text-sm hover:underline">View on Amazon</a>
                      </CardContent>
                    </Card>
                    
                    <Card className="flex overflow-hidden h-36">
                      <div className="w-1/4 bg-earth flex items-center justify-center">
                        <BookOpen className="text-white h-8 w-8" />
                      </div>
                      <CardContent className="w-3/4 p-4">
                        <h4 className="font-bold">National Geographic California Recreation Atlas</h4>
                        <p className="text-sm mt-1 mb-2">Detailed topographic maps of California's parks and wilderness areas.</p>
                        <a href="#" className="text-forest text-sm hover:underline">View on Amazon</a>
                      </CardContent>
                    </Card>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-2xl font-bold mb-6 text-forest">Skills & Education</h3>
                  <div className="space-y-6">
                    <Card className="flex overflow-hidden h-36">
                      <div className="w-1/4 bg-forest-light flex items-center justify-center">
                        <BookOpen className="text-forest h-8 w-8" />
                      </div>
                      <CardContent className="w-3/4 p-4">
                        <h4 className="font-bold">The Ultimate Hiker's Gear Guide by Andrew Skurka</h4>
                        <p className="text-sm mt-1 mb-2">Tools and techniques for hitting the trail from a long-distance hiking expert.</p>
                        <a href="#" className="text-forest text-sm hover:underline">View on Amazon</a>
                      </CardContent>
                    </Card>
                    
                    <Card className="flex overflow-hidden h-36">
                      <div className="w-1/4 bg-forest-light flex items-center justify-center">
                        <BookOpen className="text-forest h-8 w-8" />
                      </div>
                      <CardContent className="w-3/4 p-4">
                        <h4 className="font-bold">Leave No Trace: A Guide to the New Wilderness Etiquette</h4>
                        <p className="text-sm mt-1 mb-2">Essential reading on minimal-impact outdoor ethics.</p>
                        <a href="#" className="text-forest text-sm hover:underline">View on Amazon</a>
                      </CardContent>
                    </Card>
                    
                    <Card className="flex overflow-hidden h-36">
                      <div className="w-1/4 bg-forest-light flex items-center justify-center">
                        <BookOpen className="text-forest h-8 w-8" />
                      </div>
                      <CardContent className="w-3/4 p-4">
                        <h4 className="font-bold">Be Expert with Map and Compass</h4>
                        <p className="text-sm mt-1 mb-2">The complete guide to map and compass navigation for hikers.</p>
                        <a href="#" className="text-forest text-sm hover:underline">View on Amazon</a>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 bg-white p-6 rounded-lg shadow">
                <h3 className="text-xl font-bold mb-4 text-forest">Club Library</h3>
                <p className="mb-4">
                  The club maintains a small library of hiking guides, field guides, and outdoor skills books 
                  that members can borrow. Look for the bookshelf in Room 204 during meeting times.
                </p>
                <Button className="bg-forest hover:bg-forest-dark">
                  View Library Catalog
                </Button>
              </div>
            </TabsContent>
            
            <TabsContent value="links">
              <div className="grid md:grid-cols-3 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-forest">Park Websites</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <a href="https://www.ebparks.org/" target="_blank" rel="noopener noreferrer" className="flex items-center text-forest hover:underline">
                      <Link className="h-4 w-4 mr-2" />
                      East Bay Regional Parks
                    </a>
                    <a href="https://www.parks.ca.gov/" target="_blank" rel="noopener noreferrer" className="flex items-center text-forest hover:underline">
                      <Link className="h-4 w-4 mr-2" />
                      California State Parks
                    </a>
                    <a href="https://www.nps.gov/index.htm" target="_blank" rel="noopener noreferrer" className="flex items-center text-forest hover:underline">
                      <Link className="h-4 w-4 mr-2" />
                      National Park Service
                    </a>
                    <a href="https://www.fs.usda.gov/" target="_blank" rel="noopener noreferrer" className="flex items-center text-forest hover:underline">
                      <Link className="h-4 w-4 mr-2" />
                      US Forest Service
                    </a>
                    <a href="https://www.oaklandca.gov/departments/department-of-parks-recreation-and-youth-development" target="_blank" rel="noopener noreferrer" className="flex items-center text-forest hover:underline">
                      <Link className="h-4 w-4 mr-2" />
                      Oakland Parks & Recreation
                    </a>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle className="text-forest">Planning Tools</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <a href="https://www.alltrails.com/" target="_blank" rel="noopener noreferrer" className="flex items-center text-forest hover:underline">
                      <Link className="h-4 w-4 mr-2" />
                      AllTrails
                    </a>
                    <a href="https://www.gaiagps.com/" target="_blank" rel="noopener noreferrer" className="flex items-center text-forest hover:underline">
                      <Link className="h-4 w-4 mr-2" />
                      Gaia GPS
                    </a>
                    <a href="https://caltopo.com/" target="_blank" rel="noopener noreferrer" className="flex items-center text-forest hover:underline">
                      <Link className="h-4 w-4 mr-2" />
                      CalTopo
                    </a>
                    <a href="https://www.recreation.gov/" target="_blank" rel="noopener noreferrer" className="flex items-center text-forest hover:underline">
                      <Link className="h-4 w-4 mr-2" />
                      Recreation.gov (Permits & Reservations)
                    </a>
                    <a href="https://www.weather.gov/" target="_blank" rel="noopener noreferrer" className="flex items-center text-forest hover:underline">
                      <Link className="h-4 w-4 mr-2" />
                      NOAA Weather Service
                    </a>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle className="text-forest">Conservation & Education</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <a href="https://lnt.org/" target="_blank" rel="noopener noreferrer" className="flex items-center text-forest hover:underline">
                      <Link className="h-4 w-4 mr-2" />
                      Leave No Trace Center
                    </a>
                    <a href="https://www.savetheredwoods.org/" target="_blank" rel="noopener noreferrer" className="flex items-center text-forest hover:underline">
                      <Link className="h-4 w-4 mr-2" />
                      Save the Redwoods League
                    </a>
                    <a href="https://sierraclub.org/" target="_blank" rel="noopener noreferrer" className="flex items-center text-forest hover:underline">
                      <Link className="h-4 w-4 mr-2" />
                      Sierra Club
                    </a>
                    <a href="https://www.rei.com/learn" target="_blank" rel="noopener noreferrer" className="flex items-center text-forest hover:underline">
                      <Link className="h-4 w-4 mr-2" />
                      REI Co-op Expert Advice
                    </a>
                    <a href="https://www.nols.edu/en/" target="_blank" rel="noopener noreferrer" className="flex items-center text-forest hover:underline">
                      <Link className="h-4 w-4 mr-2" />
                      NOLS (Wilderness Education)
                    </a>
                  </CardContent>
                </Card>
              </div>
              
              <div className="mt-8 bg-white p-6 rounded-lg shadow">
                <h3 className="text-xl font-bold mb-4 text-forest">Recommended Mobile Apps</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-bold">Navigation</h4>
                    <ul className="list-disc ml-5 mt-2 space-y-1">
                      <li>AllTrails - Trail maps and reviews</li>
                      <li>Gaia GPS - Advanced navigation and offline maps</li>
                      <li>Avenza Maps - PDF map viewer with GPS positioning</li>
                      <li>PeakFinder - Mountain identification tool</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold">Safety & Education</h4>
                    <ul className="list-disc ml-5 mt-2 space-y-1">
                      <li>First Aid by American Red Cross - Emergency guides</li>
                      <li>Seek by iNaturalist - Plant and animal identification</li>
                      <li>Weather Underground - Detailed weather forecasts</li>
                      <li>SunriseSunset - Plan around daylight hours</li>
                    </ul>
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

export default Resources;
