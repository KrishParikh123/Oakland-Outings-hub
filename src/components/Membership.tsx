
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Users, MapPin, BookOpen } from 'lucide-react';

const Membership: React.FC = () => {
  return (
    <section id="membership" className="py-16 bg-gradient-to-b from-white to-sky-light">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-forest mb-4">Join the Club</h2>
          <div className="w-20 h-1 bg-forest mx-auto mb-6"></div>
          <p className="text-lg max-w-2xl mx-auto">
            Become part of our community and embark on outdoor adventures together
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold mb-6 text-forest">Membership Benefits</h3>
            
            <Card className="mb-6">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center text-forest">
                  <Users className="mr-2 h-5 w-5" />
                  Community & Connections
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <span className="bg-forest text-white rounded-full w-5 h-5 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0 text-xs">✓</span>
                    <span>Connect with fellow outdoor enthusiasts</span>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-forest text-white rounded-full w-5 h-5 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0 text-xs">✓</span>
                    <span>Build lasting friendships around shared adventures</span>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-forest text-white rounded-full w-5 h-5 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0 text-xs">✓</span>
                    <span>Develop leadership skills through group activities</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
            
            <Card className="mb-6">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center text-forest">
                  <MapPin className="mr-2 h-5 w-5" />
                  Access to Outings & Events
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <span className="bg-forest text-white rounded-full w-5 h-5 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0 text-xs">✓</span>
                    <span>Priority registration for monthly hikes</span>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-forest text-white rounded-full w-5 h-5 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0 text-xs">✓</span>
                    <span>Exclusive multi-day backpacking opportunities</span>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-forest text-white rounded-full w-5 h-5 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0 text-xs">✓</span>
                    <span>Special conservation and service events</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center text-forest">
                  <BookOpen className="mr-2 h-5 w-5" />
                  Education & Growth
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <span className="bg-forest text-white rounded-full w-5 h-5 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0 text-xs">✓</span>
                    <span>Learn outdoor skills from experienced mentors</span>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-forest text-white rounded-full w-5 h-5 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0 text-xs">✓</span>
                    <span>Hands-on workshops for navigation, first aid, etc.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-forest text-white rounded-full w-5 h-5 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0 text-xs">✓</span>
                    <span>Access to gear loans for those without equipment</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
          
          <div>
            <h3 className="text-2xl font-bold mb-6 text-forest">Sign Up Form</h3>
            
            <Card>
              <CardContent className="pt-6">
                <form className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstname">First Name</Label>
                      <Input id="firstname" placeholder="Your first name" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastname">Last Name</Label>
                      <Input id="lastname" placeholder="Your last name" />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="Your email address" />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="grade">Grade Level</Label>
                    <select id="grade" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm">
                      <option>Select your grade</option>
                      <option>9th Grade</option>
                      <option>10th Grade</option>
                      <option>11th Grade</option>
                      <option>12th Grade</option>
                      <option>Faculty/Staff</option>
                    </select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="experience">Previous Outdoor Experience</Label>
                    <select id="experience" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm">
                      <option>Select your experience level</option>
                      <option>Beginner - New to hiking</option>
                      <option>Intermediate - Some hiking experience</option>
                      <option>Advanced - Experienced hiker</option>
                      <option>Expert - Backpacking experience</option>
                    </select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="interests">What are you most interested in?</Label>
                    <Textarea id="interests" placeholder="Day hiking, backpacking, conservation, learning outdoor skills, etc." />
                  </div>
                  
                  <div className="pt-2">
                    <Button type="submit" className="w-full bg-forest hover:bg-forest-dark">
                      Submit Application
                    </Button>
                  </div>
                  
                  <p className="text-sm text-muted-foreground text-center mt-4">
                    By submitting, you agree to receive communications about club activities. 
                    Parent/guardian permission forms will be provided after registration.
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Membership;
