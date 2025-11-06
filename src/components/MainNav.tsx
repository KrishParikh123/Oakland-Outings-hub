import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuTrigger
} from "@/components/ui/navigation-menu";
import { TreePine, ChevronDown } from 'lucide-react';
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const MainNav: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={cn("navbar transition-all", scrolled ? "scrolled" : "not-scrolled")}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center">
            <Link to="/" className="flex items-center">
              <TreePine className="h-8 w-8 text-forest" />
              <span className="ml-2 text-xl font-bold text-[#1F3D2F]">Oakland Outings Hub</span>
            </Link>
          </div>
          
          <div className="hidden md:block">
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <Link to="/" className="nav-trigger">
                    Home
                  </Link>
                </NavigationMenuItem>
                
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="nav-trigger">
                    About Us
                  </NavigationMenuTrigger>
                  <NavigationMenuContent className="w-[400px] md:w-[500px] lg:w-[600px] p-4 bg-white shadow-lg rounded-md border border-gray-200 z-50">
                    <ul className="single-column">
                      <li>
                        <NavigationMenuLink asChild>
                          <Link to="/about/mission" className="dropdown-item">
                            <div className="text-base font-medium text-gray-900">Mission & Vision</div>
                            <p className="text-sm text-gray-500">Our purpose and vision</p>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                      <li><hr /></li>
                      <li>
                        <NavigationMenuLink asChild>
                          <Link to="/about/history" className="dropdown-item">
                            <div className="text-base font-medium text-gray-900">Our History</div>
                            <p className="text-sm text-gray-500">How we started and where we've been</p>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                      <li><hr /></li>
                      <li>
                        <NavigationMenuLink asChild>
                          <Link to="/about/leadership" className="dropdown-item">
                            <div className="text-base font-medium text-gray-900">Leadership Team</div>
                            <p className="text-sm text-gray-500">Meet our team</p>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
                
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="nav-trigger">
                    Adventures
                  </NavigationMenuTrigger>
                  <NavigationMenuContent className="w-[400px] md:w-[500px] lg:w-[600px] p-4 bg-white shadow-lg rounded-md border border-gray-200 z-50">
                    <ul className="single-column">
                      <li>
                        <NavigationMenuLink asChild>
                          <Link to="/adventures/upcoming" className="dropdown-item">
                            <div className="text-base font-medium text-gray-900">Upcoming Trips</div>
                            <p className="text-sm text-gray-500">
                              Calendar of events and sign-ups
                            </p>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                      <li><hr /></li>
                      <li>
                        <NavigationMenuLink asChild>
                          <Link to="/adventures/past" className="dropdown-item">
                            <div className="text-base font-medium text-gray-900">Past Galleries</div>
                            <p className="text-sm text-gray-500">
                              Photos and memories from previous trips
                            </p>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                      <li><hr /></li>
                      <li>
                        <NavigationMenuLink asChild>
                          <Link to="/adventures/trails" className="dropdown-item">
                            <div className="text-base font-medium text-gray-900">Trail Guides</div>
                            <p className="text-sm text-gray-500">
                              Database of local hiking spots
                            </p>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                      <li><hr /></li>
                      <li>
                        <NavigationMenuLink asChild>
                          <Link to="/adventures/backpacking" className="dropdown-item">
                            <div className="text-base font-medium text-gray-900">Backpacking</div>
                            <p className="text-sm text-gray-500">
                              Multi-day trip resources and itineraries
                            </p>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
                
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="nav-trigger">
                    Learn
                  </NavigationMenuTrigger>
                  <NavigationMenuContent className="w-[400px] md:w-[500px] lg:w-[600px] p-4 bg-white shadow-lg rounded-md border border-gray-200 z-50">
                    <ul className="single-column">
                      <li>
                        <NavigationMenuLink asChild>
                          <Link to="/learn/skills" className="dropdown-item">
                            <div className="text-base font-medium text-gray-900">Skills Workshops</div>
                            <p className="text-sm text-gray-500">
                              Navigation, gear, and outdoor skills
                            </p>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                      <li><hr /></li>
                      <li>
                        <NavigationMenuLink asChild>
                          <Link to="/learn/safety" className="dropdown-item">
                            <div className="text-base font-medium text-gray-900">Safety Guides</div>
                            <p className="text-sm text-gray-500">
                              First aid and emergency protocols
                            </p>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                      <li><hr /></li>
                      <li>
                        <NavigationMenuLink asChild>
                          <Link to="/learn/conservation" className="dropdown-item">
                            <div className="text-base font-medium text-gray-900">Conservation</div>
                            <p className="text-sm text-gray-500">
                              Environmental stewardship and education
                            </p>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
                
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="nav-trigger">
                    Join
                  </NavigationMenuTrigger>
                  <NavigationMenuContent className="w-[400px] md:w-[500px] lg:w-[600px] p-4 bg-white shadow-lg rounded-md border border-gray-200 z-50">
                    <ul className="single-column">
                      <li>
                        <NavigationMenuLink asChild>
                          <Link to="/join/signup" className="dropdown-item">
                            <div className="text-base font-medium text-gray-900">Sign-Up</div>
                            <p className="text-sm text-gray-500">
                              Join the club today
                            </p>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                      <li><hr /></li>
                      <li>
                        <NavigationMenuLink asChild>
                          <Link to="/join/ParentResources" className="dropdown-item">
                            <div className="text-base font-medium text-gray-900">Parent Resources</div>
                            <p className="text-sm text-gray-500">
                              Permission forms and policies
                            </p>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
                
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="nav-trigger">
                    Resources
                  </NavigationMenuTrigger>
                  <NavigationMenuContent className="w-[400px] md:w-[500px] lg:w-[600px] p-4 bg-white shadow-lg rounded-md border border-gray-200 z-50">
                    <ul className="single-column">
                      <li>
                        <NavigationMenuLink asChild>
                          <Link to="/blog/stories" className="dropdown-item">
                            <div className="text-base font-medium text-gray-900">Trail Stories</div>
                            <p className="text-sm text-gray-500">
                              Read student-written trail journals and adventure stories
                            </p>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                      <li><hr /></li>
                      <li>
                        <NavigationMenuLink asChild>
                          <Link to="/blog/advocacy" className="dropdown-item">
                            <div className="text-base font-medium text-gray-900">Advocacy</div>
                            <p className="text-sm text-gray-500">
                              Environmental articles and initiatives
                            </p>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
                
                <NavigationMenuItem>
                  <Link to="/contact" className="nav-trigger">
                    Contact
                  </Link>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </div>
          
          {/* Join button removed */}
          
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-gray-600 hover:text-forest"
            >
              {isMenuOpen ? (
                <span className="block h-6 w-6">✕</span>
              ) : (
                <div className="space-y-1.5">
                  <span className="block w-6 h-0.5 bg-gray-600"></span>
                  <span className="block w-6 h-0.5 bg-gray-600"></span>
                  <span className="block w-6 h-0.5 bg-gray-600"></span>
                </div>
              )}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link to="/" className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-forest">
              Home
            </Link>
            <div className="relative">
              <button className="w-full flex items-center justify-between px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-forest">
                <span>About Us</span>
                <ChevronDown className="h-4 w-4" />
              </button>
              <div className="pl-4">
                <Link to="/about/mission" className="block px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-forest">
                  Mission
                </Link>
                <Link to="/about/leadership" className="block px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-forest">
                  Leadership
                </Link>
                <Link to="/about/history" className="block px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-forest">
                  History
                </Link>
              </div>
            </div>
            <div className="relative">
              <button className="w-full flex items-center justify-between px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-forest">
                <span>Adventures</span>
                <ChevronDown className="h-4 w-4" />
              </button>
              <div className="pl-4">
                <Link to="/adventures/upcoming" className="block px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-forest">
                  Upcoming Trips
                </Link>
                <Link to="/adventures/past" className="block px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-forest">
                  Past Galleries
                </Link>
                <Link to="/adventures/trails" className="block px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-forest">
                  Trail Guides
                </Link>
                <Link to="/adventures/backpacking" className="block px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-forest">
                  Backpacking
                </Link>
              </div>
            </div>
            <Link to="/contact" className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-forest">
              Contact
            </Link>
            <div className="pt-4">
              <Button className="w-full bg-forest hover:bg-forest-dark">
                Join Us
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default MainNav;
