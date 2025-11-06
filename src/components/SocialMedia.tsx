
import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Instagram, Facebook, Twitter } from 'lucide-react';

const SocialMedia: React.FC = () => {
  // Mock Instagram posts
  const instagramPosts = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1501854140801-50d01698950b?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
      caption: "Epic views from our Mount Diablo hike last weekend! #OaklandOutingsHub #BayAreaHiking",
      likes: 45,
      date: "2 days ago"
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1615729947596-a598e5de0ab3?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
      caption: "Trail maintenance day at Redwood Regional Park. Proud of our team for removing over 30 pounds of trash! #LeaveNoTrace #Conservation",
      likes: 38,
      date: "1 week ago"
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1482938289607-e9573fc25ebb?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
      caption: "Learning map & compass skills during our workshop yesterday. Essential knowledge for all hikers! #OutdoorSkills #Navigation",
      likes: 52,
      date: "2 weeks ago"
    }
  ];

  return (
    <section id="social" className="py-16 bg-sky-light">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-forest mb-4">Social Media</h2>
          <div className="w-20 h-1 bg-forest mx-auto mb-6"></div>
          <p className="text-lg max-w-2xl mx-auto">
            Connect with us online and share your own adventures
          </p>
        </div>
        
        <div className="flex flex-wrap justify-center gap-6 mb-12">
          <a href="#" className="flex items-center bg-forest hover:bg-forest-dark text-white px-6 py-3 rounded-full transition-colors">
            <Instagram className="h-5 w-5 mr-2" />
            <span>Follow on Instagram</span>
          </a>
          <a href="#" className="flex items-center bg-forest hover:bg-forest-dark text-white px-6 py-3 rounded-full transition-colors">
            <Facebook className="h-5 w-5 mr-2" />
            <span>Join Our Facebook Group</span>
          </a>
          <a href="#" className="flex items-center bg-forest hover:bg-forest-dark text-white px-6 py-3 rounded-full transition-colors">
            <Twitter className="h-5 w-5 mr-2" />
            <span>Follow on Twitter</span>
          </a>
        </div>
        
        <h3 className="text-2xl font-bold mb-8 text-center text-forest">Latest Instagram Posts</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {instagramPosts.map(post => (
            <Card key={post.id} className="overflow-hidden">
              <div className="h-64 overflow-hidden">
                <img 
                  src={post.image} 
                  alt="Instagram post" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardContent className="p-4">
                <p className="text-sm mb-2">{post.caption}</p>
                <div className="flex justify-between text-sm text-gray-500">
                  <span>{post.likes} likes</span>
                  <span>{post.date}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-10">
          <h4 className="font-bold text-lg mb-4">Share Your Adventures With Us</h4>
          <p className="text-lg font-bold text-forest mb-2">#OaklandOutingsHub</p>
          <p className="max-w-2xl mx-auto">
            Tag your photos with our hashtag and we might feature your adventure on our page!
          </p>
        </div>
      </div>
    </section>
  );
};

export default SocialMedia;
