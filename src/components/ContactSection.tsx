
import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Mail, MapPin, Instagram } from 'lucide-react';

const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-16 bg-white">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-forest mb-4">Contact Us</h2>
          <div className="w-20 h-1 bg-forest mx-auto mb-6"></div>
          <p className="text-lg max-w-2xl mx-auto">
            Have questions or suggestions? We'd love to hear from you!
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <Card className="mb-6">
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold mb-6 text-forest">Get In Touch</h3>
                
                <form className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Your Name</Label>
                    <Input id="name" placeholder="Enter your name" />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" placeholder="Enter your email" />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject</Label>
                    <Input id="subject" placeholder="What is this regarding?" />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea id="message" placeholder="Your message" rows={4} />
                  </div>
                  
                  <Button type="submit" className="bg-forest hover:bg-forest-dark">
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
          
          <div>
            <h3 className="text-2xl font-bold mb-6 text-forest">Connect With Us</h3>
            
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="bg-forest text-white p-3 rounded-full mr-4">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="text-lg font-bold">Email</h4>
                  <p className="text-gray-600">outings@headroyce.org</p>
                  <p className="mt-2 text-sm">For general inquiries, trip suggestions, or volunteer opportunities</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-forest text-white p-3 rounded-full mr-4">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="text-lg font-bold">School Address</h4>
                  <p className="text-gray-600">Head-Royce School</p>
                  <p className="text-gray-600">4315 Lincoln Ave, Oakland, CA 94602</p>
                  <p className="mt-2 text-sm">Club meetings held Tuesdays at 3:30pm in Room 204</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-forest text-white p-3 rounded-full mr-4">
                  <Instagram className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="text-lg font-bold">Social Media</h4>
                  <p className="text-gray-600">Instagram: @OaklandOutingsHub</p>
                  <p className="mt-2 text-sm">Follow us for photos, trip announcements, and more!</p>
                </div>
              </div>
              
              <Card className="mt-8 bg-forest-light border-none">
                <CardContent className="p-6">
                  <h4 className="font-bold text-forest mb-3">Leadership Team</h4>
                  <div className="space-y-3">
                    <div>
                      <p className="font-medium">Emma Johnson, Club President</p>
                      <p className="text-sm">emma.johnson@student.hrs.edu</p>
                    </div>
                    <div>
                      <p className="font-medium">Tyler Williams, Trip Coordinator</p>
                      <p className="text-sm">tyler.williams@student.hrs.edu</p>
                    </div>
                    <div>
                      <p className="font-medium">Ms. Rivera, Faculty Advisor</p>
                      <p className="text-sm">j.rivera@headroyce.org</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
