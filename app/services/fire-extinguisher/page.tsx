'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BackToTop from '@/components/BackToTop';
import ServiceBackButton from '@/components/ServiceBackButton';
import Link from 'next/link';

export default function FireExtinguisher() {
  return (
    <main className="min-h-screen flex flex-col bg-white">
      <Header />
      
      {/* Breadcrumb - only visible on mobile/tablet */}
      <section className="bg-gray-100 py-4 md:hidden">
        <div className="container mx-auto px-4">
          <div className="text-center text-sm text-gray-600">
            You are here : <Link href="/ourservices" className="text-primary hover:underline">Services</Link> &raquo; FIRE EXTINGUISHER
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="flex-1 py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row h-full">
            {/* Left Column - Image */}
            <div className="w-full md:w-1/2 mb-8 md:mb-0" style={{ minHeight: '400px' }}>
              <div 
                className="w-full h-full bg-cover bg-center rounded-lg overflow-hidden"
                style={{ 
                  backgroundImage: 'url(/assets/services/fire-extinguisher/61uKSarchFL._AC_SX679_.webp)',
                  minHeight: '400px',
                  backgroundSize: 'cover',
                  backgroundPosition: '50% 50%'
                }}
              />
            </div>
            
            {/* Right Column - Content */}
            <div className="w-full md:w-1/2 md:pl-8 flex items-center">
              <div className="space-y-6">
                <h1 className="text-3xl md:text-4xl font-semibold text-gray-800 text-center">FIRE EXTINGUISHER</h1>
                
                <div className="space-y-4 text-gray-700 text-center text-base">
                  <p className="text-justify">
                    Comprehensive fire extinguisher supply, installation, and maintenance services for your business.
                  </p>
                  
                  <p className="text-justify">
                    We provide fire extinguishers for all types of premises, ensuring compliance with fire safety regulations.
                  </p>
                  
                  <p className="text-justify">
                    Our certified technicians carry out regular servicing and maintenance to keep your extinguishers ready for use at all times.
                  </p>
                  
                  <p className="font-semibold text-primary text-justify">
                    Contact us for fire extinguisher supply and maintenance.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <BackToTop />
      <ServiceBackButton />
    </main>
  );
}

