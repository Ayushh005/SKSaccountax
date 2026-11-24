import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Newspaper, ArrowLeft, ArrowRight } from 'lucide-react';
import ConsultationButton from '@/components/ConsultationButton';

export const metadata: Metadata = {
  title: 'Blog & Insights | SKS Accountax',
  description:
    'Stay updated with the latest UK accounting news, tax saving strategies, and business advice from SKS Accountax.',
};

export default function BlogPage() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      
      {/* 1. HERO HEADER */}
      <section className="bg-[#081423] text-white py-16 sm:py-24 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#154e9b] block mb-2 font-heading">
            SKS INSIGHTS
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 font-serif-heading tracking-tight">
            Our Blog &amp; Articles
          </h1>
          <p className="text-xs sm:text-sm lg:text-base text-slate-300 font-body max-w-2xl mx-auto leading-relaxed">
            Expert financial guidance, UK tax updates, and strategic business advice from our London specialists.
          </p>
        </div>
      </section>

      {/* 2. PLACEHOLDER / COMING SOON CONTENT */}
      <section className="py-20 sm:py-28 flex-grow flex items-center justify-center">
        <div className="max-w-xl mx-auto px-4 sm:px-6 text-center">
          
          {/* Icon Badge */}
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-[#1c2e4a] to-[#154e9b] text-white mx-auto flex items-center justify-center shadow-lg shadow-blue-900/15 mb-6">
            <Newspaper className="w-8 h-8 sm:w-10 sm:h-10 stroke-[1.8]" />
          </div>

          <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#154e9b] bg-[#eef4f9] px-3 py-1 rounded-full mb-3 font-heading">
            Coming Soon
          </span>

          <h2 className="text-2xl sm:text-3xl font-bold text-[#081423] mb-3 font-heading">
            Fresh Insights Are on the Way
          </h2>

          <p className="text-xs sm:text-sm text-slate-600 font-body leading-relaxed mb-8">
            Our team of chartered accountants is currently writing in-depth guides covering upcoming HMRC tax deadlines, CIS regulations, R&amp;D tax credits, and smart business growth strategies.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-slate-300 hover:border-slate-900 hover:bg-slate-900 hover:text-white text-slate-700 font-semibold text-xs px-6 py-2.5 rounded-full transition-all font-body shadow-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </Link>

            <ConsultationButton
              service="General Consultation"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#154e9b] hover:bg-[#113f7c] text-white font-semibold text-xs px-6 py-2.5 rounded-full transition-all font-body shadow-sm cursor-pointer"
            >
              <span>Book Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </ConsultationButton>
          </div>

        </div>
      </section>

    </div>
  );
}
