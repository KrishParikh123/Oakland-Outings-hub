
import React from 'react';
import { Calendar, MapPin, Clock, Users } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const outings = [
  {
    id: 1,
    title: 'Redwood Regional Park Hike',
    date: 'May 15, 2025',
    time: '9:00 AM - 1:00 PM',
    location: 'Redwood Regional Park, Oakland',
    difficulty: 'Moderate',
    participants: '10-15',
    type: 'Hike'
  },
  {
    id: 2,
    title: 'Joaquin Miller Trail Maintenance',
    date: 'May 29, 2025',
    time: '10:00 AM - 2:00 PM',
    location: 'Joaquin Miller Park, Oakland',
    difficulty: 'Easy',
    participants: '8-12',
    type: 'Service'
  },
  {
    id: 3,
    title: 'Tilden Regional Park Exploration',
    date: 'June 12, 2025',
    time: '8:30 AM - 3:00 PM',
    location: 'Tilden Regional Park, Berkeley Hills',
    difficulty: 'Moderate',
    participants: '12-18',
    type: 'Hike'
  },
  {
    id: 4,
    title: 'Mount Diablo Summit Hike',
    date: 'June 26, 2025',
    time: '7:30 AM - 4:00 PM',
    location: 'Mount Diablo State Park',
    difficulty: 'Challenging',
    participants: '8-12',
    type: 'Hike'
  }
];

const OutingCalendar: React.FC = () => {
  const getBadgeColor = (type: string) => {
    switch (type) {
      case 'Hike':
        return 'bg-forest text-white';
      case 'Service':
        return 'bg-earth-dark text-white';
      case 'Camping':
        return 'bg-night text-white';
      default:
        return 'bg-sky-dark text-white';
    }
  };
  
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy':
        return 'bg-green-100 text-green-800';
      case 'Moderate':
        return 'bg-yellow-100 text-yellow-800';
      case 'Challenging':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <section id="outings" className="py-16">
      <div className="section-container">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="section-title">Upcoming Outings</h2>
          <p className="text-lg text-gray-700">
            Join us on our monthly adventures! Each outing includes pre-hike preparation and post-hike reflection to maximize your experience and learning.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {outings.map((outing) => (
            <Card key={outing.id} className="nature-card overflow-hidden">
              <CardContent className="p-0">
                <div className="p-6">
                  <div className="flex justify-between items-start">
                    <h3 className="text-xl font-bold mb-2">{outing.title}</h3>
                    <Badge className={getBadgeColor(outing.type)}>{outing.type}</Badge>
                  </div>
                  
                  <div className="flex items-center text-gray-600 mt-4">
                    <Calendar className="h-4 w-4 mr-2" />
                    <span>{outing.date}</span>
                  </div>
                  
                  <div className="flex items-center text-gray-600 mt-2">
                    <Clock className="h-4 w-4 mr-2" />
                    <span>{outing.time}</span>
                  </div>
                  
                  <div className="flex items-center text-gray-600 mt-2">
                    <MapPin className="h-4 w-4 mr-2" />
                    <span>{outing.location}</span>
                  </div>
                  
                  <div className="flex items-center text-gray-600 mt-2">
                    <Users className="h-4 w-4 mr-2" />
                    <span>{outing.participants} participants</span>
                  </div>
                  
                  <div className="mt-4 flex justify-between items-center">
                    <Badge variant="outline" className={getDifficultyColor(outing.difficulty)}>
                      {outing.difficulty}
                    </Badge>
                    <button className="text-forest font-medium hover:text-forest-dark transition-colors">
                      Sign Up →
                    </button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="mt-10 text-center">
          <p className="text-gray-600 italic">
            All outings include pre-hike preparation sessions and post-hike reflections to enhance your experience.
          </p>
        </div>
      </div>
    </section>
  );
};

export default OutingCalendar;
