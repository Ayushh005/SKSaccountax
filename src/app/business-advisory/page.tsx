import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import ConsultationButton from '@/components/ConsultationButton';

export const metadata: Metadata = {
  title: 'Business Advisory Services UK | SKS Accountax',
  description:
    'Better business decisions start with better financial insight. Practical advice on cash flow, budgeting, forecasting and growth.',
};

export default function BusinessAdvisoryPage() {
  return (
    <div className="flex flex-col min-h-screen">

      {/* 1. HERO SECTION WITH BUSINESS-ADVISORY-HERO.JPG BACKGROUND */}
      <section className="relative bg-[#081423] text-white py-24 lg:py-36 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/business-advisory-hero.jpg"
            alt="Business advisory boardroom meeting"
            fill
            priority
            className="object-cover object-[center_35%] scale-100 sm:scale-105 opacity-95"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#081423]/60 via-[#081423]/40 to-[#081423]/20" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl lg:max-w-4xl">
            <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-white mb-6 leading-[1.2] font-heading">
              Better Business Decisions Start with <br className="hidden sm:inline" />
              Better Financial Insight.
            </h1>

            <p className="text-xs sm:text-[13.5px] text-slate-300 leading-relaxed mb-8 font-body max-w-xl">
              We help business owners understand their numbers, improve financial performance and make confident decisions for sustainable business growth.
            </p>

            <ConsultationButton
              service="Business Advisory"
              className="inline-block bg-white hover:bg-slate-100 text-[#081423] font-bold text-xs px-6 py-3.5 rounded-md transition-colors font-body shadow-sm cursor-pointer"
            >
              Let&apos;s Discuss Your Business Growth
            </ConsultationButton>
          </div>
        </div>
      </section>

      {/* 2. MORE THAN ACCOUNTING. PRACTICAL ADVICE FOR BUSINESS GROWTH */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

            {/* Left Photo */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="/images/business-advisory-team.jpg"
                  alt="Business Advisory Consultation"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Right Content */}
            <div className="lg:col-span-7 lg:pl-4">
              <h2 className="text-2xl sm:text-3xl lg:text-[32px] xl:text-[34px] font-bold text-[#081423] mb-6 leading-tight font-heading">
                More Than Accounting. Practical <br className="hidden sm:inline" />
                Advice for Business Growth.
              </h2>

              <p className="text-xs sm:text-sm text-[#081423] font-bold mb-4 font-body">
                Understanding your financial performance is essential to <br className="hidden sm:inline" />
                running a successful business.
              </p>

              <p className="text-xs sm:text-sm text-[#172c3f] leading-relaxed mb-4 font-body">
                At SKS Accountax, we help business owners turn financial information into practical business decisions.
              </p>

              <p className="text-xs sm:text-sm text-[#172c3f] leading-relaxed font-body">
                Whether you want to improve cash flow, increase profitability, plan expansion or understand your business performance, we provide tailored advice to help you move forward.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 3. HOW CAN WE HELP YOUR BUSINESS? */}
      <section className="py-20 bg-[#eef4f9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

            {/* Left Header */}
            <div className="lg:col-span-5">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#154e9b] block mb-2 font-heading">
                HOW CAN WE HELP YOUR BUSINESS?
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#081423] leading-tight font-heading">
                Helping You Make Better <br />
                Business Decisions.
              </h2>
            </div>

            {/* Right 2x3 Grid */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">

              <div className="bg-white rounded-xl border border-slate-200 border-l-4 border-l-[#154e9b] p-4 sm:p-5 flex items-center gap-4 shadow-sm">
                <div className="w-6 h-6 rounded-full bg-[#154e9b] text-white flex items-center justify-center shrink-0">
                  <span className="text-xs leading-none">✓</span>
                </div>
                <span className="text-xs sm:text-sm font-semibold text-[#081423] font-body leading-snug">
                  Understand where your money is going.
                </span>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 border-l-4 border-l-[#154e9b] p-4 sm:p-5 flex items-center gap-4 shadow-sm">
                <div className="w-6 h-6 rounded-full bg-[#154e9b] text-white flex items-center justify-center shrink-0">
                  <span className="text-xs leading-none">✓</span>
                </div>
                <span className="text-xs sm:text-sm font-semibold text-[#081423] font-body leading-snug">
                  Identify opportunities to reduce costs.
                </span>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 border-l-4 border-l-[#154e9b] p-4 sm:p-5 flex items-center gap-4 shadow-sm">
                <div className="w-6 h-6 rounded-full bg-[#154e9b] text-white flex items-center justify-center shrink-0">
                  <span className="text-xs leading-none">✓</span>
                </div>
                <span className="text-xs sm:text-sm font-semibold text-[#081423] font-body leading-snug">
                  Improve cash flow and working capital.
                </span>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 border-l-4 border-l-[#154e9b] p-4 sm:p-5 flex items-center gap-4 shadow-sm">
                <div className="w-6 h-6 rounded-full bg-[#154e9b] text-white flex items-center justify-center shrink-0">
                  <span className="text-xs leading-none">✓</span>
                </div>
                <span className="text-xs sm:text-sm font-semibold text-[#081423] font-body leading-snug">
                  Monitor profitability and business performance.
                </span>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 border-l-4 border-l-[#154e9b] p-4 sm:p-5 flex items-center gap-4 shadow-sm">
                <div className="w-6 h-6 rounded-full bg-[#154e9b] text-white flex items-center justify-center shrink-0">
                  <span className="text-xs leading-none">✓</span>
                </div>
                <span className="text-xs sm:text-sm font-semibold text-[#081423] font-body leading-snug">
                  Make informed recruitment and expansion decisions.
                </span>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 border-l-4 border-l-[#154e9b] p-4 sm:p-5 flex items-center gap-4 shadow-sm">
                <div className="w-6 h-6 rounded-full bg-[#154e9b] text-white flex items-center justify-center shrink-0">
                  <span className="text-xs leading-none">✓</span>
                </div>
                <span className="text-xs sm:text-sm font-semibold text-[#081423] font-body leading-snug">
                  Prepare for funding and future investment.
                </span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. BUSINESS ADVISORY INCLUDES (01 TO 06) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <h2 className="text-2xl sm:text-3xl font-bold text-center text-[#081423] mb-16 font-serif-heading">
            Business Advisory <span className="text-[#154e9b]">Includes</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            {/* 01 */}
            <div className="bg-white rounded-xl border border-slate-200 border-t-4 border-t-[#154e9b] p-6 shadow-sm relative">
              <span className="text-2xl font-bold text-slate-300 absolute top-5 right-5 font-heading">01</span>
              <h3 className="font-bold text-sm text-[#081423] mb-1 pr-8 font-heading">Cash Flow Management</h3>
              <p className="text-xs text-[#154e9b] font-semibold mb-4 font-body">Stay ahead of shortfalls.</p>
              <ul className="space-y-2.5 text-xs text-[#172c3f] font-body">
                <li className="flex items-center gap-2.5">
                  <span className="text-[#154e9b] font-bold">✓</span>
                  <span>13-week rolling cash flow forecast</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="text-[#154e9b] font-bold">✓</span>
                  <span>Working capital review</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="text-[#154e9b] font-bold">✓</span>
                  <span>Late payment and debtor risk monitoring</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="text-[#154e9b] font-bold">✓</span>
                  <span>Early warning alerts for cash shortages</span>
                </li>
              </ul>
            </div>

            {/* 02 */}
            <div className="bg-white rounded-xl border border-slate-200 border-t-4 border-t-[#154e9b] p-6 shadow-sm relative">
              <span className="text-2xl font-bold text-slate-300 absolute top-5 right-5 font-heading">02</span>
              <h3 className="font-bold text-sm text-[#081423] mb-1 pr-8 font-heading">Business Planning</h3>
              <p className="text-xs text-[#154e9b] font-semibold mb-4 font-body">A clear plan to reach your goals.</p>
              <ul className="space-y-2.5 text-xs text-[#172c3f] font-body">
                <li className="flex items-center gap-2.5">
                  <span className="text-[#154e9b] font-bold">✓</span>
                  <span>Business plan and strategy</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="text-[#154e9b] font-bold">✓</span>
                  <span>Short and long-term goals</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="text-[#154e9b] font-bold">✓</span>
                  <span>Market and competitor review</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="text-[#154e9b] font-bold">✓</span>
                  <span>Quarterly progress reviews</span>
                </li>
              </ul>
            </div>

            {/* 03 */}
            <div className="bg-white rounded-xl border border-slate-200 border-t-4 border-t-[#154e9b] p-6 shadow-sm relative">
              <span className="text-2xl font-bold text-slate-300 absolute top-5 right-5 font-heading">03</span>
              <h3 className="font-bold text-sm text-[#081423] mb-1 pr-8 font-heading">Budgeting and Forecasting</h3>
              <p className="text-xs text-[#154e9b] font-semibold mb-4 font-body">Plan ahead with reliable numbers.</p>
              <ul className="space-y-2.5 text-xs text-[#172c3f] font-body">
                <li className="flex items-center gap-2.5">
                  <span className="text-[#154e9b] font-bold">✓</span>
                  <span>Annual budget preparation</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="text-[#154e9b] font-bold">✓</span>
                  <span>Profit and revenue forecasts</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="text-[#154e9b] font-bold">✓</span>
                  <span>Budget vs actual variance reports</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="text-[#154e9b] font-bold">✓</span>
                  <span>&ldquo;What if&rdquo; scenario planning</span>
                </li>
              </ul>
            </div>

            {/* 04 */}
            <div className="bg-white rounded-xl border border-slate-200 border-t-4 border-t-[#154e9b] p-6 shadow-sm relative">
              <span className="text-2xl font-bold text-slate-300 absolute top-5 right-5 font-heading">04</span>
              <h3 className="font-bold text-sm text-[#081423] mb-1 pr-8 font-heading">KPI and Performance Reporting</h3>
              <p className="text-xs text-[#154e9b] font-semibold mb-4 font-body">Track what drives your business.</p>
              <ul className="space-y-2.5 text-xs text-[#172c3f] font-body">
                <li className="flex items-center gap-2.5">
                  <span className="text-[#154e9b] font-bold">✓</span>
                  <span>Custom KPI dashboard</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="text-[#154e9b] font-bold">✓</span>
                  <span>Monthly management pack</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="text-[#154e9b] font-bold">✓</span>
                  <span>Gross and net margin analysis</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="text-[#154e9b] font-bold">✓</span>
                  <span>Trend and benchmark comparisons</span>
                </li>
              </ul>
            </div>

            {/* 05 */}
            <div className="bg-white rounded-xl border border-slate-200 border-t-4 border-t-[#154e9b] p-6 shadow-sm relative">
              <span className="text-2xl font-bold text-slate-300 absolute top-5 right-5 font-heading">05</span>
              <h3 className="font-bold text-sm text-[#081423] mb-1 pr-8 font-heading">Funding and Finance Support</h3>
              <p className="text-xs text-[#154e9b] font-semibold mb-4 font-body">Get ready for lenders and investors.</p>
              <ul className="space-y-2.5 text-xs text-[#172c3f] font-body">
                <li className="flex items-center gap-2.5">
                  <span className="text-[#154e9b] font-bold">✓</span>
                  <span>Loan and overdraft application packs</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="text-[#154e9b] font-bold">✓</span>
                  <span>Financial projections for banks</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="text-[#154e9b] font-bold">✓</span>
                  <span>Funding options review</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="text-[#154e9b] font-bold">✓</span>
                  <span>Investor-ready summaries</span>
                </li>
              </ul>
            </div>

            {/* 06 */}
            <div className="bg-white rounded-xl border border-slate-200 border-t-4 border-t-[#154e9b] p-6 shadow-sm relative">
              <span className="text-2xl font-bold text-slate-300 absolute top-5 right-5 font-heading">06</span>
              <h3 className="font-bold text-sm text-[#081423] mb-1 pr-8 font-heading">Profitability and Growth</h3>
              <p className="text-xs text-[#154e9b] font-semibold mb-4 font-body">Improve margins and scale with confidence.</p>
              <ul className="space-y-2.5 text-xs text-[#172c3f] font-body">
                <li className="flex items-center gap-2.5">
                  <span className="text-[#154e9b] font-bold">✓</span>
                  <span>Cost breakdown by product or client</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="text-[#154e9b] font-bold">✓</span>
                  <span>Pricing and margin review</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="text-[#154e9b] font-bold">✓</span>
                  <span>Expansion and hiring affordability</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="text-[#154e9b] font-bold">✓</span>
                  <span>Business valuation</span>
                </li>
              </ul>
            </div>

          </div>

        </div>
      </section>

      {/* 5. BANNER CTA */}
      <section className="py-20 bg-[#1f2d3d] text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4 font-heading">
            Ready to Take Your Business to the Next Level?
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto mb-8 font-body">
            Whether you are looking to improve profitability, strengthen cash flow or plan your next stage of growth, SKS Accountax can help you make better-informed business decisions.
          </p>
          <ConsultationButton
            service="Business Advisory"
            className="inline-block bg-white hover:bg-slate-100 text-[#081423] font-bold text-xs px-6 py-3.5 rounded-md transition-colors font-body shadow-sm cursor-pointer"
          >
            Book a Business Advisory Consultation
          </ConsultationButton>
        </div>
      </section>

      {/* 6. RELATED SERVICES */}
      <section className="py-20 bg-[#eef4f9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <h3 className="text-2xl sm:text-3xl font-bold text-center text-[#081423] mb-12 font-serif-heading">
            Related <span className="text-[#154e9b]">Services</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">

            {/* Card 1: Tax Planning */}
            <div className="bg-white rounded-xl border border-slate-200 border-l-4 border-l-[#154e9b] p-6 shadow-sm flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#154e9b] block mb-2 font-heading">
                  TAX PLANNING
                </span>
                <h4 className="font-bold text-base text-[#081423] mb-2 font-heading">Plan ahead. Manage your tax efficiently.</h4>
                <p className="text-xs text-[#4b5563] mb-6 leading-relaxed font-body">
                  Proactive tax planning to support your business and personal financial goals.
                </p>
              </div>

              <div>
                <Link
                  href="/tax-planning"
                  className="inline-block bg-[#1c2e4a] hover:bg-[#142338] text-white text-xs font-semibold px-5 py-2.5 rounded-md transition-colors font-body shadow-sm"
                >
                  Explore Tax Planning →
                </Link>
              </div>
            </div>

            {/* Card 2: Bookkeeping */}
            <div className="bg-white rounded-xl border border-slate-200 border-l-4 border-l-[#154e9b] p-6 shadow-sm flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#154e9b] block mb-2 font-heading">
                  BOOKKEEPING
                </span>
                <h4 className="font-bold text-base text-[#081423] mb-2 font-heading">Reliable numbers to base decisions on</h4>
                <p className="text-xs text-[#4b5563] mb-6 leading-relaxed font-body">
                  Up-to-date books and monthly reporting feed better forecasts and KPIs.
                </p>
              </div>

              <div>
                <Link
                  href="/bookkeeping"
                  className="inline-block bg-[#1c2e4a] hover:bg-[#142338] text-white text-xs font-semibold px-5 py-2.5 rounded-md transition-colors font-body shadow-sm"
                >
                  Explore Bookkeeping →
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
