
import React from 'react';
import PageLayout from '@/components/PageLayout';

const Skills = () => {
  return (
    <PageLayout
      title="Outdoor Skills"
      subtitle="Learn essential techniques for outdoor adventures"
      backgroundImage="https://images.unsplash.com/photo-1533669955142-6a73332af4db?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80"
    >
      <section className="py-16">
        <div className="section-container">
          <h2 className="text-3xl font-bold text-center text-forest mb-12">Skill Workshops</h2>
          <p className="text-center text-lg text-gray-600">Outdoor skills content coming soon</p>
        </div>
      </section>
    </PageLayout>
  );
};

export default Skills;
