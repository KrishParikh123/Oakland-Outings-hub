import React from 'react';
import PageLayout from '@/components/PageLayout';
import { Calendar, Filter, MapPin, Info } from 'lucide-react';
import TripCard from '@/components/TripCard';
import type { Trip } from '@/components/TripCard';

// Trip data
const trips: Trip[] = [
  {
    id: 1,
    title: "Redwood Regional Night Hike & Stargazing",
    date: "10/15/25",
    time: "6PM-9PM",
    location: "Redwood Regional Park",
    description: "Walk beneath towering second-growth redwoods, some over 150 years old, along the Tres Sendas Trail. This 3-mile loop weaves through fern-lined canyons where rainbow trout dart through Redwood Creek, and hazelnut shrubs dangle over the path. Partnering with Chabot Space & Science Center, this hike includes guided astronomy sessions where you'll learn to identify constellations like Orion and Cassiopeia through high-powered telescopes. The cool microclimate (10–15°F cooler than downtown) creates misty evenings perfect for spotting bioluminescent fungi.",
    difficulty: "Easy",
    transportation: "Public transit available",
    specialNotes: "Stargazing with Chabot Space & Science staff",
    meetingPoint: "Skyline Gate Staging Area (Skyline Blvd, 15 mins from downtown)",
    parking: "$5 cash fee; limited to 50 vehicles – carpooling recommended",
    gear: "Headlamps (red-light mode preferred to preserve night vision), moisture-wicking layers, and trekking poles for creek crossings",
    postActivity: "Warm up with complimentary hot cocoa at the staging area",
    safetyNote: "Watch for poison oak near trail edges – stay on marked paths",
    learnMoreLink: "https://www.ebparks.org/parks/redwood/",
    participantsNeeded: 12
  },
  {
    id: 2,
    title: "Leona Canyon Family Ecology Walk",
    date: "11/2/25",
    time: "9AM-12PM",
    location: "Leona Canyon Open Space",
    description: "A 2-mile loop trail behind Merritt College, Leona Canyon is a hidden gem where madrone trees shed their reddish bark to reveal smooth, pale trunks. Monterey pines and live oaks create a shaded canopy, while winter rains transform the seasonal stream into a rushing cascade. Look for woodpeckers nesting in snags and banana slugs in fern glades. The trail ends at Leimert Bridge, offering panoramic views of Oakland's skyline.",
    difficulty: "Easy",
    transportation: "Public transit available",
    specialNotes: "Family-friendly ecology exploration",
    transitAccess: "AC Transit Line 57 (Fruitvale BART to El Centro Ave)",
    parking: "Free at Merritt College (weekends only)",
    seasonalTip: "Stream crossings become impassable after heavy rain – check AllTrails for updates",
    communityConnection: "Part of the Sausal Creek Watershed restoration initiative",
    learnMoreLink: "https://www.traillink.com/trail/leona-canyon-trail/",
    participantsNeeded: 15
  },
  {
    id: 3,
    title: "Sibley Volcanic Geology Expedition",
    date: "10/28/25",
    time: "8AM-1PM",
    location: "Sibley Volcanic Regional Preserve",
    description: "Explore a 10-million-year-old volcanic caldera on the Round Top Loop Trail. The 2-mile hike passes ancient lava tubes and volcanic debris fields, with interpretive signs explaining the region's tectonic history. From the 1,763-ft summit, enjoy 360° views spanning Mount Tamalpais to Mount Diablo. Spring brings lupine and California poppy blooms to the grassy slopes.",
    difficulty: "Moderate",
    transportation: "Public transit available",
    specialNotes: "Geology exploration",
    parking: "Free at Skyline Blvd lot; arrive by 8 AM for sunrise views",
    guidedTours: "Self-guided geology maps available at the visitor center (open weekends)",
    wildlife: "Golden eagles often circle overhead – bring binoculars!",
    educationalLink: "https://www.ebparks.org/parks/sibley/",
    participantsNeeded: 20,
    guideInfo: "UC Berkeley Geology Professor"
  },
  {
    id: 4,
    title: "Joaquin Miller Park Native Planting Day",
    date: "11/5/25",
    time: "9AM-1PM",
    location: "Joaquin Miller Park",
    description: "Help restore coast live oak habitats along the Big Trees Trail, a 1.5-mile path through one of Oakland's only urban redwood groves. Learn fire-resistant landscaping techniques from East Bay Parks botanists while planting native species like coyote brush and sticky monkeyflower. The WPA-era Woodminster Amphitheater, with its cascading pools, serves as the meeting point.",
    difficulty: "Easy",
    transportation: "Public transit available",
    specialNotes: "Environmental service",
    volunteerPerks: "Earn a 2025 Trails Challenge pin and native plant starter kit",
    parking: "Free at Woodminster lot (overflow at Roberts Recreation Area)",
    postActivity: "Guided tour of Miller's historic Abbey estate included",
    registration: "https://www.oaklandca.gov/resources/jmp-trails",
    participantsNeeded: 25
  },
  {
    id: 5,
    title: "Dimond Canyon Water Quality Study",
    date: "10/21/25",
    time: "10AM-2PM",
    location: "Dimond Canyon (Sausal Creek)",
    description: "Conduct citizen science along Sausal Creek, testing pH levels and microplastic concentrations with UC Berkeley ecologists. This urban watershed supports steelhead trout reintroduction efforts – keep an eye out for juvenile fish in deeper pools. The trail passes under the iconic Leimert Bridge, where bay trees form a cathedral-like canopy.",
    difficulty: "Easy",
    transportation: "Public transit available",
    specialNotes: "Environmental service & citizen science",
    transit: "AC Transit Line 57 stops at Fruitvale/El Centro (5-min walk)",
    providedGear: "Hip waders, water testing kits, and data loggers",
    postHike: "Free lunch at Lion Creek Crossings (vegan jollof rice and plantain chips)",
    communityImpact: "Data contributes to Sausal Creek Watershed Initiative restoration goals",
    learnMoreLink: "https://www.sausalcreek.org/",
    participantsNeeded: 10
  }
];

const UpcomingTrips: React.FC = () => {
  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedFilters, setSelectedFilters] = React.useState({
    difficulty: "all",
    transportation: 'all',
    specialNotes: 'all',
    dateRange: 'all'
  });

  // Get unique special notes from trips
  const uniqueSpecialNotes = React.useMemo(() => {
    const notes = new Set(trips.map(trip => trip.specialNotes));
    return Array.from(notes).filter(Boolean);
  }, []);

  const filteredTrips = trips.filter((trip) => {
    // Search query filter
    if (searchQuery) {
      const queryLower = searchQuery.toLowerCase();
      const matchesSearch = (
        trip.title.toLowerCase().includes(queryLower) ||
        trip.location.toLowerCase().includes(queryLower) ||
        trip.description.toLowerCase().includes(queryLower) ||
        (trip.specialNotes && trip.specialNotes.toLowerCase().includes(queryLower))
      );
      if (!matchesSearch) return false;
    }

    // Difficulty filter
    if (selectedFilters.difficulty !== 'all' && trip.difficulty !== selectedFilters.difficulty) {
      return false;
    }
    
    // Transportation filter
    if (selectedFilters.transportation !== 'all' && 
        trip.transportation !== selectedFilters.transportation) {
      return false;
    }

    // Special notes filter
    if (selectedFilters.specialNotes !== 'all' && 
        trip.specialNotes !== selectedFilters.specialNotes) {
      return false;
    }

    // Date range filter
    if (selectedFilters.dateRange !== 'all') {
      const tripDate = new Date(trip.date.replace(/\//, '-'));
      const today = new Date();
      const oneMonthFromNow = new Date();
      oneMonthFromNow.setMonth(today.getMonth() + 1);
      const threeMonthsFromNow = new Date();
      threeMonthsFromNow.setMonth(today.getMonth() + 3);
      
      if (selectedFilters.dateRange === 'upcoming-month' && tripDate > oneMonthFromNow) {
        return false;
      } else if (selectedFilters.dateRange === 'upcoming-quarter' && tripDate > threeMonthsFromNow) {
        return false;
      }
    }
    
    return true;
  });

  return (
    <PageLayout
      title="Upcoming Trips"
      subtitle="Join us on our next adventure"
      backgroundImage="https://images.unsplash.com/photo-1534254938968-9c3147e552fa?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80"
    >
      <section className="py-16">
        <div className="section-container">
          <div className="mb-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
              <h2 className="text-3xl font-bold text-forest">Trip Calendar</h2>
              
              {/* Search Bar */}
              <div className="relative w-full md:w-auto md:min-w-[300px]">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search trips by name, location, or description"
                  className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-forest focus:border-transparent"
                />
                <div className="absolute left-3 top-2.5 text-gray-400">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                {searchQuery && (
                  <button 
                    className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
                    onClick={() => setSearchQuery('')}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
            </div>
            
            {/* Filter Options */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex flex-wrap gap-4">
                <div className="flex-1 min-w-[180px]">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Difficulty</label>
                  <select
                    value={selectedFilters.difficulty}
                    onChange={(e) => setSelectedFilters(prev => ({...prev, difficulty: e.target.value}))}
                    className="w-full px-3 py-2 rounded border border-gray-300 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-forest focus:border-transparent"
                  >
                    <option value="all">All Difficulties</option>
                    <option value="Easy">Easy</option>
                    <option value="Moderate">Moderate</option>
                    <option value="Challenging">Challenging</option>
                  </select>
                </div>
                
                <div className="flex-1 min-w-[180px]">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Transportation</label>
                  <select
                    value={selectedFilters.transportation}
                    onChange={(e) => setSelectedFilters(prev => ({...prev, transportation: e.target.value}))}
                    className="w-full px-3 py-2 rounded border border-gray-300 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-forest focus:border-transparent"
                  >
                    <option value="all">All Transportation</option>
                    <option value="Public transit available">Public Transit</option>
                    <option value="Carpool available">Carpool</option>
                    <option value="Shuttle provided">Shuttle</option>
                  </select>
                </div>
                
                <div className="flex-1 min-w-[180px]">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Activity Type</label>
                  <select
                    value={selectedFilters.specialNotes}
                    onChange={(e) => setSelectedFilters(prev => ({...prev, specialNotes: e.target.value}))}
                    className="w-full px-3 py-2 rounded border border-gray-300 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-forest focus:border-transparent"
                  >
                    <option value="all">All Activities</option>
                    {uniqueSpecialNotes.map(note => (
                      <option key={note} value={note}>{note}</option>
                    ))}
                  </select>
                </div>
                
                <div className="flex-1 min-w-[180px]">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Date Range</label>
                  <select
                    value={selectedFilters.dateRange}
                    onChange={(e) => setSelectedFilters(prev => ({...prev, dateRange: e.target.value}))}
                    className="w-full px-3 py-2 rounded border border-gray-300 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-forest focus:border-transparent"
                  >
                    <option value="all">All Dates</option>
                    <option value="upcoming-month">Next Month</option>
                    <option value="upcoming-quarter">Next 3 Months</option>
                  </select>
                </div>
              </div>
              
              <div className="flex justify-between mt-4">
                <div className="text-sm text-gray-600">
                  Showing {filteredTrips.length} of {trips.length} trips
                </div>
                <button
                  onClick={() => {
                    setSelectedFilters({
                      difficulty: "all",
                      transportation: 'all',
                      specialNotes: 'all',
                      dateRange: 'all'
                    });
                    setSearchQuery('');
                  }}
                  className="text-forest hover:text-forest-dark text-sm flex items-center"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  Reset Filters
                </button>
              </div>
            </div>
          </div>

          <div className="mt-10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredTrips.map((trip) => (
                <TripCard key={trip.id} trip={trip} />
              ))}
            </div>
            
            {/* Trip count */}
            {filteredTrips.length > 0 && (
              <div className="mt-6 text-center text-gray-600">
                <p>
                  Showing all {filteredTrips.length} trips
                  {filteredTrips.length < trips.length && ` (filtered from ${trips.length} total trips)`}
                </p>
              </div>
            )}
            
            {/* No results message */}
            {filteredTrips.length === 0 && (
              <div className="mt-8 text-center py-12 px-4 bg-gray-50 rounded-lg">
                <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h3 className="mt-2 text-xl font-medium text-gray-900">No trips match your filters</h3>
                <p className="mt-1 text-gray-500">Try adjusting your search filters or browse all trips.</p>
                <div className="mt-6">
                  <button 
                    onClick={() => {
                      setSelectedFilters({
                        difficulty: "all",
                        transportation: 'all',
                        specialNotes: 'all',
                        dateRange: 'all'
                      });
                      setSearchQuery('');
                    }}
                    className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-forest hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-forest"
                  >
                    Clear Filters
                  </button>
                </div>
              </div>
            )}

          {/* Trip Planning Resources */}
          <div className="mt-12">
            <h3 className="text-2xl font-bold text-forest mb-6">Trip Planning Resources</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h4 className="text-lg font-bold mb-2">Transportation Resources</h4>
                <ul className="space-y-2">
                  <li className="flex items-center">
                    <Calendar className="h-4 w-4 text-forest mr-2" />
                    <a href="https://hikingbytransit.com/2025/03/14/east-bay-parks-trails-challenge/" target="_blank" rel="noopener noreferrer" className="text-forest hover:underline">Car-Free Trails Guide</a>
                  </li>
                  <li className="flex items-center">
                    <Calendar className="h-4 w-4 text-forest mr-2" />
                    <span>Carpool sign-ups open 2 weeks before each trip</span>
                  </li>
                </ul>
              </div>
              <div className="bg-white rounded-lg shadow-md p-6">
                <h4 className="text-lg font-bold mb-2">Safety Information</h4>
                <ul className="space-y-2">
                  <li className="flex items-center">
                    <Calendar className="h-4 w-4 text-forest mr-2" />
                    <a href="https://www.fire.ca.gov" target="_blank" rel="noopener noreferrer" className="text-forest hover:underline">Check CalFire for warnings and trail closures</a>
                  </li>
                  <li className="flex items-center">
                    <Calendar className="h-4 w-4 text-forest mr-2" />
                    <a href="/learn/safety" className="text-forest hover:underline">View our comprehensive Safety Guide</a>
                  </li>
                </ul>
              </div>
            </div>
            
            {/* Trip Categories */}
            <div className="mt-8">
              <h3 className="text-2xl font-bold text-forest mb-6">Explore by Category</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-green-50 rounded-lg p-4 text-center hover:bg-green-100 transition-colors cursor-pointer">
                  <div className="bg-green-100 rounded-full h-12 w-12 flex items-center justify-center mx-auto mb-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h4 className="font-medium">Easy Trails</h4>
                  <p className="text-sm text-gray-600">{trips.filter(t => t.difficulty === 'Easy').length} trips</p>
                </div>
                
                <div className="bg-yellow-50 rounded-lg p-4 text-center hover:bg-yellow-100 transition-colors cursor-pointer">
                  <div className="bg-yellow-100 rounded-full h-12 w-12 flex items-center justify-center mx-auto mb-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-yellow-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                  </div>
                  <h4 className="font-medium">Moderate Trails</h4>
                  <p className="text-sm text-gray-600">{trips.filter(t => t.difficulty === 'Moderate').length} trips</p>
                </div>
                
                <div className="bg-red-50 rounded-lg p-4 text-center hover:bg-red-100 transition-colors cursor-pointer">
                  <div className="bg-red-100 rounded-full h-12 w-12 flex items-center justify-center mx-auto mb-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h4 className="font-medium">Challenging Trails</h4>
                  <p className="text-sm text-gray-600">{trips.filter(t => t.difficulty === 'Challenging').length} trips</p>
                </div>
                
                <div className="bg-blue-50 rounded-lg p-4 text-center hover:bg-blue-100 transition-colors cursor-pointer">
                  <div className="bg-blue-100 rounded-full h-12 w-12 flex items-center justify-center mx-auto mb-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <h4 className="font-medium">Environmental Service</h4>
                  <p className="text-sm text-gray-600">{trips.filter(t => t.specialNotes && t.specialNotes.includes('Environmental')).length} trips</p>
                </div>
              </div>
            </div>
          </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default UpcomingTrips;
