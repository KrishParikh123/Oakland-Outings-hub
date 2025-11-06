
import React from 'react';
import PageLayout from '@/components/PageLayout';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Mail, MapPin } from 'lucide-react';

const Contact = () => {
  return (
    <PageLayout
      title="Contact Us"
      subtitle="Have questions? We'd love to hear from you!"
      backgroundImage="https://images.unsplash.com/photo-1522441815192-d9f04eb0615c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80"
    >
      <section className="py-16">
        <div className="section-container">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-forest mb-6">Get In Touch</h2>
              <p className="text-lg mb-8">
                Have a question about our club, upcoming trips, or how to get involved? 
                Fill out the form and we'll get back to you as soon as possible.
              </p>
              
              <form className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="first-name">First Name</Label>
                    <Input id="first-name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="last-name">Last Name</Label>
                    <Input id="last-name" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input id="subject" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" rows={5} />
                </div>
                <Button className="bg-forest hover:bg-forest-dark">
                  Send Message
                </Button>
              </form>
            </div>
            
            <div>
              <h2 className="text-3xl font-bold text-forest mb-6">Contact Information</h2>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="bg-forest text-white p-3 rounded-full mr-4">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">Our Location</h3>
                    <p className="text-gray-600">
                      Head-Royce School<br />
                      4315 Lincoln Ave<br />
                      Oakland, CA 94602
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-forest text-white p-3 rounded-full mr-4">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">Email Us</h3>
                    <p className="text-gray-600">
                      Club Email: outdoorclub@headroyce.org<br />
                      Faculty Advisor: advisor@headroyce.org
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="mt-12">
                <h3 className="text-xl font-bold text-forest mb-4">Meeting Times</h3>
                <p className="mb-2">
                  <span className="font-bold">Club Meetings:</span> Wednesdays at lunch in Room 205
                </p>
                <p className="mb-2">
                  <span className="font-bold">Planning Sessions:</span> Mondays after school, 3:30-4:30pm
                </p>
                <p>
                  <span className="font-bold">Trip Departures:</span> Generally Friday afternoons or Saturday mornings
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Contact;
