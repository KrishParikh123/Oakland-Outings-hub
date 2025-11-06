
import React from 'react';
import PageLayout from '@/components/PageLayout';

const Membership = () => {
  return (
    <PageLayout
      title="Club Membership"
      subtitle="Join our outdoor adventure community"
      backgroundImage="https://images.unsplash.com/photo-1517457373958-b7bdd4587205?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80"
    >
      <section className="py-16">
        <div className="section-container">
          <h2 className="text-3xl font-bold text-center text-forest mb-12">Become a Member</h2>
          <p className="text-center text-lg text-gray-600">Membership information coming soon</p>
        </div>
      </section>
    </PageLayout>
  );
};

export default Membership;
