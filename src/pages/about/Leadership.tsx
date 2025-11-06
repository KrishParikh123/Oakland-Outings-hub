
import React from 'react';
import PageLayout from '@/components/PageLayout';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TreePine, Mail, Calendar, MapPin, Compass, Users, Book, Camera, Award } from 'lucide-react';

const Leadership = () => {
  const leadershipTeam = [
    {
      name: "Krish Parikh",
      email: "krishp2027@headroyce.org",
      image: "https://bbk12e1-cdn.myschoolcdn.com/ftpimages/1761/user/large_user_4730805_852.jpg?crop=0,0,100%,75%&resize=200,200",
      role: "Co-President",
      responsibilities: [
        "Overall club coordination",
        "Trip planning and logistics",
        "Environmental advocacy initiatives"
      ],
      bio: "As Co-President, Krish oversees club operations and coordinates with school administration. He specializes in planning challenging hikes and environmental conservation projects throughout the East Bay."
    },
    {
      name: "Bryson Davis",
      email: "brysond2027@headroyce.org",
      image: "https://bbk12e1-cdn.myschoolcdn.com/ftpimages/1761/user/large_user_4730452_338.jpg?crop=0,0,100%,80%&resize=200,200",
      role: "Co-President & Outreach Coordinator",
      responsibilities: [
        "Community partnerships",
        "Social media management",
        "Membership recruitment"
      ],
      bio: "Bryson leads our outreach efforts, building partnerships with local conservation groups and managing our social media presence. He's passionate about making outdoor adventures accessible to all students."
    },
    {
      name: "Gus Jenkins",
      email: "augustusj2027@headroyce.org",
      image: "https://bbk12e1-cdn.myschoolcdn.com/ftpimages/1761/user/large_user_4730649_391.jpg?crop=0,0,100%,75%&resize=200,200",
      role: "Co-President & Trip Coordinator",
      responsibilities: [
        "Safety protocols",
        "Equipment management",
        "Trip documentation"
      ],
      bio: "Gus ensures all our adventures are safe and well-documented. He manages our equipment inventory and creates detailed trail guides for each outing. His photography skills help capture the beauty of our trips."
    },
    {
      name: "Faculty Advisor",
      email: "advisor@headroyce.org",
      image: "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png",
      role: "Faculty Advisor",
      responsibilities: [
        "Administrative oversight",
        "Safety supervision",
        "Educational guidance"
      ],
      bio: "Our faculty advisor position is currently open. The advisor will provide guidance, ensure compliance with school policies, and help connect our outdoor activities with academic learning objectives."
    }
  ];

  const roleDescriptions = {
    president: "Our Co-Presidents work together to lead the club, with each focusing on different aspects of our mission. They coordinate with school administration, plan trips, manage budgets, and ensure our activities align with our environmental and educational goals.",
    outreach: "The Outreach Coordinator builds relationships with local environmental organizations, manages our social media presence, and recruits new members. This role is crucial for expanding our impact beyond campus.",
    trip: "The Trip Coordinator researches hiking locations, creates detailed itineraries, manages equipment, and ensures all safety protocols are followed. They also document our adventures through photography and trip reports.",
    advisor: "Our Faculty Advisor provides guidance, ensures compliance with school policies, and helps connect our outdoor activities with academic learning objectives. They supervise trips and help secure resources for the club."
  };

  return (
    <PageLayout
      title="Our Leadership Team"
      subtitle="Meet the students and faculty who make our adventures possible"
      backgroundImage="https://images.unsplash.com/photo-1528834342297-fdefb9a5a92d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80"
    >
      <section className="py-16">
        <div className="section-container">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-forest mb-4">Leadership Team</h2>
            <p className="text-lg text-gray-600">
              Our student leaders work collaboratively to plan adventures, coordinate conservation efforts, and build a community of outdoor enthusiasts at Head-Royce School.
            </p>
          </div>
          
          <Tabs defaultValue="team" className="w-full mb-12">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-2">
              <TabsTrigger value="team">Meet the Team</TabsTrigger>
              <TabsTrigger value="roles">Leadership Roles</TabsTrigger>
            </TabsList>
            
            <TabsContent value="team" className="mt-8">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {leadershipTeam.slice(0, 3).map((leader, index) => (
                  <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="aspect-square overflow-hidden">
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
                    <CardContent className="space-y-4">
                      <p className="text-sm text-gray-600">{leader.bio}</p>
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold">Responsibilities:</h4>
                        <ul className="text-sm text-gray-600 space-y-1">
                          {leader.responsibilities.map((resp, i) => (
                            <li key={i} className="flex items-start">
                              <span className="text-forest mr-2">•</span>
                              {resp}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                    <CardFooter>
                      <a 
                        href={`mailto:${leader.email}`} 
                        className="flex items-center text-sm text-forest hover:underline"
                      >
                        <Mail className="h-4 w-4 mr-1" />
                        {leader.email}
                      </a>
                    </CardFooter>
                  </Card>
                ))}
              </div>
              
              <div className="mt-12">
                <h3 className="text-2xl font-bold text-forest mb-6">Faculty Support</h3>
                <Card className="max-w-md mx-auto overflow-hidden border-dashed border-2 border-gray-300 bg-gray-50">
                  <div className="aspect-video flex items-center justify-center bg-gray-100">
                    <Users className="h-16 w-16 text-gray-300" />
                  </div>
                  <CardHeader>
                    <CardTitle>Faculty Advisor</CardTitle>
                    <CardDescription>Position Open</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">
                      We're currently seeking a faculty advisor to provide guidance and support for our club activities. The advisor will help connect our outdoor adventures with academic learning and ensure compliance with school policies.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
            
            <TabsContent value="roles" className="mt-8">
              <div className="grid md:grid-cols-2 gap-8">
                <Card>
                  <CardHeader className="bg-forest/10">
                    <div className="flex items-center">
                      <TreePine className="h-6 w-6 text-forest mr-2" />
                      <CardTitle className="text-xl">Co-Presidents</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <p className="text-gray-600 mb-4">{roleDescriptions.president}</p>
                    <div className="space-y-2">
                      <h4 className="font-semibold">Key Responsibilities:</h4>
                      <ul className="text-sm text-gray-600 space-y-1">
                        <li className="flex items-start">
                          <span className="text-forest mr-2">•</span>
                          Club leadership and vision
                        </li>
                        <li className="flex items-start">
                          <span className="text-forest mr-2">•</span>
                          Trip planning and coordination
                        </li>
                        <li className="flex items-start">
                          <span className="text-forest mr-2">•</span>
                          Budget management
                        </li>
                        <li className="flex items-start">
                          <span className="text-forest mr-2">•</span>
                          School administration liaison
                        </li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="bg-forest/10">
                    <div className="flex items-center">
                      <Users className="h-6 w-6 text-forest mr-2" />
                      <CardTitle className="text-xl">Outreach Coordinator</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <p className="text-gray-600 mb-4">{roleDescriptions.outreach}</p>
                    <div className="space-y-2">
                      <h4 className="font-semibold">Key Responsibilities:</h4>
                      <ul className="text-sm text-gray-600 space-y-1">
                        <li className="flex items-start">
                          <span className="text-forest mr-2">•</span>
                          Community partnerships
                        </li>
                        <li className="flex items-start">
                          <span className="text-forest mr-2">•</span>
                          Social media management
                        </li>
                        <li className="flex items-start">
                          <span className="text-forest mr-2">•</span>
                          Membership recruitment
                        </li>
                        <li className="flex items-start">
                          <span className="text-forest mr-2">•</span>
                          Event promotion
                        </li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="bg-forest/10">
                    <div className="flex items-center">
                      <Compass className="h-6 w-6 text-forest mr-2" />
                      <CardTitle className="text-xl">Trip Coordinator</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <p className="text-gray-600 mb-4">{roleDescriptions.trip}</p>
                    <div className="space-y-2">
                      <h4 className="font-semibold">Key Responsibilities:</h4>
                      <ul className="text-sm text-gray-600 space-y-1">
                        <li className="flex items-start">
                          <span className="text-forest mr-2">•</span>
                          Safety protocols
                        </li>
                        <li className="flex items-start">
                          <span className="text-forest mr-2">•</span>
                          Equipment management
                        </li>
                        <li className="flex items-start">
                          <span className="text-forest mr-2">•</span>
                          Trip documentation
                        </li>
                        <li className="flex items-start">
                          <span className="text-forest mr-2">•</span>
                          Trail research and planning
                        </li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="bg-forest/10">
                    <div className="flex items-center">
                      <Book className="h-6 w-6 text-forest mr-2" />
                      <CardTitle className="text-xl">Faculty Advisor</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <p className="text-gray-600 mb-4">{roleDescriptions.advisor}</p>
                    <div className="space-y-2">
                      <h4 className="font-semibold">Key Responsibilities:</h4>
                      <ul className="text-sm text-gray-600 space-y-1">
                        <li className="flex items-start">
                          <span className="text-forest mr-2">•</span>
                          Administrative oversight
                        </li>
                        <li className="flex items-start">
                          <span className="text-forest mr-2">•</span>
                          Safety supervision
                        </li>
                        <li className="flex items-start">
                          <span className="text-forest mr-2">•</span>
                          Educational guidance
                        </li>
                        <li className="flex items-start">
                          <span className="text-forest mr-2">•</span>
                          Resource acquisition
                        </li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
          
          <div className="bg-sky-light p-8 rounded-lg mt-12">
            <h3 className="text-2xl font-bold text-forest mb-4 text-center">Join Our Leadership Team</h3>
            <p className="text-center max-w-2xl mx-auto mb-6">
              Interested in taking on a leadership role in the Oakland Outings Hub? We're always looking for passionate students to help organize trips, lead conservation projects, and grow our community.
            </p>
            <div className="text-center">
              <a 
                href="mailto:krishp2027@headroyce.org" 
                className="inline-flex items-center justify-center px-6 py-3 bg-forest text-white rounded-md hover:bg-forest-dark transition-colors"
              >
                <Mail className="h-5 w-5 mr-2" />
                Contact Us to Learn More
              </a>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Leadership;
