'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { Phone, Mail } from 'lucide-react';

export default function ContactStrip() {
  const pathname = usePathname();

  // If on about page, ContactStrip is placed inside the page in its exact layout position
  if (pathname === '/about' || pathname === '/about-us') {
    return null;
  }

  return (
    <div className="bg-[#eef2f6] py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-16 text-slate-900">
        <span className="font-bold text-base tracking-normal">
          Get in Touch
        </span>

        <a
          href="tel:+447449300369"
          className="flex items-center gap-3 text-sm font-bold text-slate-900 hover:text-blue-600 transition-colors"
        >
          <div className="w-9 h-9 rounded-full bg-[#1c2b3d] text-white flex items-center justify-center shrink-0">
            <Phone className="w-4 h-4 fill-current" />
          </div>
          <span>+44 7449 300369</span>
        </a>

        <a
          href="mailto:info@sksaccountax.com"
          className="flex items-center gap-3 text-sm font-bold text-slate-900 hover:text-blue-600 transition-colors"
        >
          <div className="w-9 h-9 rounded-full bg-[#1c2b3d] text-white flex items-center justify-center shrink-0">
            <Mail className="w-4 h-4" />
          </div>
          <span>info@sksaccountax.com</span>
        </a>
      </div>
    </div>
  );
}
