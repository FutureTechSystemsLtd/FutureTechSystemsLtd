'use client';

import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';

export default function BackButton() {
  const router = useRouter();
  const pathname = usePathname();

  // Don't show on home page
  if (pathname === '/') {
    return null;
  }

  const handleBack = () => {
    router.back();
  };

  return (
    <button
      onClick={handleBack}
      className="fixed md:top-32 top-32 left-4 md:left-8 z-40 bg-primary text-white px-4 py-3 rounded-full shadow-xl hover:bg-primary-hover hover:shadow-2xl transition-all duration-300 flex items-center gap-2"
      aria-label="Go back"
      style={{
        boxShadow: '0 10px 25px rgba(165, 34, 142, 0.4)',
      }}
    >
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
      </svg>
      <span className="font-medium">Back</span>
    </button>
  );
}

