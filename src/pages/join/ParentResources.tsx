
import React from 'react';
import PageLayout from '@/components/PageLayout';
import { Download } from 'lucide-react';

const ParentResources = () => {
  return (
    <PageLayout
      title="Parent Resources"
      subtitle="Important forms and information for parents and guardians"
      backgroundImage="https://images.unsplash.com/photo-1519340241574-2cec6aef0c01?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80"
    >
      <section className="py-16">
        <div className="section-container">
          <div className="space-y-12">
            {/* Downloadable Forms Section */}
            <div className="bg-white rounded-lg shadow-md p-8">
              <h2 className="text-2xl font-bold text-forest mb-6">Downloadable Forms</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Permission Slip */}
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-xl font-semibold mb-4">Backpacking Trip Permission Slip</h3>
                  <p className="text-gray-600 mb-4">Comprehensive permission slip covering all aspects of backpacking trips, including liability waivers and medical authorization.</p>
                  <a 
                    href="/downloads/permission-slip.pdf" 
                    className="inline-flex items-center text-forest hover:text-forest-dark transition-colors"
                    download
                  >
                    <Download className="h-5 w-5 mr-2" />
                    Download Permission Slip
                  </a>
                </div>

                {/* Safety Policy */}
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-xl font-semibold mb-4">Trip Safety Policy</h3>
                  <p className="text-gray-600 mb-4">Detailed safety guidelines and procedures for all club activities, including emergency protocols and risk management.</p>
                  <a 
                    href="/downloads/safety-policy.pdf" 
                    className="inline-flex items-center text-forest hover:text-forest-dark transition-colors"
                    download
                  >
                    <Download className="h-5 w-5 mr-2" />
                    Download Safety Policy
                  </a>
                </div>
              </div>
            </div>

            {/* Medical Information */}
            <div className="bg-white rounded-lg shadow-md p-8">
              <h2 className="text-2xl font-bold text-forest mb-6">Medical Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold mb-4">Required Medical Forms</h3>
                  <ul className="list-disc list-inside text-gray-600 space-y-2">
                    <li>Emergency Contact Information</li>
                    <li>Medical History & Allergies</li>
                    <li>Insurance Information</li>
                    <li>Medication Authorization</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-4">Health Requirements</h3>
                  <ul className="list-disc list-inside text-gray-600 space-y-2">
                    <li>Physical exam within 12 months</li>
                    <li>Current tetanus vaccination</li>
                    <li>Any required medications</li>
                    <li>Special dietary needs</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Trip Information */}
            <div className="bg-white rounded-lg shadow-md p-8">
              <h2 className="text-2xl font-bold text-forest mb-6">Trip Information</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold mb-4">What to Expect</h3>
                  <ul className="list-disc list-inside text-gray-600 space-y-2">
                    <li>Pre-trip orientation meetings</li>
                    <li>Required gear list</li>
                    <li>Training requirements</li>
                    <li>Weather preparation</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-4">Parent Responsibilities</h3>
                  <ul className="list-disc list-inside text-gray-600 space-y-2">
                    <li>Review all trip information</li>
                    <li>Ensure proper gear</li>
                    <li>Provide emergency contact info</li>
                    <li>Attend mandatory meetings</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default ParentResources;
