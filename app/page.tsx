import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import BackToTop from '@/components/BackToTop';
import Link from 'next/link';

const services = [
  {
    title: 'CCTV Cameras',
    image: '/assets/services/cctv-cameras/o.webp',
    link: '/services/cctv-cameras',
  },
  {
    title: 'Fire Alarm (HMO)',
    image: '/assets/services/fire-alarm-hmo/41CDEWGTyhL._AC_.webp',
    link: '/services/fire-alarm-hmo',
  },
  {
    title: 'Fire Extinguisher',
    image: '/assets/services/fire-extinguisher/61uKSarchFL._AC_SX679_.webp',
    link: '/services/fire-extinguisher',
  },
  {
    title: 'PAT Testing',
    image: '/assets/services/pat-testing/Failed-Passed-A-1024x480.webp',
    link: '/services/pat-testing',
  },
  {
    title: 'Electric Certificate',
    image: '/assets/services/electric-certificate/eicr-certificates-st-albans.webp',
    link: '/services/electric-certificate',
  },
  {
    title: 'Gas Certificate',
    image: '/assets/services/gas-certificate/Gas-safety-certficate.webp',
    link: '/services/gas-certificate',
  },
  {
    title: 'Electrical Work',
    image: '/assets/services/electrical-work/414935943854833393825_68249-494654209AE72-3960-4107-B9F8-BA023209FD76.webp',
    link: '/services/electrical-work',
  },
  {
    title: 'Emergency Light',
    image: '/assets/services/emergency-light/emergency.webp',
    link: '/services/emergency-light',
  },
  {
    title: 'Networking',
    image: '/assets/services/networking/a14a.webp',
    link: '/services/networking',
  },
  {
    title: 'Video Door Entry',
    image: '/assets/services/video-door-entry/APKIT-01-500x500.webp',
    link: '/services/video-door-entry',
  },
  {
    title: 'Building Works',
    image: '/assets/services/building-works/building-works.webp',
    link: '/services/building-works',
  },
];

const testimonials = [
  {
    image: '/assets/testimonials/default-placeholder-businessman-half-length-portr-vector-21181752.avif',
    text: 'Future Tech Systems Limited were very professional and friendly when we contacted them regarding updating our CCTV system',
    author: 'Bridge Properties',
    role: 'Mr. Shah',
  },
  {
    image: '/assets/testimonials/default-placeholder-businessman-half-length-portr-vector-21181752.avif',
    text: 'We\'ve had many years of excellent service from Future Tech Systems Limited, Navid and his team really are efficient and tidy! Keep up the good work.',
    author: 'Talha Motors',
    role: 'Mr. Tariq, Director',
  },
  {
    image: '/assets/testimonials/default-avatar-photo-placeholder-icon-grey-vector-38594401.avif',
    text: 'They provided simple but comprehensive and clear training on our new Video Door Entry system',
    author: 'Mian Azhar Ali',
    role: '',
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <Hero />

      {/* Services Section */}
      <section id="services" className="service-item py-20" style={{ backgroundColor: 'rgba(165, 34, 142, 0.85)' }}>
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-12 text-white">
            <p className="lead text-base mb-4 text-justify" style={{ fontSize: '16px', lineHeight: '24px' }}>
              Future Tech Systems Limited is a provider of fire safety, sound and security systems with quality, value and
              above all a reliable service at the core of our ethos. Future Tech Systems Limited pursues excellence by
              operating a skilled team that supplies fire safety, sound and security services to customers' requirements. We assess
              security risks and work with customers to develop a solution to meet their needs no matter how small
              or large the project.
            </p>
            <p className="lead text-base text-justify" style={{ fontSize: '16px', lineHeight: '24px' }}>
              Future Tech Systems Limited provides a full range of electronic security solutions. We
              design/install/commission and maintain the following:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="flex items-start overflow-hidden"
                style={{ position: 'relative' }}
              >
                {/* Service Image */}
                <div className="flex-shrink-0" style={{ width: '220px', height: '220px' }}>
                  <Link href={service.link}>
                    <div 
                      className="service-image"
                      style={{ 
                        backgroundImage: `url(${service.image})`,
                        width: '220px',
                        height: '220px',
                        borderRadius: '50%',
                        backgroundSize: 'cover',
                        backgroundPosition: 'center'
                      }}
                    />
                  </Link>
                </div>
                
                {/* Content */}
                <div className="flex-grow p-6" style={{ position: 'relative', minHeight: '220px' }}>
                  <Link href={service.link}>
                    <h2 className="text-xl font-semibold mb-2 text-white">
                      {service.title}
                    </h2>
                  </Link>
                  <Link
                    href={service.link}
                    className="text-sm italic absolute"
                    style={{ 
                      bottom: '10px',
                      padding: '5px 10px',
                      textDecoration: 'none',
                      backgroundColor: 'white',
                      color: 'black',
                      borderRadius: '20px'
                    }}
                  >
                    Read More
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">What our client says</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="clients-comments bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition-shadow"
              >
                <div className="mb-4 flex justify-center">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.author}
                    className="rounded-full h-20 w-20 object-cover"
                  />
                </div>
                <h3 className="text-gray-700 mb-4 italic">
                  <p>{testimonial.text}</p>
                </h3>
                <h4 className="font-semibold text-gray-800">
                  {testimonial.author}{testimonial.role ? ` - ${testimonial.role}` : ''}
                </h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section id="partner" className="py-20 text-white" style={{ backgroundImage: 'url(/assets/partners/partner_bg.webp)', backgroundSize: 'cover', backgroundPosition: '50% 50%', backgroundRepeat: 'no-repeat' }}>
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-white">Our Partners</h2>
            <p className="lead text-xl mb-2">Become A Future Tech Systems Limited Business Partner</p>
            <p className="lead text-lg mb-6">Contact us to find out how we can benefit you as a business partner.</p>
            <Link href="/contact-us">
              <button className="bg-white text-primary px-8 py-3 rounded-md font-semibold text-lg hover:bg-gray-100 transition-colors">
                Contact Us
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Info Section */}
      <section id="conatcat-info" className="py-8" style={{ backgroundColor: '#fff', padding: '30px 0' }}>
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="contact-info flex items-start">
              <div className="mr-4 flex-shrink-0" style={{ 
                width: '60px',
                height: '60px',
                fontSize: '40px',
                lineHeight: '60px',
                color: '#fff',
                background: '#000',
                textAlign: 'center',
                borderRadius: '10px'
              }}>
                📞
              </div>
              <div>
                <h2 className="text-2xl font-semibold mb-2 text-black">Have a question or need a custom quote?</h2>
                <p className="text-base text-black">
                  Contact us on tel: <a href="tel:07896145668" className="text-primary hover:underline">0789 614 5668</a> or email us at <a href="mailto:miannavid131@yahoo.com" className="text-primary hover:underline">miannavid131@yahoo.com</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <BackToTop />
    </main>
  );
}
