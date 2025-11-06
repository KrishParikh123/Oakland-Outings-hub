
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle2, AlertCircle, Car, Users, ClipboardCheck } from 'lucide-react';

const Transportation: React.FC = () => {
  return (
    <section id="transport" className="py-16 bg-sky-light">
      <div className="section-container">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="section-title">Transportation & Safety</h2>
          <p className="text-lg text-gray-700">
            We prioritize safe and responsible transportation to all of our hiking destinations.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="nature-card h-full">
            <CardContent className="p-6">
              <div className="flex flex-col items-center text-center h-full">
                <div className="p-3 bg-forest rounded-full mb-4">
                  <Car className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4">Carpool System</h3>
                <p className="text-gray-600 mb-6">
                  We rely on volunteer parent and staff drivers for transportation. Students sign up in advance for rideshares, with emphasis on safety and school transportation policies.
                </p>
                <ul className="text-left w-full space-y-2 mt-auto">
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-forest mr-2 flex-shrink-0 mt-0.5" />
                    <span>Safe, vetted volunteer drivers</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-forest mr-2 flex-shrink-0 mt-0.5" />
                    <span>Advance sign-up for planning</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-forest mr-2 flex-shrink-0 mt-0.5" />
                    <span>Head-Royce transportation policies</span>
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>
          
          <Card className="nature-card h-full">
            <CardContent className="p-6">
              <div className="flex flex-col items-center text-center h-full">
                <div className="p-3 bg-forest rounded-full mb-4">
                  <ClipboardCheck className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4">Logistics</h3>
                <p className="text-gray-600 mb-6">
                  Each outing requires signed permission slips and emergency contact information. We coordinate staging areas, departure times, and carpool routes.
                </p>
                <ul className="text-left w-full space-y-2 mt-auto">
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-forest mr-2 flex-shrink-0 mt-0.5" />
                    <span>Required permission forms</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-forest mr-2 flex-shrink-0 mt-0.5" />
                    <span>Emergency contact information</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-forest mr-2 flex-shrink-0 mt-0.5" />
                    <span>Coordinated parking arrangements</span>
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>
          
          <Card className="nature-card h-full">
            <CardContent className="p-6">
              <div className="flex flex-col items-center text-center h-full">
                <div className="p-3 bg-forest rounded-full mb-4">
                  <Users className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4">Safety & Responsibility</h3>
                <p className="text-gray-600 mb-6">
                  All drivers follow traffic rules and school guidelines. We encourage fuel-efficient travel and consider public transportation options when available.
                </p>
                <ul className="text-left w-full space-y-2 mt-auto">
                  <li className="flex items-start">
                    <AlertCircle className="h-5 w-5 text-forest mr-2 flex-shrink-0 mt-0.5" />
                    <span>Safety briefings before each trip</span>
                  </li>
                  <li className="flex items-start">
                    <AlertCircle className="h-5 w-5 text-forest mr-2 flex-shrink-0 mt-0.5" />
                    <span>First aid kits in each vehicle</span>
                  </li>
                  <li className="flex items-start">
                    <AlertCircle className="h-5 w-5 text-forest mr-2 flex-shrink-0 mt-0.5" />
                    <span>Environmental transportation options</span>
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
        
        <div className="bg-white p-5 rounded-lg shadow-sm mt-12 border border-gray-100">
          <h3 className="text-xl font-bold mb-3 text-forest">Transportation Policy Highlights</h3>
          <ul className="grid md:grid-cols-2 gap-x-8 gap-y-2">
            <li className="flex items-start">
              <CheckCircle2 className="h-5 w-5 text-forest mr-2 flex-shrink-0 mt-0.5" />
              <span>All drivers must be approved volunteers with valid licenses</span>
            </li>
            <li className="flex items-start">
              <CheckCircle2 className="h-5 w-5 text-forest mr-2 flex-shrink-0 mt-0.5" />
              <span>Seatbelts required for all passengers at all times</span>
            </li>
            <li className="flex items-start">
              <CheckCircle2 className="h-5 w-5 text-forest mr-2 flex-shrink-0 mt-0.5" />
              <span>No transportation without completed permission forms</span>
            </li>
            <li className="flex items-start">
              <CheckCircle2 className="h-5 w-5 text-forest mr-2 flex-shrink-0 mt-0.5" />
              <span>Drivers cannot exceed passenger capacity of vehicles</span>
            </li>
            <li className="flex items-start">
              <CheckCircle2 className="h-5 w-5 text-forest mr-2 flex-shrink-0 mt-0.5" />
              <span>Public transit options explored when feasible</span>
            </li>
            <li className="flex items-start">
              <CheckCircle2 className="h-5 w-5 text-forest mr-2 flex-shrink-0 mt-0.5" />
              <span>Meeting points clearly communicated in advance</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Transportation;
