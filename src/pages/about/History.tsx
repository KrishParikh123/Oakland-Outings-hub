
import React from 'react';
import PageLayout from '@/components/PageLayout';

const History = () => {
  return (
    <PageLayout
      title="Our History"
      subtitle="The story of how our club began and where we've journeyed"
      backgroundImage="https://images.unsplash.com/photo-1526649661456-89c7ed4d00b8?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80"
    >
      <section className="py-16">
        <div className="section-container">
          <h2 className="text-3xl font-bold text-center text-forest mb-12">Our Journey</h2>
          {/* Content will go here */}
          <p className="text-center text-lg text-gray-600">History content coming soon</p>
        </div>
      </section>
    </PageLayout>
  );
};

export default History;
