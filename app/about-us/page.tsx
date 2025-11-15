import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BackToTop from '@/components/BackToTop';
import BackButton from '@/components/BackButton';

export default function AboutUs() {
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
            <h1 className="text-4xl font-bold text-gray-800 mb-4">About Us</h1>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <p className="text-gray-700 mb-4 text-justify">
                  We provide services to Residential & Commercial Properties 24 hour and 365 days a year thereby protecting you & your property and delivering outstanding, dependable quality solutions by using a wide range of technologies.
                </p>
                <p className="text-gray-700 text-justify">
                  Offering solutions to a diverse customer-base, we provide complete integrated packages to our clients spanning all aspects of fire safety, sound and security systems.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md">
                <p className="text-gray-700 mb-4 text-justify">
                  Future Tech Systems Limited pursues excellence by operating a skilled team that supplies fire safety, sound and security services to customers' requirements. Meeting all contractual specifications and requirements on time every time and being customer focused, we deliver outstanding service and put our customers minds at ease.
                </p>
                <p className="text-gray-700 text-justify">
                  As a company policy we strive to continually improve our services and enhance customer satisfaction. Our Vision is to continue our growth with the same dedication and quality as we started, maintaining customer satisfaction as we have always done.
                </p>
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
