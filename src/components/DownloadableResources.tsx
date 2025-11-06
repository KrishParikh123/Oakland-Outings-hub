import React, { useState, useEffect } from 'react';
import { Download, Search, X, Filter, Tag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

// Updated resources with standardized format based on the provided template
const resources = [
  // Conservation
  {
    id: 1,
    title: "Urban Tree Planting Guide",
    description: "Official East Bay Regional Park District handbook for planting and caring for coast live oaks.",
    primaryCategory: "Conservation",
    tags: ["Conservation", "Community Service"],
    downloadLink: "https://www.ebparks.org/civicax/filebank/blobdload.aspx?BlobID=46758"
  },
  {
    id: 2,
    title: "Trail Maintenance Manual",
    description: "EBRPD–approved procedures for repairing and maintaining Oakland area hiking trails.",
    primaryCategory: "Conservation",
    tags: ["Conservation", "Trail Care"],
    downloadLink: "https://www.ebparks.org/parks/trail/trail-maintenance-program"
  },
  {
    id: 3,
    title: "Creek Water Quality Field Sheet",
    description: "EPA sample field data sheet template for measuring pH, turbidity, and microplastics in urban creeks.",
    primaryCategory: "Conservation",
    tags: ["Conservation", "Data Analysis"],
    downloadLink: "https://www.epa.gov/sites/default/files/documents/sample-field-data-sheet.pdf"
  },
  {
    id: 4,
    title: "Green Infrastructure Toolkit",
    description: "EPA-endorsed checklist and best practices for installing rain gardens and bioswales.",
    primaryCategory: "Conservation",
    tags: ["Conservation", "Urban Planning"],
    downloadLink: "https://www.epa.gov/green-infrastructure/gi_checklist.pdf"
  },
  
  // Adventure
  {
    id: 5,
    title: "Night Hike Safety Checklist",
    description: "REI's expert guide to planning and conducting safe after-dark hikes in Redwood and beyond.",
    primaryCategory: "Adventure",
    tags: ["Adventure", "Risk Management"],
    downloadLink: "https://www.rei.com/learn/expert-advice/night-hiking-safety.html"
  },
  {
    id: 6,
    title: "Backpacking Essentials List",
    description: "Complete gear and planning checklist for multi-day backpacking trips in Northern California.",
    primaryCategory: "Adventure",
    tags: ["Adventure", "Planning"],
    downloadLink: "https://www.rei.com/learn/expert-advice/backpacking-checklist.html"
  },
  {
    id: 7,
    title: "Kayaking Safety & Skills",
    description: "American Canoe Association primer on paddling techniques, equipment and safety protocols.",
    primaryCategory: "Adventure",
    tags: ["Adventure", "Water Safety"],
    downloadLink: "https://www.americancanoe.org/page/splash%20and%20paddlesafety"
  },
  
  // Leadership
  {
    id: 8,
    title: "Youth Leadership Reflection Workbook",
    description: "Self-assessment prompts and action plans for students leading community-based projects.",
    primaryCategory: "Leadership",
    tags: ["Leadership", "Communication"],
    downloadLink: "https://www.youth.gov/sites/default/files/YouthLeadershipReflectionGuide.pdf"
  },
  {
    id: 9,
    title: "Nonprofit Leadership Toolkit",
    description: "Stanford Social Innovation Review's guide to governance, fundraising and team development.",
    primaryCategory: "Leadership",
    tags: ["Leadership", "Organizational Development"],
    downloadLink: "https://ssir.org/articles/entry/leadership_in_nonprofit_organizations"
  },
  {
    id: 10,
    title: "Conflict Resolution Guide",
    description: "MindTools' step-by-step process for mediating group disagreements and building consensus.",
    primaryCategory: "Leadership",
    tags: ["Leadership", "Team Building"],
    downloadLink: "https://www.mindtools.com/pages/article/newLDR_81.htm"
  },
  
  // Safety
  {
    id: 11,
    title: "Emergency Preparedness Checklist",
    description: "FEMA's comprehensive household emergency plan and supply list, tailored for California wildfire zones.",
    primaryCategory: "Safety",
    tags: ["Safety", "First Aid"],
    downloadLink: "https://www.ready.gov/sites/default/files/2021-10/ready_checklist.pdf"
  },
  {
    id: 12,
    title: "Personal First Aid Kit List",
    description: "American Red Cross breakdown of essential first-aid supplies for field-based youth programs.",
    primaryCategory: "Safety",
    tags: ["Safety", "First Aid"],
    downloadLink: "https://www.redcross.org/content/dam/redcross/atg/pdfs/Preparedness_-_General/FirstAid_Supplies_List.pdf"
  },
  {
    id: 13,
    title: "Extreme Heat Action Guide",
    description: "CDC's steps for prevention, response and community outreach during heat waves.",
    primaryCategory: "Safety",
    tags: ["Safety", "Public Health"],
    downloadLink: "https://www.cdc.gov/disasters/extremeheat/heatt_guide.html"
  }
];

// All available categories
const categories = ["All", "Conservation", "Adventure", "Leadership", "Safety"];

const DownloadableResources = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredResources, setFilteredResources] = useState(resources);
  
  // Filter resources based on active category and search query
  useEffect(() => {
    const filtered = resources.filter(resource => {
      // Filter by category
      const categoryMatch = activeCategory === "All" || resource.primaryCategory === activeCategory;
      
      // Filter by search query
      const searchMatch = 
        searchQuery === "" || 
        resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        resource.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        resource.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      
      return categoryMatch && searchMatch;
    });
    
    setFilteredResources(filtered);
  }, [activeCategory, searchQuery]);
  
  // Group resources by primary category
  const groupedResources = filteredResources.reduce((acc, resource) => {
    if (!acc[resource.primaryCategory]) {
      acc[resource.primaryCategory] = [];
    }
    acc[resource.primaryCategory].push(resource);
    return acc;
  }, {});
  
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.1 
      } 
    }
  };
  
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { 
        type: "spring",
        stiffness: 100,
        damping: 12
      }
    }
  };
  
  return (
    <section className="py-16 bg-gradient-to-b from-sky-50 to-white">
      <div className="section-container">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-3 py-1 bg-forest/10 text-forest text-sm font-medium rounded-full mb-3">
            RESOURCES
          </span>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Downloadable Resources</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Access our curated collection of guides, templates, and checklists to enhance your outdoor adventures and conservation efforts.
          </p>
        </motion.div>
        
        {/* Search and Filter */}
        <div className="mb-8 space-y-4">
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              type="text"
              placeholder="Search resources..."
              className="pl-10 pr-10 py-2 border-gray-300 rounded-full focus:ring-forest focus:border-forest"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button 
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                onClick={() => setSearchQuery("")}
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          
          <div className="flex flex-wrap justify-center gap-2">
            <div className="flex items-center mr-2">
              <Filter className="h-4 w-4 mr-1 text-gray-500" />
              <span className="text-sm text-gray-500">Filter by:</span>
            </div>
            {categories.map(category => (
              <Button
                key={category}
                variant={activeCategory === category ? "default" : "outline"}
                className={`rounded-full text-sm px-4 py-1 ${
                  activeCategory === category 
                    ? "bg-forest hover:bg-forest-dark text-white" 
                    : "text-gray-600 hover:text-forest border-gray-300"
                }`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
        
        {/* Resources by Category */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory + searchQuery}
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="space-y-8"
          >
            {Object.keys(groupedResources).length > 0 ? (
              Object.entries(groupedResources).map(([category, categoryResources]) => (
                <div key={category} className="space-y-4">
                  <h3 className="text-xl font-bold text-gray-700 border-b border-gray-200 pb-2">
                    {category}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {categoryResources.map(resource => (
                      <motion.div
                        key={resource.id}
                        variants={itemVariants}
                        className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 border border-gray-100"
                      >
                        <div className="p-6">
                          <h4 className="text-lg font-bold text-gray-800 mb-2">{resource.title}</h4>
                          <p className="text-gray-600 mb-4 italic text-sm">{resource.description}</p>
                          
                          <div className="flex flex-wrap items-center gap-2 mb-4">
                            <div className="flex items-center">
                              <Tag className="h-3 w-3 mr-1 text-gray-500" />
                              <span className="text-xs text-gray-500">Tags:</span>
                            </div>
                            {resource.tags.map((tag, index) => (
                              <span 
                                key={index}
                                className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                          
                          <a 
                            href={resource.downloadLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center text-forest hover:text-forest-dark transition-colors"
                          >
                            <Download className="h-4 w-4 mr-1" />
                            <span className="text-sm">Download Resource</span>
                          </a>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              ))
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-12"
              >
                <p className="text-gray-500">No resources found matching your criteria.</p>
                <Button 
                  variant="outline" 
                  className="mt-4"
                  onClick={() => {
                    setActiveCategory("All");
                    setSearchQuery("");
                  }}
                >
                  Reset Filters
                </Button>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default DownloadableResources;
