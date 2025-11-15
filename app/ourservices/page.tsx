'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BackToTop from '@/components/BackToTop';
import BackButton from '@/components/BackButton';
import Link from 'next/link';

const services = [
  {
    title: 'CCTV CAMERAS',
    image: '/assets/services/cctv-cameras/o.webp',
    link: '/services/cctv-cameras',
  },
  {
    title: 'FIRE ALARM (HMO)',
    image: '/assets/services/fire-alarm-hmo/41CDEWGTyhL._AC_.webp',
    link: '/services/fire-alarm-hmo',
  },
  {
    title: 'FIRE EXTINGUISHER',
    image: '/assets/services/fire-extinguisher/61uKSarchFL._AC_SX679_.webp',
    link: '/services/fire-extinguisher',
  },
  {
    title: 'PAT TESTING',
    image: '/assets/services/pat-testing/Failed-Passed-A-1024x480.webp',
    link: '/services/pat-testing',
  },
  {
    title: 'ELECTRIC CERTIFICATE',
    image: '/assets/services/electric-certificate/eicr-certificates-st-albans.webp',
    link: '/services/electric-certificate',
  },
  {
    title: 'GAS CERTIFICATE',
    image: '/assets/services/gas-certificate/Gas-safety-certficate.webp',
    link: '/services/gas-certificate',
  },
  {
    title: 'ELECTRICAL WORK',
    image: '/assets/services/electrical-work/414935943854833393825_68249-494654209AE72-3960-4107-B9F8-BA023209FD76.webp',
    link: '/services/electrical-work',
  },
  {
    title: 'EMERGENCY LIGHT',
    image: '/assets/services/emergency-light/emergency.webp',
    link: '/services/emergency-light',
  },
  {
    title: 'NETWORKING',
    image: '/assets/services/networking/a14a.webp',
    link: '/services/networking',
  },
  {
    title: 'VIDEO DOOR ENTRY',
    image: '/assets/services/video-door-entry/APKIT-01-500x500.webp',
    link: '/services/video-door-entry',
  },
  {
    title: 'BUILDING WORKS',
    image: '/assets/services/building-works/building-works.webp',
    link: '/services/building-works',
  },
];

export default function OurServices() {
  return (
    <main className="min-h-screen bg-white">
      <Header />

      {/* Hero Section - Full width image */}
      <section id="main-slider" className="no-margin relative w-full" style={{ aspectRatio: '16/9', overflow: 'hidden' }}>
        <div
          className="w-full h-full bg-cover bg-center"
          style={{ 
            backgroundImage: 'url(/assets/carousel/city_view.webp)',
            aspectRatio: '16/9'
          }}
        />
      </section>

      {/* Intro Section - Purple background */}
      <section className="primary-bg">
        <div className="container mx-auto px-4 py-20">
          <div className="section-header center">
            <h2 className="section-title text-center text-white text-4xl font-semibold mb-8">Services</h2>
          </div>
          
          <div className="col-sm-8 col-sm-offset-2 bottom-space mx-auto text-white text-center">
            <p className="mb-4 text-justify" style={{ fontSize: '16px', lineHeight: '24px' }}>
              Offering a range of Fire Safety Services to certify compliance for your business, we endeavour to ensure your business and our working relationship continue unhindered. Experience extending across a broad range of industry sectors from retail to healthcare, utilities to leisure, Future Tech Systems Limited are sure to create the best combination of fire safety services to suit your needs.
            </p>
            <p className="mb-4 text-justify" style={{ fontSize: '16px', lineHeight: '24px' }}>
              Where we differ from many of our competitors is our ability to manage projects as an integrated solution, advising on all matters relating to loss prevention, security and fire safety.
            </p>
            <p className="text-justify" style={{ fontSize: '16px', lineHeight: '24px' }}>
              Effectively, a design and installation team providing the very best guidance for both pro-active and reactive systems, our team of engineers are experienced and qualified in all aspects of the services we provide.
            </p>
          </div>
        </div>
        
        {/* Service Parallax Sections */}
        {services.map((service, index) => (
          <div 
            key={index}
            className="parallax"
            style={{
              backgroundImage: `url(${service.image})`
            }}
          >
            <div className="centered">
              <h2 className="text-4xl font-bold">
                {service.title}
              </h2>
              <Link 
                href={service.link}
                className="btn-white inline-block"
              >
                Find out more
              </Link>
            </div>
          </div>
        ))}
      </section>

      <Footer />
      <BackToTop />
      <BackButton />
    </main>
  );
}
