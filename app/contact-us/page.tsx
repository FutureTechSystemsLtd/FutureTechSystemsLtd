'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BackToTop from '@/components/BackToTop';
import BackButton from '@/components/BackButton';

const services = [
  'CCTV Cameras',
  'Fire Alarm (HMO)',
  'Fire Extinguisher',
  'PAT Testing',
  'Electric Certificate',
  'Gas Certificate',
  'Electrical Work',
  'Emergency Light',
  'Networking',
  'Video Door Entry',
  'Building Works',
  'General Inquiry',
  'Other',
];

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState<{[key: string]: string}>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.subject) {
      newErrors.subject = 'Subject is required';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }

    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const validationErrors = validateForm();
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to send message');
      }
      
      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
      
      // Clear success message after 5 seconds
      setTimeout(() => {
        setSubmitStatus('idle');
      }, 5000);
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-white">
      <Header />

      {/* Title Section */}
  

      {/* Map Section */}
      <section className="py-20" style={{ backgroundImage: 'url(/assets/carousel/map.webp)', backgroundSize: 'cover', backgroundPosition: '0 0', backgroundRepeat: 'no-repeat' }}>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Google Map */}
            <div className="w-full flex justify-center">
              <div className="gmap" style={{ 
                borderRadius: '50%', 
                height: '300px', 
                width: '300px', 
                border: '10px solid #f6f5f0', 
                boxShadow: '0px 0px 3px 3px #e7e4dc',
                overflow: 'hidden',
                position: 'relative'
              }}>
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2485.529624279096!2d-0.37638632299444885!3d51.46679211366836!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48760cd38b24f8fd%3A0x381005e9c6a114b9!2s1st%20Floor%2C%20Ebury%20Business%20Centre%2C%20161-163%20Staines%20Rd%2C%20Hounslow%20TW3%203JZ%2C%20UK!5e0!3m2!1sen!2s!4v1761642867494!5m2!1sen!2s" 
                  style={{ 
                    border: 0, 
                    borderRadius: '50%',
                    height: '280px',
                    width: '300px'
                  }} 
                  allowFullScreen={true}
                ></iframe>
              </div>
            </div>

            {/* Contact Information */}
            <div className="map-content flex items-center">
              <div>
                <address className="not-italic">
                  <h1 className="text-3xl font-bold mb-4"><strong className='text-black'>Future Tech Systems Limited</strong>
                  </h1>
                  <div className="space-y-2 text-lg">
                    <p className="font-semibold">Suite No.6</p>
                    <p className="font-semibold">1st Floor 161-163 Staines Rd</p>
                    <p className="font-semibold">Hounslow</p>
                    <p className="font-semibold">TW3 3JZ</p>
                    <p className="font-semibold mt-4">
                      tel: <a href="tel:07896145668" className="text-primary hover:underline">0789 614 5668</a>
                    </p>
                    <p className="font-semibold mt-4">
                      email: <a href="mailto:miannavid131@yahoo.com" className="text-primary hover:underline">miannavid131@yahoo.com</a>
                    </p>
                  </div>
                </address>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact-page" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Get in Touch</h2>
            <p className="lead text-xl text-gray-600">
              Please fill out this form and we'll be in touch as soon as possible. Thank you.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Left Column - Form Fields */}
              <div className="space-y-6">
                <div className="form-group">
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Your Name (required)
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-2 ${
                      errors.name ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-primary'
                    }`}
                    placeholder="Your Name"
                  />
                  {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                </div>

                <div className="form-group">
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Your Email (required)
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-2 ${
                      errors.email ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-primary'
                    }`}
                    placeholder="Your Email"
                  />
                  {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                </div>

                <div className="form-group">
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Phone Number"
                  />
                </div>
              </div>

              {/* Right Column - Form Fields */}
              <div className="space-y-6">
                <div className="form-group">
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                    Subject (required)
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 bg-white border rounded-md focus:outline-none focus:ring-2 ${
                      errors.subject ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-primary'
                    }`}
                  >
                    <option value="">Select a subject</option>
                    {services.map((service) => (
                      <option key={service} value={service.toLowerCase().replace(/\s+/g, '-')}>
                        {service}
                      </option>
                    ))}
                  </select>
                  {errors.subject && <p className="text-red-500 text-sm mt-1">{errors.subject}</p>}
                </div>

                <div className="form-group">
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={10}
                    value={formData.message}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-2 ${
                      errors.message ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-primary'
                    }`}
                    placeholder="Message"
                  ></textarea>
                  {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
                </div>

                <div className="form-group">
                  {submitStatus === 'success' && (
                    <div className="mb-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded-md">
                      Thank you! Your message has been sent successfully. We'll be in touch soon.
                    </div>
                  )}
                  {submitStatus === 'error' && (
                    <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-md">
                      There was an error sending your message. Please try again or contact us directly.
                    </div>
                  )}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-primary text-white py-3 px-6 rounded-md hover:bg-primary-hover transition-colors font-semibold text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Sending...' : 'Submit Message'}
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </section>

      <Footer />
      <BackToTop />
      <BackButton />
    </main>
  );
}
