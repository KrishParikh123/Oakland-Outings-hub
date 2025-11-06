
import React from 'react';
import { Mountain, TreePine, Backpack, Users } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const Mission: React.FC = () => {
  return (
    <section id="mission" className="py-16 bg-sky-light">
      <div className="section-container">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="section-title">Our Mission</h2>
          <p className="text-lg text-gray-700">
            We combine adventure with conservation stewardship to explore and protect Oakland's natural treasures. Our club fosters environmental awareness through hands-on outdoor experiences.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <Card className="nature-card">
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center">
                <div className="p-3 bg-forest rounded-full mb-4">
                  <Mountain className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">Peak Pursuit Society</h3>
                <p className="text-gray-600">
                  Adventure and goal-oriented exploration of Oakland's highest peaks and stunning viewpoints.
                </p>
              </div>
            </CardContent>
          </Card>
          
          <Card className="nature-card">
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center">
                <div className="p-3 bg-forest rounded-full mb-4">
                  <TreePine className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">Redwood Rangers</h3>
                <p className="text-gray-600">
                  Exploring and protecting the majestic redwood forests that define our local landscape.
                </p>
              </div>
            </CardContent>
          </Card>
          
          <Card className="nature-card">
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center">
                <div className="p-3 bg-forest rounded-full mb-4">
                  <Backpack className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">Eco-Adventurers Guild</h3>
                <p className="text-gray-600">
                  Combining environmental education with fun adventures to foster a sense of community.
                </p>
              </div>
            </CardContent>
          </Card>
          
          <Card className="nature-card">
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center">
                <div className="p-3 bg-forest rounded-full mb-4">
                  <Users className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">Oakland OutBackers</h3>
                <p className="text-gray-600">
                  Embracing our urban roots while exploring the natural wonders of the East Bay.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Mission;
