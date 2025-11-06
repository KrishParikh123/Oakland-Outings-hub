export interface TrailAmenity {
  name: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}

export interface Trail {
  id: number;
  name: string;
  location: string;
  distance: number;
  difficulty: 'Easy' | 'Moderate' | 'Difficult';
  elevationGain: number;
  time: string;
  description: string;
  coordinates: [number, number][];
  amenities: TrailAmenity[];
  imageUrl?: string;
  rating?: number;
  reviews?: number;
}

export const trailAmenities: TrailAmenity[] = [
  { name: 'Parking', icon: ParkingCircle },
  { name: 'Dog-Friendly', icon: Dog },
  { name: 'Biking', icon: Bike },
  { name: 'Restrooms', icon: Droplets },
  { name: 'Waterfall', icon: Leaf },
  { name: 'Picnic Area', icon: TreePine },
  { name: 'Viewpoint', icon: Mountain },
];

export const trails: Trail[] = [
  {
    id: 1,
    name: "Stream Trail",
    location: "Redwood Regional Park",
    distance: 3.5,
    difficulty: "Easy",
    elevationGain: 200,
    time: "1-2 hours",
    description: "A gentle trail through redwood forest with a beautiful stream and picnic areas.",
    coordinates: [
      [37.8288, -122.2554],
      [37.8292, -122.2546],
      [37.8298, -122.2538],
      [37.8302, -122.2532]
    ],
    amenities: [
      { name: 'Parking', icon: ParkingCircle },
      { name: 'Restrooms', icon: Droplets },
      { name: 'Picnic Area', icon: TreePine }
    ]
  },
  // Add more trails here
];

export const trailRoutes: { [key: number]: [number, number][] } = {
  1: trails[0].coordinates,
  // Add more routes here
};
