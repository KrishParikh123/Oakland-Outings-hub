
import React from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { Edit } from 'lucide-react';

const StudentBlog: React.FC = () => {
  const blogPosts = [
    {
      id: 1,
      title: "Discovering Hidden Waterfalls in Redwood Regional Park",
      excerpt: "Last weekend, our group ventured off the main trail to discover a seasonal waterfall tucked away in a redwood grove...",
      author: "Emma J.",
      date: "May 3, 2024",
      image: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
      category: "Trail Logs"
    },
    {
      id: 2,
      title: "The Importance of Local Conservation Efforts",
      excerpt: "After participating in our trail clean-up initiative, I realized how much impact even small acts of conservation can have...",
      author: "Tyler W.",
      date: "April 18, 2024",
      image: "https://images.unsplash.com/photo-1482938289607-e9573fc25ebb?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
      category: "Environmental Advocacy"
    },
    {
      id: 3,
      title: "Q&A with East Bay Parks Ranger James Thompson",
      excerpt: "We had the chance to interview Ranger Thompson about his 15 years of experience protecting our local parks...",
      author: "Samantha L.",
      date: "April 5, 2024",
      image: "https://images.unsplash.com/photo-1513836279014-e9573fc25ebb?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
      category: "Interviews"
    }
  ];

  return (
    <section id="blog" className="py-16 bg-white">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-forest mb-4">Student Stories</h2>
          <div className="w-20 h-1 bg-forest mx-auto mb-6"></div>
          <p className="text-lg max-w-2xl mx-auto">
            First-hand accounts from our adventures and conservation efforts
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {blogPosts.map(post => (
            <Card key={post.id} className="overflow-hidden flex flex-col h-full">
              <div className="h-48 overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover"
                />
              </div>
              <CardHeader className="pb-2">
                <div className="bg-forest text-white text-xs inline-block px-2 py-1 rounded mb-2">
                  {post.category}
                </div>
                <CardTitle>{post.title}</CardTitle>
              </CardHeader>
              <CardContent className="pb-2 flex-grow">
                <p>{post.excerpt}</p>
              </CardContent>
              <CardFooter className="text-sm text-gray-600 pt-0 flex justify-between items-center">
                <div>
                  <span className="font-medium">{post.author}</span>
                  <span className="mx-2">•</span>
                  <span>{post.date}</span>
                </div>
                <a href="#" className="text-forest hover:underline">Read more</a>
              </CardFooter>
            </Card>
          ))}
        </div>
        
        <div className="mt-12 text-center space-y-6">
          <h3 className="text-xl font-bold text-forest">Share Your Adventure</h3>
          <p className="max-w-2xl mx-auto">
            Have a trail story, environmental observation, or conservation idea to share? We welcome contributions from all club members!
          </p>
          <Button className="bg-forest hover:bg-forest-dark">
            <Edit className="mr-2 h-4 w-4" />
            Submit Your Story
          </Button>
        </div>
      </div>
    </section>
  );
};

export default StudentBlog;
