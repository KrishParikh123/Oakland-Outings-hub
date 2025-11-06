
import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { TreePine } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Conservation: React.FC = () => {
  return (
    <section id="conservation" className="py-16 bg-earth-light">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-forest mb-4">Conservation & Stewardship</h2>
          <div className="w-20 h-1 bg-forest mx-auto mb-6"></div>
          <p className="text-lg max-w-2xl mx-auto">
            Protecting and preserving the natural spaces we love through education and action
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div>
            <h3 className="text-2xl font-bold mb-4 text-forest">Trail Clean-Up Initiatives</h3>
            <p className="mb-4">
              Our club organizes regular trail maintenance and clean-up events in partnership with local parks and conservation organizations.
            </p>
            
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h4 className="font-bold mb-3">Recent Projects:</h4>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="bg-forest text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">•</span>
                  <div>
                    <span className="font-medium">April 2024:</span>
                    <span className="ml-2">Redwood Regional Park trail maintenance</span>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="bg-forest text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">•</span>
                  <div>
                    <span className="font-medium">February 2024:</span>
                    <span className="ml-2">Joaquin Miller Park invasive species removal</span>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="bg-forest text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">•</span>
                  <div>
                    <span className="font-medium">November 2023:</span>
                    <span className="ml-2">Sibley Volcanic Preserve clean-up day</span>
                  </div>
                </li>
              </ul>
            </div>
            
            <div className="bg-forest text-white rounded-lg p-6">
              <h4 className="font-bold text-xl mb-3">Upcoming Opportunity:</h4>
              <p className="mb-4">Join us for our next trail clean-up event at Redwood Regional Park on June 15th, 2024. All materials provided!</p>
              <Button variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-forest">
                Sign Up Now
              </Button>
            </div>
          </div>
          
          <div>
            <h3 className="text-2xl font-bold mb-4 text-forest">Our Conservation Partners</h3>
            <p className="mb-6">
              We work with several local and national organizations to support conservation efforts in the Bay Area.
            </p>
            
            <div className="grid grid-cols-2 gap-4 mb-8">
              <Card className="p-4 flex items-center">
                <CardContent className="p-0 flex flex-col items-center">
                  <TreePine className="h-10 w-10 text-forest mb-2" />
                  <h5 className="font-bold text-center">Save The Redwoods League</h5>
                </CardContent>
              </Card>
              <Card className="p-4 flex items-center">
                <CardContent className="p-0 flex flex-col items-center">
                  <TreePine className="h-10 w-10 text-forest mb-2" />
                  <h5 className="font-bold text-center">East Bay Regional Parks</h5>
                </CardContent>
              </Card>
              <Card className="p-4 flex items-center">
                <CardContent className="p-0 flex flex-col items-center">
                  <TreePine className="h-10 w-10 text-forest mb-2" />
                  <h5 className="font-bold text-center">California State Parks Foundation</h5>
                </CardContent>
              </Card>
              <Card className="p-4 flex items-center">
                <CardContent className="p-0 flex flex-col items-center">
                  <TreePine className="h-10 w-10 text-forest mb-2" />
                  <h5 className="font-bold text-center">Sierra Club</h5>
                </CardContent>
              </Card>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6">
              <h4 className="font-bold mb-4 text-forest">Eco-Tips: Reducing Your Outdoor Impact</h4>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="bg-forest text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">1</span>
                  <span>Use reusable water bottles and food containers</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-forest text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">2</span>
                  <span>Choose biodegradable soap and sunscreen</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-forest text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">3</span>
                  <span>Repair gear instead of replacing when possible</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-forest text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">4</span>
                  <span>Pack out all trash, including fruit peels</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-forest text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">5</span>
                  <span>Stay on established trails to protect vegetation</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="text-center">
          <Button size="lg" className="bg-forest hover:bg-forest-dark">
            Get Involved in Conservation
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Conservation;
