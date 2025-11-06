
import React from 'react';
import PageLayout from '@/components/PageLayout';

const Conservation = () => {
  return (
    <PageLayout
      title="Conservation"
      subtitle="Protecting the natural environment through education and action"
      backgroundImage="https://images.unsplash.com/photo-1511497584788-876760111969?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80"
    >
      <section className="py-16">
        <div className="section-container">
          <h2 className="text-3xl font-bold text-center text-forest mb-12">Environmental Stewardship</h2>
          <p className="text-center text-lg text-gray-600">Conservation projects and resources coming soon</p>
        </div>
      </section>
    </PageLayout>
  );
};

export default Conservation;
