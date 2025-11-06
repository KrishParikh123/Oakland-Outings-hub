
import React, { useState, useEffect } from 'react';
import PageLayout from '@/components/PageLayout';
import BackpackingTripCard, { BackpackingTrip } from '@/components/BackpackingTripCard';
import { Search, Filter, Map, Calendar } from 'lucide-react';

const Backpacking = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');
  const [filteredTrips, setFilteredTrips] = useState<BackpackingTrip[]>([]);
  
  // Backpacking trips data
  const trips: BackpackingTrip[] = [
    {
      id: 1,
      title: "Reinhardt Redwood Regional Park",
      distance: "15-minute drive",
      location: "Reinhardt Redwood Regional Park",
      trail: "Stream Trail to French Trail Loop (5.2 miles, 800 ft elevation gain)",
      description: "Camp under 150-foot coastal redwoods in the only backpack-accessible site in the East Bay hills.",
      difficulty: "Moderate",
      highlights: [
        "Redwood Groves: Camp under 150-foot coastal redwoods in the only backpack-accessible site in the East Bay hills.",
        "Wildlife: Spot golden eagles soaring overhead and winter ladybug clusters (Nov–Feb) near the Madrone Group Camp.",
        "Water Sources: Seasonal creeks (filter required) and a spigot at the Skyline Gate Staging Area."
      ],
      logistics: [
        "Campsite Amenities: Chemical toilets, picnic tables, and bear-proof food lockers.",
        "Fire Restrictions: No campfires; only gas stoves allowed."
      ],
      permits: "Reserve via East Bay Regional Parks District (EBRPD) 48 hours in advance. $10/night per person.",
      water: "Seasonal creeks (filter required) and a spigot at the Skyline Gate Staging Area.",
      bestSeason: "Year-round, but avoid rainy weekends due to muddy trails.",
      permitLink: "https://www.ebparks.org/recreation/camping/backpacking-campsites",
      restrictions: ["No campfires; only gas stoves allowed."]
    },
    {
      id: 2,
      title: "Angel Island State Park",
      distance: "45-minute drive to Tiburon + 20-minute ferry",
      location: "Angel Island State Park",
      trail: "Perimeter Loop (5.5 miles, 500 ft elevation gain)",
      description: "Explore WWII bunkers and the Immigration Station Museum with panoramic views of the Golden Gate Bridge.",
      difficulty: "Moderate",
      highlights: [
        "History: Explore WWII bunkers and the Immigration Station Museum.",
        "Views: Panoramic sunrise over the Golden Gate Bridge from the Ridge Camp."
      ],
      logistics: [
        "Ferry Schedule: Departs Tiburon hourly (9 AM–5 PM); book via Angel Island Conservancy.",
        "Gear Transport: Use the tram service ($15) to haul packs to campsites."
      ],
      permits: "Campsites (Sunrise, Ridge, or Kayak Camp) cost $30/night via ReserveCalifornia.",
      water: "Water available at campsites.",
      permitLink: "https://www.angelisland.org",
      amenities: ["Water available", "Restrooms"],
      restrictions: ["Check last ferry times for departure"]
    },
    {
      id: 3,
      title: "Point Reyes National Seashore",
      distance: "1.5-hour drive",
      location: "Point Reyes National Seashore",
      trail: "Wildcat Camp: 6.3-mile hike / Coast Camp: 1.8-mile hike",
      description: "Camp at beachside bluffs with access to Alamere Falls or at Coast Camp with elk sightings at dawn.",
      difficulty: "Varies",
      highlights: [
        "Wildcat Camp: 6.3-mile hike from Palomarin Trailhead. Beachside bluffs with access to Alamere Falls (tide-dependent).",
        "Coast Camp: 1.8-mile hike from Laguna Trailhead. Ideal for beginners, with elk sightings at dawn."
      ],
      logistics: [
        "Tide Safety: Check NOAA Tide Tables for Alamere Falls access.",
        "Bear Canisters: Mandatory for all food/scented items (rentals at Bear Valley Visitor Center)."
      ],
      permits: "Highly competitive; apply 6 months ahead via Recreation.gov. $10/night.",
      water: "Water available at designated campsites.",
      permitLink: "https://www.recreation.gov",
      restrictions: ["Bear canisters required", "No fires at most campsites"]
    },
    {
      id: 4,
      title: "Morgan Territory Backpack Camp",
      distance: "1-hour drive",
      location: "Morgan Territory Regional Preserve",
      trail: "Highland Ridge Loop (4.5 miles, 1,200 ft elevation gain)",
      description: "Experience wildflowers and secluded oak-shaded campsites in this remote preserve.",
      difficulty: "Moderate",
      highlights: [
        "Wildflowers: April blooms of Mount Diablo globe lilies and goldfields.",
        "Seclusion: Private campsites with oak-shaded picnic tables."
      ],
      logistics: [
        "Water: Carry all water (no on-site sources).",
        "Road Access: Gravel road to trailhead – high-clearance vehicles recommended."
      ],
      permits: "$8 reservation + $5/night via EBRPD. Closed Nov–Apr due to rain.",
      water: "No on-site water sources - carry all water needed.",
      bestSeason: "April-October (closed November-April)",
      permitLink: "https://www.ebparks.org",
      restrictions: ["Carry all water", "Seasonal closures"]
    },
    {
      id: 5,
      title: "Round Valley Regional Preserve",
      distance: "1-hour drive",
      location: "Round Valley Regional Preserve",
      trail: "Miwok Trail to Group Camp (3.6 miles, minimal elevation)",
      description: "Beginner-friendly flat trails through grassy meadows and oak woodlands with seasonal creek access.",
      difficulty: "Easy",
      highlights: [
        "Beginner-Friendly: Flat trails through grassy meadows and oak woodlands.",
        "Creek Access: Seasonal Marsh Creek flows near campsites (filter required)."
      ],
      logistics: [
        "Trail Closures: Hardy Canyon Trail closed until 2026 (storm damage)."
      ],
      permits: "Reserve via EBRPD; $10/night.",
      water: "Seasonal creek access (filter required)",
      bestSeason: "Spring and Fall",
      permitLink: "https://www.ebparks.org",
      restrictions: ["Check trail closures before trip"]
    },
    {
      id: 6,
      title: "Castle Rock State Park",
      distance: "1.5-hour drive",
      location: "Castle Rock State Park",
      trail: "Saratoga Gap to Castle Rock Trail Camp (2.5 miles, 600 ft elevation gain)",
      description: "Climb sandstone outcrops and enjoy sunset views overlooking Monterey Bay from the camp's vista points.",
      difficulty: "Moderate",
      highlights: [
        "Rock Formations: Climb sandstone outcrops like Goat Rock.",
        "Sunset Views: Overlook Monterey Bay from the camp's vista points."
      ],
      logistics: [],
      permits: "$15/night + $8 reservation fee via ReserveCalifornia.",
      water: "None available – pack 3L/person.",
      permitLink: "https://www.reservecalifornia.com",
      restrictions: ["No water available - pack all needed water"]
    },
    {
      id: 7,
      title: "Sykes Hot Springs (Ventana Wilderness)",
      distance: "2.5-hour drive",
      location: "Ventana Wilderness",
      trail: "Pine Ridge Trail (10 miles one way, 2,500 ft elevation gain)",
      description: "Soak in 100°F natural pools along the Big Sur River under 1,000-year-old redwood trees.",
      difficulty: "Difficult",
      highlights: [
        "Hot Springs: Soak in 100°F natural pools along the Big Sur River.",
        "Old-Growth Redwoods: Camp under 1,000-year-old trees at Barlow Flat."
      ],
      logistics: [
        "Campsite Safety: Hang food to deter raccoons."
      ],
      permits: "Free wilderness permit required for stoves. Self-issue at trailhead.",
      water: "Big Sur River (filter required)",
      permitLink: "https://www.fs.usda.gov/lpnf",
      restrictions: ["Hang food to deter wildlife"]
    },
    {
      id: 8,
      title: "Mount Diablo Summit Camp",
      distance: "1-hour drive",
      location: "Mount Diablo State Park",
      trail: "Summit Loop: 6-mile hike with 2,000 ft gain",
      description: "While Mount Diablo lacks backpacking camps, combine a day hike with overnight stays at Morgan Territory Backpack Camp.",
      difficulty: "Difficult",
      highlights: [
        "Combine with Morgan Territory: While Mount Diablo lacks backpacking camps, combine a day hike with overnight stays at Morgan Territory Backpack Camp (30 mins away).",
        "Spring wildflowers and tarantula sightings (Aug–Oct)."
      ],
      logistics: [],
      permits: "No overnight camping on Mount Diablo itself - use Morgan Territory.",
      water: "Limited availability - check with park rangers",
      bestSeason: "Spring for wildflowers, August-October for tarantula sightings",
      restrictions: ["No overnight camping on Mount Diablo itself"]
    }
  ];

  // Filter trips based on search term and selected difficulty
  useEffect(() => {
    const filtered = trips.filter(trip => {
      const matchesSearch = 
        trip.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        trip.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        trip.description.toLowerCase().includes(searchTerm.toLowerCase());
        
      const matchesDifficulty = 
        selectedDifficulty === 'All' || 
        (selectedDifficulty === 'Easy' && trip.trail.toLowerCase().includes('minimal elevation')) ||
        (selectedDifficulty === 'Moderate' && !trip.trail.toLowerCase().includes('minimal elevation') && !trip.trail.toLowerCase().includes('2,500 ft') && !trip.trail.toLowerCase().includes('10 miles')) ||
        (selectedDifficulty === 'Difficult' && (trip.trail.toLowerCase().includes('2,500 ft') || trip.trail.toLowerCase().includes('10 miles')));
      
      return matchesSearch && matchesDifficulty;
    });
    
    setFilteredTrips(filtered);
  }, [searchTerm, selectedDifficulty]);
  
  return (
    <PageLayout
      title="Backpacking Adventures"
      subtitle="Explore multi-day wilderness journeys near Oakland"
      backgroundImage="https://images.unsplash.com/photo-1517701604599-bb29b565090c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80"
    >
      <section className="py-16">
        <div className="section-container">
          <h2 className="text-3xl font-bold text-center text-forest mb-12">Wilderness Journeys</h2>
          
          {/* Search and filters */}
          <div className="flex flex-col md:flex-row gap-4 justify-between mb-8">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search backpacking trips..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-full focus:ring-forest focus:border-forest"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="flex space-x-4">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Filter className="h-5 w-5 text-gray-400" />
                </div>
                <select
                  className="pl-10 pr-10 py-2 border border-gray-300 rounded-lg appearance-none bg-white focus:ring-forest focus:border-forest"
                  value={selectedDifficulty}
                  onChange={(e) => setSelectedDifficulty(e.target.value)}
                >
                  <option value="All">All Difficulties</option>
                  <option value="Easy">Easy</option>
                  <option value="Moderate">Moderate</option>
                  <option value="Difficult">Difficult</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                  <svg className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
          
          {/* Legend */}
          <div className="mb-6 flex items-center justify-center space-x-6">
            <div className="flex items-center">
              <div className="w-4 h-4 rounded bg-green-500 mr-2"></div>
              <span className="text-sm text-gray-600">Beginner</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-4 rounded bg-yellow-500 mr-2"></div>
              <span className="text-sm text-gray-600">Moderate</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-4 rounded bg-red-500 mr-2"></div>
              <span className="text-sm text-gray-600">Advanced</span>
            </div>
          </div>
          
          {/* No results message */}
          {filteredTrips.length === 0 && (
            <div className="text-center py-10">
              <div className="text-5xl mb-4">🏕️</div>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">No backpacking trips found</h3>
              <p className="text-gray-500">Try adjusting your search or filters to find more adventures</p>
            </div>
          )}
          
          {/* Trip grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTrips.map(trip => (
              <BackpackingTripCard key={trip.id} trip={trip} />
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
          
          {/* Permit information */}
          <div className="bg-gray-50 p-6 rounded-lg mt-12 border border-gray-200">
            <h3 className="text-lg font-semibold text-forest mb-3">Permit Information</h3>
            <p className="text-gray-700 mb-4">
              Most backpacking trips require permits that should be secured in advance. Permit processes, fees, and availability vary by park and season.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <a 
                href="https://www.ebparks.org/recreation/camping/backpacking-campsites" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center text-forest hover:underline"
              >
                <Calendar className="h-4 w-4 mr-2" /> East Bay Regional Parks
              </a>
              <a 
                href="https://www.recreation.gov" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center text-forest hover:underline"
              >
                <Calendar className="h-4 w-4 mr-2" /> Recreation.gov (National Parks/Forests)
              </a>
              <a 
                href="https://www.reservecalifornia.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center text-forest hover:underline"
              >
                <Calendar className="h-4 w-4 mr-2" /> ReserveCalifornia (State Parks)
              </a>
              <a 
                href="https://www.fs.usda.gov/lpnf" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center text-forest hover:underline"
              >
                <Calendar className="h-4 w-4 mr-2" /> Ventana Wilderness
              </a>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Backpacking;
