'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { useConsultationModal } from '@/context/ConsultationContext';

export default function Navbar() {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const { openModal } = useConsultationModal();

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  const serviceItems = [
    { name: 'Year End Accounts', href: '/year-end-accounts' },
    { name: 'Taxation Services', href: '/taxation-services' },
    { name: 'Bookkeeping', href: '/bookkeeping' },
    { name: 'VAT Returns', href: '/vat-returns' },
    { name: 'Payroll', href: '/payroll' },
    { name: 'Tax Planning', href: '/tax-planning' },
    { name: 'Business Advisory', href: '/business-advisory' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-[#081423] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <div className="relative w-44 sm:w-52 h-12 sm:h-14">
              <Image
                src="/images/logo.png"
                alt="SKS ACCOUNTAX"
                fill
                priority
                className="object-contain object-left"
              />
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-8 text-xs font-bold tracking-wider">
            <Link
              href="/"
              className={`hover:text-blue-400 transition-colors uppercase ${
                pathname === '/' ? 'text-white' : 'text-slate-300'
              }`}
            >
              HOME
            </Link>

            <Link
              href="/about"
              className={`hover:text-blue-400 transition-colors uppercase ${
                pathname === '/about' || pathname === '/about-us'
                  ? 'text-white'
                  : 'text-slate-300'
              }`}
            >
              ABOUT US
            </Link>

            {/* SERVICES Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setServicesOpen(!servicesOpen)}
                className={`flex items-center gap-1.5 hover:text-blue-400 transition-colors uppercase focus:outline-none ${
                  serviceItems.some((item) => pathname === item.href)
                    ? 'text-white'
                    : 'text-slate-300'
                }`}
              >
                <span>SERVICES</span>
                <span className="text-[10px]">▼</span>
              </button>

              {servicesOpen && (
                <div className="absolute top-full left-0 mt-3 w-56 bg-white text-slate-800 rounded shadow-xl py-3 z-50 border border-slate-100">
                  {serviceItems.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setServicesOpen(false)}
                      className="block px-6 py-2.5 text-xs text-slate-800 hover:bg-slate-50 hover:text-blue-600 transition-colors font-medium tracking-normal"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/#testimonials"
              className="text-slate-300 hover:text-blue-400 transition-colors uppercase"
            >
              TESTIMONIALS
            </Link>

            <Link
              href="/blog"
              className={`hover:text-blue-400 transition-colors uppercase ${
                pathname === '/blog' ? 'text-white' : 'text-slate-300'
              }`}
            >
              BLOG
            </Link>
          </div>

          {/* Contact US Button */}
          <div className="hidden lg:flex items-center">
            <button
              type="button"
              onClick={() => openModal('General Consultation')}
              className="bg-white hover:bg-slate-100 text-slate-900 font-bold text-xs px-6 py-2.5 rounded transition-colors shadow-sm cursor-pointer"
            >
              Contact US
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-300 hover:text-white focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#081423] border-t border-slate-800 px-4 pt-3 pb-6 space-y-3">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-xs font-bold text-slate-200 uppercase"
          >
            HOME
          </Link>
          <Link
            href="/about"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-xs font-bold text-slate-200 uppercase"
          >
            ABOUT US
          </Link>
          <div className="py-2">
            <div className="text-xs font-bold text-slate-400 uppercase mb-2">SERVICES</div>
            <div className="pl-3 space-y-2 border-l border-slate-700">
              {serviceItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-xs text-slate-200 hover:text-blue-400 py-1"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
          <Link
            href="/#testimonials"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-xs font-bold text-slate-200 uppercase"
          >
            TESTIMONIALS
          </Link>
          <Link
            href="/blog"
            onClick={() => setMobileMenuOpen(false)}
            className={`block py-2 text-xs font-bold uppercase ${
              pathname === '/blog' ? 'text-white' : 'text-slate-200'
            }`}
          >
            BLOG
          </Link>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                openModal('General Consultation');
              }}
              className="inline-block bg-white text-slate-900 font-bold text-xs px-6 py-2.5 rounded cursor-pointer"
            >
              Contact US
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
