'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about-us' },
    { name: 'Services', href: '/ourservices' },
    { name: 'How to Reach Us?', href: '/contact-us' },
    { name: 'Careers', href: '/careers' },
  ];

  return (
    <header id="header" className="relative z-50">
      <nav className="navbar navbar-inverse navbar-fixed-top bg-gray-200 relative z-50" style={{ backgroundColor: '#F2F2F2', minHeight: '100px' }}>
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <Link href="/" className="flex items-center">
                <img 
                  src="/assets/logo/logo.webp" 
                  alt="Future Tech Systems Limited" 
                  className="h-auto sm:h-auto lg:h-auto w-auto logo object-contain"
                  style={{ width: '300px' }}
                />
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-gray-900 focus:outline-none rounded"
                aria-label="Toggle navigation"
                style={{ backgroundColor: '#000', color: '#fff', padding: '9px 10px' }}
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {isOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>

            {/* Desktop navigation */}
            <div className="hidden md:flex md:items-center md:space-x-1" style={{ marginTop: '25px' }}>
              {navigation.map((item) => {
                const isActive = pathname === item.href || 
                  (item.href !== '/' && pathname.startsWith(item.href));
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`px-3 py-3 text-sm font-medium transition-colors whitespace-nowrap ${
                      isActive 
                        ? 'text-gray-900 border-b-2 border-primary' 
                        : 'text-gray-900 border-b-2 border-gray-300 hover:border-primary'
                    }`}
                    style={{ 
                      padding: '10px 2px',
                      margin: '0 10px',
                      borderBottom: isActive ? '2px solid #a5228e' : '2px solid #DDD'
                    }}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Mobile navigation */}
          {isOpen && (
            <div className="lg:hidden pb-4 pt-4 relative z-50">
              {navigation.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`block px-3 py-3 text-sm font-medium text-gray-900 ${
                      isActive 
                        ? 'bg-primary bg-opacity-10' 
                        : 'hover:bg-gray-100'
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
