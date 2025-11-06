
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, TreePine } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4 md:justify-start md:space-x-10">
          <div className="flex justify-start lg:w-0 lg:flex-1">
            <Link to="/" className="flex items-center">
              <TreePine className="h-8 w-8 text-forest" />
              <span className="ml-2 text-xl font-bold text-forest">Oakland Outings Hub</span>
            </Link>
          </div>
          
          <div className="-mr-2 -my-2 md:hidden">
            <Button variant="ghost" onClick={toggleMenu} className="p-2">
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </Button>
          </div>
          
          <nav className="hidden md:flex space-x-10">
            <a href="#mission" className="text-base font-medium text-gray-700 hover:text-forest">
              Mission
            </a>
            <a href="#outings" className="text-base font-medium text-gray-700 hover:text-forest">
              Outings
            </a>
            <a href="#locations" className="text-base font-medium text-gray-700 hover:text-forest">
              Hiking Spots
            </a>
            <a href="#trips" className="text-base font-medium text-gray-700 hover:text-forest">
              Trip Ideas
            </a>
            <a href="#transport" className="text-base font-medium text-gray-700 hover:text-forest">
              Transportation
            </a>
          </nav>
        </div>
      </div>
      
      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="absolute top-0 inset-x-0 p-2 transition transform origin-top-right md:hidden z-50">
          <div className="rounded-lg shadow-lg ring-1 ring-black ring-opacity-5 bg-white divide-y-2 divide-gray-50">
            <div className="pt-5 pb-6 px-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <TreePine className="h-8 w-8 text-forest" />
                  <span className="ml-2 text-xl font-bold text-forest">Oakland Outings Hub</span>
                </div>
                <div className="-mr-2">
                  <Button variant="ghost" onClick={toggleMenu} className="p-2">
                    <X className="h-6 w-6" />
                  </Button>
                </div>
              </div>
              <div className="mt-6">
                <nav className="grid gap-y-8">
                  <a 
                    href="#mission" 
                    className="-m-3 p-3 flex items-center rounded-md hover:bg-gray-50"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <span className="ml-3 text-base font-medium text-gray-900">
                      Mission
                    </span>
                  </a>
                  <a 
                    href="#outings" 
                    className="-m-3 p-3 flex items-center rounded-md hover:bg-gray-50"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <span className="ml-3 text-base font-medium text-gray-900">
                      Outings
                    </span>
                  </a>
                  <a 
                    href="#locations" 
                    className="-m-3 p-3 flex items-center rounded-md hover:bg-gray-50"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <span className="ml-3 text-base font-medium text-gray-900">
                      Hiking Spots
                    </span>
                  </a>
                  <a 
                    href="#trips" 
                    className="-m-3 p-3 flex items-center rounded-md hover:bg-gray-50"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <span className="ml-3 text-base font-medium text-gray-900">
                      Trip Ideas
                    </span>
                  </a>
                  <a 
                    href="#transport" 
                    className="-m-3 p-3 flex items-center rounded-md hover:bg-gray-50"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <span className="ml-3 text-base font-medium text-gray-900">
                      Transportation
                    </span>
                  </a>
                </nav>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
