import React from 'react';
import { Calendar, MapPin, Clock, Users, Info, Bus } from 'lucide-react';

export interface Trip {
  id: number;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  difficulty: string;
  transportation: string;
  specialNotes: string;
  meetingPoint?: string;
  parking?: string;
  gear?: string;
  postActivity?: string;
  safetyNote?: string;
  learnMoreLink?: string;
  transitAccess?: string;
  seasonalTip?: string;
  communityConnection?: string;
  guidedTours?: string;
  wildlife?: string;
  educationalLink?: string;
  volunteerPerks?: string;
  registration?: string;
  transit?: string;
  providedGear?: string;
  postHike?: string;
  communityImpact?: string;
  prohibited?: string;
  educationalResource?: string;
  waterStations?: string;
  permitRequired?: string;
  kayakRentals?: string;
  historicNote?: string;
  dogPolicy?: string;
  nightHikeOption?: string;
  localEats?: string;
  shuttleService?: string;
  safetyGear?: string;
  mudSeason?: string;
  permit?: string;
  seasonalClosure?: string;
  planAhead?: string;
  fee?: string;
  volunteerImpact?: string;
  guideInfo?: string;
  participantsNeeded?: number;
}

interface TripCardProps {
  trip: Trip;
}

const TripCard: React.FC<TripCardProps> = ({ trip }) => {
  // Calculate the percentage of slots filled (for demo purposes)
  const totalParticipants = trip.participantsNeeded || 10;
  const signedUp = Math.floor(Math.random() * (totalParticipants - 1)) + 1; // Simulating random signup numbers
  const fillPercentage = (signedUp / totalParticipants) * 100;
  const spotsLeft = totalParticipants - signedUp;
  
  // Determine status tags
  const isFeatured = trip.id % 5 === 0; // Every 5th trip is featured (just for demo)
  const isAlmostFull = fillPercentage >= 70;
  const isPopular = trip.id % 3 === 0; // Every 3rd trip is popular (just for demo)
  
  const [showDetails, setShowDetails] = React.useState(false);

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow relative">
      {/* Status Tags */}
      <div className="absolute top-0 right-0 flex flex-col gap-1 p-1 z-10">
        {isFeatured && (
          <span className="bg-purple-600 text-white text-xs px-2 py-0.5 rounded-l-lg">
            Featured
          </span>
        )}
        {isAlmostFull && (
          <span className="bg-orange-500 text-white text-xs px-2 py-0.5 rounded-l-lg">
            Almost Full
          </span>
        )}
        {isPopular && (
          <span className="bg-blue-500 text-white text-xs px-2 py-0.5 rounded-l-lg">
            Popular
          </span>
        )}
      </div>
      
      {/* Color bar indicator based on difficulty */}
      <div 
        className={`h-2 w-full ${
          trip.difficulty === 'Easy' ? 'bg-green-500' :
          trip.difficulty === 'Moderate' ? 'bg-yellow-500' :
          'bg-red-500'
        }`}
      />
      
      <div className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center">
            <Calendar className="h-4 w-4 text-forest mr-2" />
            <span className="text-sm text-gray-600">{trip.date} • {trip.time}</span>
          </div>
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
            trip.difficulty === 'Easy' ? 'bg-green-100 text-green-800' :
            trip.difficulty === 'Moderate' ? 'bg-yellow-100 text-yellow-800' :
            'bg-red-100 text-red-800'
          }`}>
            {trip.difficulty}
          </span>
        </div>
        
        <h3 className="text-xl font-bold mb-2 text-forest">{trip.title}</h3>
        <p className="flex items-center text-gray-600 mb-3">
          <MapPin className="h-4 w-4 mr-1" />
          {trip.location}
        </p>
        
        <p className="text-gray-700 mb-4">{trip.description}</p>
        
        {/* Trip details */}
        <div className="mt-auto space-y-2">
          <div className="flex items-center">
            <Users className="h-4 w-4 text-gray-500 mr-2" />
            <span className="text-sm text-gray-600">
              <span className="font-medium">{spotsLeft}</span> spots left
            </span>
          </div>
          
          {/* Progress bar for signups */}
          <div className="w-full bg-gray-200 rounded-full h-2.5 mb-2">
            <div 
              className={`h-2.5 rounded-full ${
                fillPercentage < 50 ? 'bg-green-500' :
                fillPercentage < 80 ? 'bg-yellow-500' :
                'bg-red-500'
              }`}
              style={{ width: `${fillPercentage}%` }}
            ></div>
          </div>
          
          {trip.transportation && (
            <div className="flex items-center">
              <Bus className="h-4 w-4 text-gray-500 mr-2" />
              <span className="text-sm text-gray-600">{trip.transportation}</span>
            </div>
          )}
          
          {trip.specialNotes && (
            <div className="flex items-center">
              <Info className="h-4 w-4 text-gray-500 mr-2" />
              <span className="text-sm text-gray-600">{trip.specialNotes}</span>
            </div>
          )}
        </div>
        
        {/* Trip details toggle button */}
        <button 
          onClick={() => setShowDetails(!showDetails)}
          className="w-full mt-4 text-forest hover:bg-gray-50 border border-gray-200 rounded py-2 font-medium flex items-center justify-center transition-colors"
        >
          {showDetails ? 'Hide Details' : 'Show Details'}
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
            <h4 className="font-medium text-sm text-gray-800 border-b pb-2 mb-2">Trip Details</h4>
            
            {trip.meetingPoint && (
              <div className="bg-white p-2 rounded border hover:border-forest transition-colors">
                <span className="font-semibold block text-forest">Meeting Point</span>
                <span className="text-gray-700">{trip.meetingPoint}</span>
              </div>
            )}
            
            {trip.parking && (
              <div className="bg-white p-2 rounded border hover:border-forest transition-colors">
                <span className="font-semibold block text-forest">Parking</span>
                <span className="text-gray-700">{trip.parking}</span>
              </div>
            )}
            
            {trip.guideInfo && (
              <div className="bg-white p-2 rounded border hover:border-forest transition-colors">
                <span className="font-semibold block text-forest">Guide</span>
                <span className="text-gray-700">{trip.guideInfo}</span>
              </div>
            )}
            
            {trip.gear && (
              <div className="bg-white p-2 rounded border hover:border-forest transition-colors">
                <span className="font-semibold block text-forest">Required Gear</span>
                <span className="text-gray-700">{trip.gear}</span>
              </div>
            )}
            
            {trip.providedGear && (
              <div className="bg-white p-2 rounded border hover:border-forest transition-colors">
                <span className="font-semibold block text-forest">Provided Gear</span>
                <span className="text-gray-700">{trip.providedGear}</span>
              </div>
            )}
            
            {trip.transitAccess && (
              <div className="bg-white p-2 rounded border hover:border-forest transition-colors">
                <span className="font-semibold block text-forest">Transit Access</span>
                <span className="text-gray-700">{trip.transitAccess}</span>
              </div>
            )}
            
            {trip.postActivity && (
              <div className="bg-white p-2 rounded border hover:border-forest transition-colors">
                <span className="font-semibold block text-forest">Post-Activity</span>
                <span className="text-gray-700">{trip.postActivity}</span>
              </div>
            )}
            
            {trip.safetyNote && (
              <div className="bg-white p-2 rounded border hover:border-forest transition-colors border-orange-300 bg-orange-50">
                <span className="font-semibold block text-orange-700">Safety Note</span>
                <span className="text-gray-700">{trip.safetyNote}</span>
              </div>
            )}
          </div>
        )}
        
        <div className="border-t border-gray-200 mt-4 pt-4 flex justify-between">
          <a 
            href={trip.learnMoreLink} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-forest hover:text-green-700 font-medium flex items-center"
          >
            <Info className="h-4 w-4 mr-1" /> More Info
          </a>
          <button className="bg-forest hover:bg-green-700 text-white px-4 py-1 rounded-full font-medium transition-colors">
            Sign Up
          </button>
        </div>
      </div>
    </div>
  );
};

export default TripCard;
