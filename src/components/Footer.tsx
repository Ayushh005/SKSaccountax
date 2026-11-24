'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Linkedin, Facebook, Instagram } from 'lucide-react';
import { useConsultationModal } from '@/context/ConsultationContext';

export default function Footer() {
  const { openModal } = useConsultationModal();
  return (
    <footer className="bg-[#081423] text-slate-300 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          
          {/* Col 1: Logo & Socials */}
          <div className="space-y-6">
            <div className="relative w-40 h-12">
              <Image
                src="/images/logo.png"
                alt="SKS ACCOUNTAX"
                fill
                className="object-contain"
              />
            </div>
            
            <div className="flex items-center gap-2.5">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded bg-[#1c2b3d] text-white flex items-center justify-center hover:bg-blue-600 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded bg-[#1c2b3d] text-white flex items-center justify-center hover:bg-blue-600 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded bg-[#1c2b3d] text-white flex items-center justify-center hover:bg-blue-600 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Services */}
          <div>
            <h4 className="text-white text-sm font-bold mb-4">
              Services
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <Link href="/year-end-accounts" className="hover:text-white transition-colors">
                  Year End Accounts
                </Link>
              </li>
              <li>
                <Link href="/taxation-services" className="hover:text-white transition-colors">
                  Taxation Services
                </Link>
              </li>
              <li>
                <Link href="/bookkeeping" className="hover:text-white transition-colors">
                  Bookkeeping
                </Link>
              </li>
              <li>
                <Link href="/vat-returns" className="hover:text-white transition-colors">
                  VAT Returns
                </Link>
              </li>
              <li>
                <Link href="/payroll" className="hover:text-white transition-colors">
                  Payroll
                </Link>
              </li>
              <li>
                <Link href="/tax-planning" className="hover:text-white transition-colors">
                  Tax Planning
                </Link>
              </li>
              <li>
                <Link href="/business-advisory" className="hover:text-white transition-colors">
                  Business Advisory
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Quick Links */}
          <div>
            <h4 className="text-white text-sm font-bold mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <Link href="/#about" className="hover:text-white transition-colors">
                  About US
                </Link>
              </li>
              <li>
                <Link href="/#testimonials" className="hover:text-white transition-colors">
                  Testimonials
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openModal('General Consultation')}
                  className="hover:text-white transition-colors text-left"
                >
                  Contact Us
                </button>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/#privacy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Reach Us */}
          <div>
            <h4 className="text-white text-sm font-bold mb-4">
              Reach Us
            </h4>
            <div className="space-y-1.5 text-xs text-slate-300">
              <p>60 Tottenham Court Road,</p>
              <p>Office 1709</p>
              <p>Fitzrovia</p>
              <p>London</p>
              <p>W1T 2EW</p>
              <p className="pt-2">
                <a href="tel:+447449300369" className="hover:text-white transition-colors">
                  +44 7449 300369
                </a>
              </p>
              <p>
                <a href="mailto:info@sksaccountax.com" className="hover:text-white transition-colors">
                  info@sksaccountax.com
                </a>
              </p>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}
