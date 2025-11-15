import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BackToTop from '@/components/BackToTop';
import BackButton from '@/components/BackButton';
import Link from 'next/link';

export default function Careers() {
  const benefits = [
    'Competitive salary packages',
    'Comprehensive training programs',
    'Career development opportunities',
    'Health and safety first approach',
    'Supportive team environment',
    'Employee recognition programs',
  ];

  return (
    <main className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="relative w-full" style={{ aspectRatio: '16/9', overflow: 'hidden' }}>
        <div
          className="w-full h-full bg-cover bg-center"
          style={{ 
            backgroundImage: 'url(/assets/carousel/Slider-3.webp)',
            aspectRatio: '16/9'
          }}
        />
      </section>

      {/* Content Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">Careers at Future Tech Systems Limited</h1>
            <p className="text-xl text-gray-600">
              Join our team and help us make the world a safer place
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">Why Work with Us?</h2>
              <p className="text-gray-700 mb-6 text-justify">
                At Future Tech Systems Limited, we believe that our success is built on the dedication and expertise of our team. We are always looking for passionate professionals who share our commitment to excellence in fire safety, sound and security solutions.
              </p>
              <p className="text-gray-700 text-justify">
                We offer a dynamic work environment where innovation, teamwork, and professional growth are highly valued. If you're looking for a rewarding career in the security industry, we'd love to hear from you.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">What We Offer</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center">
                    <div className="mr-4 text-primary">
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">Current Openings</h2>
              <p className="text-gray-700 mb-6 text-justify">
                We currently don't have any open positions, but we're always interested in hearing from talented individuals who are passionate about fire safety, sound and security solutions.
              </p>
              <div className="bg-primary bg-opacity-10 border border-primary border-opacity-20 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Interested in joining our team?</h3>
                <p className="text-gray-700 mb-4 text-justify">
                  Even if there are no current openings, feel free to send us your CV through our contact form:
                </p>
                <Link
                  href="/contact-us"
                  className="inline-block bg-primary text-white px-6 py-3 rounded-md hover:bg-opacity-25 transition-colors font-semibold"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <BackToTop />
      <BackButton />
    </main>
  );
}
