import React from 'react';
import { Calendar, MapPin, Tent, Info, Mountain, Droplet } from 'lucide-react';

export interface BackpackingTrip {
  id: number;
  title: string;
  distance: string;
  location: string;
  trail: string;
  description: string;
  difficulty: string;
  highlights: string[];
  logistics: string[];
  permits: string;
  water: string;
  bestSeason?: string;
  campsite?: string;
  permitLink?: string;
  amenities?: string[];
  restrictions?: string[];
  elevation?: string;
  trailhead?: string;
  images?: string[];
}

interface BackpackingTripCardProps {
  trip: BackpackingTrip;
}

const BackpackingTripCard: React.FC<BackpackingTripCardProps> = ({ trip }) => {
  const [showDetails, setShowDetails] = React.useState(false);
  
  // Determine difficulty color
  const getDifficultyColor = (trail: string) => {
    if (trail.toLowerCase().includes('beginner') || trail.includes('minimal elevation')) {
      return 'green';
    } else if (trail.toLowerCase().includes('2,500 ft') || trail.toLowerCase().includes('10 miles')) {
      return 'red';
    } else {
      return 'yellow';
    }
  };
  
  const difficultyColor = getDifficultyColor(trip.trail);

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow relative">
      {/* Color bar indicator based on difficulty */}
      <div 
        className={`h-2 w-full ${
          difficultyColor === 'green' ? 'bg-green-500' :
          difficultyColor === 'yellow' ? 'bg-yellow-500' :
          'bg-red-500'
        }`}
      />
      
      <div className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center">
            <Tent className="h-5 w-5 text-forest mr-2" />
            <span className="text-sm text-gray-600">{trip.distance}</span>
          </div>
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
            difficultyColor === 'green' ? 'bg-green-100 text-green-800' :
            difficultyColor === 'yellow' ? 'bg-yellow-100 text-yellow-800' :
            'bg-red-100 text-red-800'
          }`}>
            {difficultyColor === 'green' ? 'Beginner' : 
             difficultyColor === 'yellow' ? 'Moderate' : 
             'Advanced'}
          </span>
        </div>
        
        <h3 className="text-xl font-bold mb-2 text-forest">{trip.title}</h3>
        <p className="flex items-center text-gray-600 mb-2">
          <MapPin className="h-4 w-4 mr-1" />
          {trip.location}
        </p>
        
        <p className="flex items-center text-gray-600 mb-3">
          <Mountain className="h-4 w-4 mr-1" />
          {trip.trail}
        </p>
        
        {/* Trip Highlights Section */}
        <h4 className="font-medium text-forest mt-4 mb-2 flex items-center">
          <Info className="h-4 w-4 mr-1" /> Trip Highlights
        </h4>
        <ul className="list-disc list-inside space-y-1 text-gray-700 mb-4 pl-2">
          {trip.highlights.map((highlight, index) => (
            <li key={index} className="text-sm">{highlight}</li>
          ))}
        </ul>
        
        {/* Water Source Info */}
        {trip.water && (
          <div className="flex items-center mb-4 bg-blue-50 p-2 rounded">
            <Droplet className="h-4 w-4 text-blue-500 mr-2" />
            <span className="text-sm text-gray-700">{trip.water}</span>
          </div>
        )}
        
        {/* Trip details toggle button */}
        <button 
          onClick={() => setShowDetails(!showDetails)}
          className="w-full mt-2 text-forest hover:bg-gray-50 border border-gray-200 rounded py-2 font-medium flex items-center justify-center transition-colors"
        >
          {showDetails ? 'Hide Details' : 'Show Logistics & Permits'}
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            className={`h-5 w-5 ml-1 transition-transform ${showDetails ? 'rotate-180' : ''}`} 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        
        {/* Expandable details section */}
        {showDetails && (
          <div className="mt-3 space-y-3 bg-gray-50 p-4 rounded-lg animate-in fade-in-50 duration-300">
            <h4 className="font-medium text-sm text-gray-800 border-b pb-2 mb-2">Logistics</h4>
            
            {trip.logistics.map((logistic, index) => (
              <div key={index} className="bg-white p-2 rounded border hover:border-forest transition-colors">
                <span className="text-gray-700">{logistic}</span>
              </div>
            ))}
            
            {trip.permits && (
              <div className="bg-white p-2 rounded border hover:border-forest transition-colors border-purple-200">
                <span className="font-semibold block text-forest">Permits</span>
                <span className="text-gray-700">{trip.permits}</span>
              </div>
            )}
            
            {trip.bestSeason && (
              <div className="bg-white p-2 rounded border hover:border-forest transition-colors">
                <span className="font-semibold block text-forest">Best Season</span>
                <span className="text-gray-700">{trip.bestSeason}</span>
              </div>
            )}
            
            {trip.restrictions && trip.restrictions.length > 0 && (
              <div className="bg-orange-50 p-2 rounded border border-orange-200">
                <span className="font-semibold block text-orange-700">Restrictions</span>
                <ul className="list-disc list-inside space-y-1">
                  {trip.restrictions.map((restriction, index) => (
                    <li key={index} className="text-sm text-gray-700">{restriction}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
        
        <div className="border-t border-gray-200 mt-4 pt-4 flex justify-between">
          {trip.permitLink ? (
            <a 
              href={trip.permitLink} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-forest hover:text-green-700 font-medium flex items-center"
            >
              <Info className="h-4 w-4 mr-1" /> Reserve Permit
            </a>
          ) : (
            <span className="text-gray-400 flex items-center">
              <Info className="h-4 w-4 mr-1" /> No online reservations
            </span>
          )}
          <button className="bg-forest hover:bg-green-700 text-white px-4 py-1 rounded-full font-medium transition-colors">
            Trip Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default BackpackingTripCard;
