
import React from 'react';
import { Link } from 'react-router-dom';
import { TreePine, Mail, Instagram, Facebook, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-forest text-white">
      <div className="section-container py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center mb-4">
              <TreePine className="h-8 w-8" />
              <span className="ml-2 text-xl font-bold">Head-Royce Outdoor Adventure Club</span>
            </div>
            <p className="mb-6 text-gray-200">
              Explore the natural beauty of California through adventure 
              and environmental stewardship. Join us on our mission to connect students 
              with nature through education and adventure.
            </p>
            <div className="flex items-center">
              <MapPin className="h-5 w-5 mr-2" />
              <span>Head-Royce School, Oakland, CA</span>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/about/mission" className="hover:text-sky-light transition-colors">Our Mission</Link>
              </li>
              <li>
                <Link to="/adventures/upcoming" className="hover:text-sky-light transition-colors">Upcoming Trips</Link>
              </li>
              <li>
                <Link to="/adventures/trails" className="hover:text-sky-light transition-colors">Trail Guides</Link>
              </li>
              <li>
                <Link to="/learn/conservation" className="hover:text-sky-light transition-colors">Conservation</Link>
              </li>
              <li>
                <Link to="/join/membership" className="hover:text-sky-light transition-colors">Join Us</Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-4">Connect With Us</h3>
            <div className="flex space-x-3 mb-4">
              <a href="#" className="p-2 bg-white bg-opacity-10 rounded-full hover:bg-opacity-20 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 bg-white bg-opacity-10 rounded-full hover:bg-opacity-20 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
            </div>
            <div className="flex items-center">
              <Mail className="h-5 w-5 mr-2" />
              <a href="mailto:outdoorclub@headroyce.org" className="hover:text-sky-light transition-colors">
                outdoorclub@headroyce.org
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white border-opacity-20 mt-8 pt-6 text-center text-sm text-gray-300">
          <p>&copy; {new Date().getFullYear()} Head-Royce Outdoor Adventure Club. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
