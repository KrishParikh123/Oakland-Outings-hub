import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, FeatureGroup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L, { Icon } from 'leaflet';
import { Button } from '@/components/ui/button';
import { TreePine, MapPin, Droplets, Globe, Calendar, User, Clock, X, Filter, Flame } from 'lucide-react';
import { cn } from '@/lib/utils';

// Custom marker icons (using default Leaflet marker for now)
const icons = {
  tree: new Icon.Default(),
  water: new Icon.Default(),
  fire: new Icon.Default()
};

// Override default Leaflet marker icon
L.Icon.Default.imagePath = '/images/leaflet/';

// Add custom marker images to public/images/leaflet/
// leaflet.png (marker icon)
// leaflet-2x.png (marker icon @2x)
// marker-icon.png (marker shadow)
// marker-icon-2x.png (marker shadow @2x)

interface Project {
  id: number;
  title: string;
  description: string;
  location: string;
  progress: number;
  image: string;
  impact: string;
  nextEvent: string;
  partner: string;
  category: string;
  coordinates: [number, number];
}

const InteractiveMap: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [mapCenter, setMapCenter] = useState<[number, number]>([37.8044, -122.2712]);
  const [zoomLevel, setZoomLevel] = useState(13);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState<string[]>(['all']);

  const projects: Project[] = [
    {
      id: 1,
      title: "Sausal Creek Restoration Project",
      description: "Our ongoing partnership with Friends of Sausal Creek to remove invasive species and replant native vegetation along this important Oakland watershed.",
      location: "Dimond Canyon Park, Oakland",
      progress: 68,
      image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
      impact: "Removed 250+ invasive plants; planted 120 native species; monitored water quality improvements",
      nextEvent: "May 25, 2025",
      partner: "Friends of Sausal Creek",
      category: "watershed",
      coordinates: [37.7979, -122.1902]
    },
    {
      id: 2,
      title: "East Bay Hills Fire Prevention",
      description: "Collaborative effort to create defensible spaces while preserving native habitats in Oakland's wildland-urban interface.",
      location: "Multiple sites in Oakland Hills",
      progress: 42,
      image: "https://images.unsplash.com/photo-1599940824399-b87987ceb72a?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
      impact: "Cleared 1.5 miles of fire breaks; educated 200+ residents; distributed native, fire-resistant plant guides",
      nextEvent: "June 8, 2025",
      partner: "Oakland Firesafe Council",
      category: "fire",
      coordinates: [37.8323, -122.2114]
    },
    {
      id: 3,
      title: "Redwood Creek Watershed Monitoring",
      description: "Student-led water quality testing and microplastic assessment in streams flowing through Oakland to the Bay.",
      location: "Redwood Regional Park",
      progress: 75,
      image: "https://images.unsplash.com/photo-1590452224879-867e8012a828?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
      impact: "12 months of continuous data collection; identified 2 pollution sources; presented findings to Oakland City Council",
      nextEvent: "Ongoing weekly",
      partner: "The Watershed Project",
      category: "watershed",
      coordinates: [37.8265, -122.2065]
    }
  ];

  const getIcon = (category: string) => {
    switch (category) {
      case 'watershed':
        return icons.water;
      case 'fire':
        return icons.fire;
      default:
        return icons.tree;
    }
  };

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
    setMapCenter(project.coordinates);
    setZoomLevel(15);
  };

  const handleFilterChange = (category: string) => {
    if (category === 'all') {
      setSelectedCategories(['all']);
    } else {
      if (selectedCategories.includes('all')) {
        setSelectedCategories([category]);
      } else {
        setSelectedCategories(prev => 
          prev.includes(category) 
            ? prev.filter(c => c !== category) 
            : [...prev, category]
        );
      }
    }
  };

  const filteredProjects = selectedCategories.includes('all')
    ? projects
    : projects.filter(p => selectedCategories.includes(p.category));

  return (
    <div className="h-[600px] rounded-lg shadow-md relative overflow-hidden bg-white">
      <MapContainer 
        center={mapCenter}
        zoom={zoomLevel}
        scrollWheelZoom={true}
        style={{ height: '100%', width: '100%', zIndex: 0 }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        <FeatureGroup>
          {filteredProjects.map((project) => (
            <Marker
              key={project.id}
              position={project.coordinates}
              icon={getIcon(project.category)}
            >
              <Popup className="max-w-[300px]">
                <div className="p-4 bg-white rounded-lg shadow-md">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold text-forest">{project.title}</h3>
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-20 h-20 rounded object-cover"
                    />
                  </div>
                  <p className="text-gray-600 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                      {project.category}
                    </span>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      {project.progress}% Complete
                    </span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600">
                    <div>
                      <MapPin className="inline-block w-4 h-4 mr-1" />
                      {project.location}
                    </div>
                    <div>
                      <Calendar className="inline-block w-4 h-4 mr-1" />
                      {project.nextEvent}
                    </div>
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}
        </FeatureGroup>
      </MapContainer>

      {/* Filter Panel */}
      <div 
        className={cn(
          "absolute top-4 right-4 w-64 bg-white rounded-lg shadow-lg p-4 z-50 transition-all duration-300",
          showFilters ? "translate-y-0" : "translate-y-[-100%]"
        )}
      >
        <div className="flex justify-between items-center mb-4">
          <h4 className="font-semibold text-forest">Filter Projects</h4>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => setShowFilters(!showFilters)}
          >
            <Filter className="h-4 w-4" />
          </Button>
        </div>
        <div className="space-y-2">
          <Button
            variant={selectedCategories.includes('all') ? "default" : "outline"}
            className="w-full justify-start"
            onClick={() => handleFilterChange('all')}
          >
            <TreePine className="mr-2 h-4 w-4" />
            All Projects
          </Button>
          <Button
            variant={selectedCategories.includes('watershed') ? "default" : "outline"}
            className="w-full justify-start"
            onClick={() => handleFilterChange('watershed')}
          >
            <Droplets className="mr-2 h-4 w-4" />
            Watershed Projects
          </Button>
          <Button
            variant={selectedCategories.includes('fire') ? "default" : "outline"}
            className="w-full justify-start"
            onClick={() => handleFilterChange('fire')}
          >
            <Flame className="mr-2 h-4 w-4" />
            Fire Prevention
          </Button>
        </div>
      </div>

      {/* Project Details Panel */}
      {selectedProject && (
        <div className="absolute bottom-4 left-4 w-96 bg-white rounded-lg shadow-lg p-4 z-50 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-forest">{selectedProject.title}</h3>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => setSelectedProject(null)}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-48 h-2 bg-green-500 rounded-full">
                <div className="w-full h-full bg-green-600 rounded-full" style={{ width: `${selectedProject.progress}%` }}></div>
              </div>
              <span className="text-sm text-gray-600">{selectedProject.progress}%</span>
            </div>
            <p className="text-sm text-gray-600">{selectedProject.impact}</p>
            <div className="flex justify-between text-sm text-gray-600">
              <div>
                <User className="inline-block w-4 h-4 mr-1" />
                {selectedProject.partner}
              </div>
              <div>
                <Clock className="inline-block w-4 h-4 mr-1" />
                {selectedProject.nextEvent}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InteractiveMap;
