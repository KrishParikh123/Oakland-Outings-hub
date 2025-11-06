
import React from 'react';
import PageLayout from '@/components/PageLayout';

const SignUp = () => {
  return (
    <PageLayout
      title="Sign Up"
      subtitle="Register to join our upcoming adventures"
      backgroundImage="https://images.unsplash.com/photo-1506869640319-fe1a24fd76dc?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80"
    >
      <section className="py-16">
        <div className="section-container">
          <h2 className="text-3xl font-bold text-center text-forest mb-12">Registration</h2>
          <p className="text-center text-lg text-gray-600">Sign-up form coming soon</p>
        </div>
      </section>
    </PageLayout>
  );
};

export default SignUp;
