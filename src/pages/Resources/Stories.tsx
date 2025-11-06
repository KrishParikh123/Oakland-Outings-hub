
import React from 'react';
import PageLayout from '@/components/PageLayout';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import DownloadableResources from '@/components/DownloadableResources';

const featuredStories = [
  {
    id: 1,
    title: "How Monitoring Sausal Creek Landed My Stanford Internship",
    image: "https://images.unsplash.com/photo-1580154927222-33c95498471d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80",
    author: "Emily Chen, '26 | 3-year club member, UC Berkeley Environmental Science admit",
    category: "College Success",
    date: "May 2025",
    excerpt: "My journey from water quality testing in Dimond Canyon to a Stanford research internship...",
    downloadLink: "#water-quality-study-template"
  },
  {
    id: 2,
    title: "The Day We Planted 142 Oaks",
    image: "https://images.unsplash.com/photo-1565130838609-c3a86655db61?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80",
    author: "Jason Li, '25 | Club President",
    category: "Conservation Wins",
    date: "April 2025",
    excerpt: "How our club's highway 13 planting project became a model for urban forestry...",
    downloadLink: "#oakland-planting-guide"
  },
  {
    id: 3,
    title: "Finding My Voice on the Trail",
    image: "https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80",
    author: "Sophia Patel, '27 | New Member",
    category: "Trail Discoveries",
    date: "March 2025",
    excerpt: "How a night hike in Redwood Regional Park changed my perspective on leadership...",
    downloadLink: "#night-hike-guide"
  }
];

const Stories = () => {
  return (
    <PageLayout
      title="Adventure Stories"
      subtitle="Tales from the trail, written by our members"
      backgroundImage="https://images.unsplash.com/photo-1500964757637-c85e8a162699?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80"
    >
      <section className="py-16">
        <div className="section-container">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-forest">Featured Stories</h2>
            <div className="flex space-x-4">
              <button className="p-2 rounded-full bg-white shadow-md hover:bg-gray-100 transition-colors">
                <ChevronLeft className="h-5 w-5 text-forest" />
              </button>
              <button className="p-2 rounded-full bg-white shadow-md hover:bg-gray-100 transition-colors">
                <ChevronRight className="h-5 w-5 text-forest" />
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {featuredStories.map((story) => (
              <article key={story.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative h-64">
                  <img 
                    src={story.image} 
                    alt={story.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-4 left-4 bg-black bg-opacity-75 text-white px-3 py-1 rounded-full text-sm">
                    {story.category}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-forest mb-2">{story.title}</h3>
                  <div className="flex items-center mb-4">
                    <span className="text-sm text-gray-600">{story.author}</span>
                    <span className="mx-2">•</span>
                    <span className="text-sm text-gray-600">{story.date}</span>
                  </div>
                  <p className="text-gray-600 mb-4 line-clamp-3">{story.excerpt}</p>
                  <div className="flex space-x-4">
                    <a 
                      href={story.downloadLink}
                      className="inline-flex items-center text-forest hover:text-forest-dark transition-colors"
                    >
                      Download Template
                      <svg className="ml-1 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                      </svg>
                    </a>
                    <button className="inline-flex items-center text-forest hover:text-forest-dark transition-colors">
                      Share to Portfolio
                      <svg className="ml-1 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12">
            <h3 className="text-2xl font-bold text-forest mb-6">Categories</h3>
            <div className="flex flex-wrap gap-4">
              <button className="px-4 py-2 rounded-full bg-forest text-white hover:bg-forest-dark transition-colors">
                College Success
              </button>
              <button className="px-4 py-2 rounded-full bg-forest text-white hover:bg-forest-dark transition-colors">
                Trail Discoveries
              </button>
              <button className="px-4 py-2 rounded-full bg-forest text-white hover:bg-forest-dark transition-colors">
                Conservation Wins
              </button>
            </div>
          </div>

          <div className="mt-12">
            <h3 className="text-2xl font-bold text-forest mb-6">More Stories</h3>
            <div className="grid md:grid-cols-2 gap-8">
              {/* Add more stories here */}
            </div>
          </div>

          <div className="mt-12">
            <DownloadableResources />
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Stories;
