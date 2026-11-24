import React from 'react';
import Link from 'next/link';

export default function TopBar() {
  return (
    <div className="bg-[#e9edf2] text-[#172c3f] py-2.5 sm:py-3 px-4 border-b border-slate-200">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5 text-center">
        <span className="font-medium sm:font-semibold text-[#172c3f] text-xs sm:text-[13.5px] tracking-normal">
          Trusted Accountants &amp; Tax Advisers for UK Businesses and Individuals - Call us:{' '}
          <a href="tel:+447449300369" className="hover:underline font-bold text-[#1c2e4a]">
            +44 7449 300369
          </a>{' '}
          or Email us:{' '}
          <a href="mailto:info@sksaccountax.com" className="hover:underline font-bold text-[#1c2e4a]">
            info@sksaccountax.com
          </a>
        </span>
        <Link
          href="/#contact"
          className="bg-[#1c2e4a] hover:bg-[#142338] text-white font-bold px-4 py-1.5 sm:py-2 rounded text-xs sm:text-[12.5px] transition-colors whitespace-nowrap shadow-sm"
        >
          Schedule a Meeting
        </Link>
      </div>
    </div>
  );
}
