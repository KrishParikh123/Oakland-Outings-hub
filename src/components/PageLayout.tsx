
import React from 'react';
import MainNav from './MainNav';
import Footer from './Footer';

interface PageLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
  backgroundImage?: string;
}

const PageLayout: React.FC<PageLayoutProps> = ({ 
  children, 
  title, 
  subtitle, 
  backgroundImage = "https://images.pexels.com/photos/1365425/pexels-photo-1365425.jpeg?cs=srgb&dl=pexels-sanmane-1365425.jpg&fm=jpg" 
}) => {
  return (
    <div className="min-h-screen flex flex-col">
      <MainNav />
      
      <div 
        className="relative py-20 bg-cover bg-center"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        
        <div className="section-container relative z-10 text-center text-white">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{title}</h1>
          {subtitle && <p className="text-xl md:text-2xl max-w-3xl mx-auto">{subtitle}</p>}
        </div>
      </div>
      
      <main className="flex-grow">
        {children}
      </main>
      
      <Footer />
    </div>
  );
};

export default PageLayout;
