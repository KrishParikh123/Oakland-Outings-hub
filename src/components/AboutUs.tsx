
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Award, Users } from 'lucide-react';

const leaders = [
  {
    name: "Emma Johnson",
    role: "Club President",
    bio: "Senior with a passion for hiking and conservation. Led 15+ outings since 2023.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80"
  },
  {
    name: "Tyler Williams",
    role: "Trip Coordinator",
    bio: "Junior specializing in trail navigation and outdoor safety.",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80"
  },
  {
    name: "Ms. Rivera",
    role: "Faculty Advisor",
    bio: "Biology teacher with extensive backpacking experience throughout California.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80"
  }
];

const AboutUs: React.FC = () => {
  return (
    <section id="about" className="py-16 bg-sky-light">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-forest mb-4">About Us</h2>
          <div className="w-20 h-1 bg-forest mx-auto mb-8"></div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-10 mb-16 items-center">
          <div>
            <h3 className="text-2xl font-bold mb-4 text-forest">Our Mission & Vision</h3>
            <p className="mb-4">
              Founded in 2023, the Oakland Outings Hub connects Head-Royce students with 
              the natural beauty of the Bay Area through education, adventure, and conservation.
            </p>
            <p className="mb-4">
              We believe in fostering environmental stewardship while building community 
              through shared outdoor experiences. Our outings range from local day hikes to 
              multi-day backpacking trips.
            </p>
            <div className="flex items-center space-x-2 text-forest">
              <Award className="h-5 w-5" />
              <span className="font-medium">Established 2023</span>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-bold mb-4 text-forest flex items-center">
              <Users className="mr-2 h-5 w-5" />
              <span>Our Achievements</span>
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <span className="bg-forest text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">1</span>
                <span>Organized 24+ successful hikes across the East Bay</span>
              </li>
              <li className="flex items-start">
                <span className="bg-forest text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">2</span>
                <span>Removed over 200 lbs of trash from local trails</span>
              </li>
              <li className="flex items-start">
                <span className="bg-forest text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">3</span>
                <span>Partnered with East Bay Regional Parks for trail maintenance</span>
              </li>
              <li className="flex items-start">
                <span className="bg-forest text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">4</span>
                <span>Completed a 3-day backpacking trip in Point Reyes</span>
              </li>
            </ul>
          </div>
        </div>
        
        <h3 className="text-2xl font-bold mb-8 text-center text-forest">Club Leadership</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {leaders.map((leader) => (
            <Card key={leader.name} className="overflow-hidden">
              <div className="h-48 overflow-hidden">
                <img 
                  src={leader.image} 
                  alt={leader.name} 
                  className="w-full h-full object-cover"
                />
              </div>
              <CardHeader className="pb-2">
                <CardTitle>{leader.name}</CardTitle>
                <CardDescription className="text-forest font-medium">
                  {leader.role}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p>{leader.bio}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
