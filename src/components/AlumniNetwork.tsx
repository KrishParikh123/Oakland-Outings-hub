
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { User } from 'lucide-react';

const AlumniNetwork: React.FC = () => {
  const alumni = [
    {
      name: "Alex Morgan",
      year: "Class of 2020",
      quote: "The outdoor skills I learned with the club gave me confidence to lead wilderness trips in college.",
      current: "Environmental Science major at UC Berkeley",
      image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80"
    },
    {
      name: "Jamie Chen",
      year: "Class of 2021",
      quote: "My conservation work with the club inspired me to pursue a career in environmental policy.",
      current: "Intern at Save The Redwoods League",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80"
    },
    {
      name: "Marcus Williams",
      year: "Class of 2019",
      quote: "The leadership opportunities prepared me well for college and beyond.",
      current: "Leading outdoor orientation trips at UCLA",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80"
    }
  ];

  const partnerships = [
    {
      name: "Bay Area Wilderness Training",
      description: "Provides outdoor leadership training and gear loans for youth organizations",
      website: "https://www.bawt.org"
    },
    {
      name: "Student Conservation Association",
      description: "Offers conservation internships and trail work opportunities for high school students",
      website: "https://www.thesca.org"
    },
    {
      name: "East Bay Regional Park District",
      description: "Provides educational programs and volunteer opportunities",
      website: "https://www.ebparks.org"
    }
  ];

  return (
    <section id="alumni" className="py-16 bg-earth-light">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-forest mb-4">Alumni & Community Network</h2>
          <div className="w-20 h-1 bg-forest mx-auto mb-6"></div>
          <p className="text-lg max-w-2xl mx-auto">
            Connecting past members and building community partnerships
          </p>
        </div>
        
        <h3 className="text-2xl font-bold mb-8 text-forest">Alumni Stories</h3>
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {alumni.map(person => (
            <Card key={person.name} className="overflow-hidden">
              <div className="h-48 overflow-hidden">
                <img 
                  src={person.image} 
                  alt={person.name} 
                  className="w-full h-full object-cover"
                />
              </div>
              <CardHeader className="pb-2">
                <CardTitle>{person.name}</CardTitle>
                <p className="text-sm text-forest font-medium">{person.year}</p>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="italic text-gray-600">"{person.quote}"</p>
                <p className="text-sm font-medium">Currently: {person.current}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <h3 className="text-2xl font-bold mb-8 text-forest">Community Partnerships</h3>
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {partnerships.map(partner => (
            <Card key={partner.name} className="h-full">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center text-forest">
                  <User className="mr-2 h-5 w-5" />
                  {partner.name}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p>{partner.description}</p>
                <a 
                  href={partner.website} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-forest hover:underline"
                >
                  Visit Website →
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <Card className="bg-white p-6">
          <CardContent className="p-0">
            <h3 className="text-xl font-bold mb-4 text-forest">Stay Connected</h3>
            <p className="mb-6">
              Are you an alumnus of our outdoor program? We'd love to hear where you are now and how 
              your experiences with us have shaped your path. Share your story, mentor current students, 
              or join us for a reunion hike!
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-bold mb-2">For Alumni:</h4>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <span className="bg-forest text-white rounded-full w-5 h-5 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0 text-xs">•</span>
                    <span>Update your contact information</span>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-forest text-white rounded-full w-5 h-5 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0 text-xs">•</span>
                    <span>Share your career path and accomplishments</span>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-forest text-white rounded-full w-5 h-5 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0 text-xs">•</span>
                    <span>Join our annual alumni hike (held each Spring)</span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-2">For Organizations:</h4>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <span className="bg-forest text-white rounded-full w-5 h-5 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0 text-xs">•</span>
                    <span>Propose collaborative conservation projects</span>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-forest text-white rounded-full w-5 h-5 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0 text-xs">•</span>
                    <span>Offer internship or volunteer opportunities</span>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-forest text-white rounded-full w-5 h-5 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0 text-xs">•</span>
                    <span>Provide educational resources for our members</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="mt-6 text-center">
              <Button className="bg-forest hover:bg-forest-dark">
                Connect With Our Network
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default AlumniNetwork;
