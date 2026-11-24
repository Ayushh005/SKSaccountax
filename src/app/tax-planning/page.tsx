import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import ConsultationButton from '@/components/ConsultationButton';

export const metadata: Metadata = {
  title: 'Tax Planning Services UK | SKS Accountax',
  description:
    'Smart tax planning for company directors, sole traders, landlords, investors, and business owners across London and the UK.',
};

export default function TaxPlanningPage() {
  return (
    <div className="flex flex-col min-h-screen">
      
      {/* 1. HERO SECTION */}
      <section className="relative bg-[#081423] text-white py-24 lg:py-36 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/tax-planning-hero.jpg"
            alt="Tax planning consultation"
            fill
            priority
            className="object-cover object-right sm:object-[right_65%] scale-105 sm:scale-110 origin-right opacity-95"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#081423]/60 via-[#081423]/40 to-[#081423]/20" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl lg:max-w-4xl">
            <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-white mb-6 leading-[1.2] font-heading">
              Smart Tax Planning. Better Financial <br className="hidden sm:inline" />
              Decisions.
            </h1>

            <p className="text-xs sm:text-[13.5px] text-slate-300 leading-relaxed mb-8 font-body max-w-xl">
              Effective tax planning is about more than meeting deadlines. We help individuals and businesses plan ahead, identify available tax reliefs and make informed financial decisions. Our proactive approach helps you manage your tax position efficiently and plan confidently for the future.
            </p>

            <ConsultationButton
              service="Tax Planning"
              className="inline-block bg-white hover:bg-slate-100 text-[#081423] font-bold text-xs px-6 py-3.5 rounded-md transition-colors font-body shadow-sm cursor-pointer"
            >
              Book a Tax Planning Consultation
            </ConsultationButton>
          </div>
        </div>
      </section>

      {/* 2. PLAN AHEAD. MANAGE YOUR TAX EFFICIENTLY. */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            
            <div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#081423] mb-6 leading-tight font-heading">
                Plan Ahead. Manage Your Tax <br />
                Efficiently.
              </h2>

              <p className="text-xs sm:text-sm text-[#081423] font-bold mb-4 font-body">
                Tax planning should be proactive, not reactive.
              </p>

              <p className="text-xs sm:text-sm text-[#172c3f] leading-relaxed mb-4 font-body">
                At SKS Accountax, we help individuals, business owners, landlords and investors review their financial circumstances and identify appropriate tax planning opportunities.
              </p>

              <p className="text-xs sm:text-sm text-[#172c3f] leading-relaxed mb-8 font-body">
                Our aim is to help you make informed decisions, manage your tax position efficiently and plan confidently for the future.
              </p>

              <div className="space-y-3 text-xs sm:text-sm text-[#172c3f] font-body">
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#154e9b] text-white flex items-center justify-center shrink-0">
                    <span className="text-[11px] leading-none">✓</span>
                  </div>
                  <span>Plan for future tax liabilities</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#154e9b] text-white flex items-center justify-center shrink-0">
                    <span className="text-[11px] leading-none">✓</span>
                  </div>
                  <span>Identify available tax reliefs and allowances</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#154e9b] text-white flex items-center justify-center shrink-0">
                    <span className="text-[11px] leading-none">✓</span>
                  </div>
                  <span>Review income, expenses and investments</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#154e9b] text-white flex items-center justify-center shrink-0">
                    <span className="text-[11px] leading-none">✓</span>
                  </div>
                  <span>Make informed financial decisions</span>
                </div>
              </div>
            </div>

            {/* Right Photo */}
            <div className="flex justify-center">
              <div className="relative w-full max-w-lg aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="/images/tax-planning-meeting.jpg"
                  alt="Tax Planning Meeting"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. WHO CAN BENEFIT FROM OUR TAX PLANNING SERVICES */}
      <section className="py-20 bg-[#eef4f9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#154e9b] block mb-2 font-heading">
              WHO CAN BENEFIT FROM OUR TAX PLANNING SERVICES?
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#081423] mb-3 font-serif-heading">
              Tax Planning Designed <span className="text-[#154e9b]">Around Your Needs.</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#172c3f] font-body">
              Our tax planning services support individuals and businesses at different stages of their financial journey.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* CD */}
            <div className="bg-white rounded-xl border border-slate-200 border-b-2 border-b-[#154e9b] p-5 flex items-start gap-4 shadow-sm">
              <div className="w-10 h-10 rounded-full bg-[#1c2e4a] text-white font-bold text-xs flex items-center justify-center shrink-0 font-heading">
                CD
              </div>
              <div>
                <h3 className="font-bold text-xs text-[#081423] mb-1 font-heading">Company Directors</h3>
                <p className="text-xs text-[#4b5563] leading-relaxed font-body">
                  Plan salary, dividends and pension contributions.
                </p>
              </div>
            </div>

            {/* ST */}
            <div className="bg-white rounded-xl border border-slate-200 border-b-2 border-b-[#154e9b] p-5 flex items-start gap-4 shadow-sm">
              <div className="w-10 h-10 rounded-full bg-[#1c2e4a] text-white font-bold text-xs flex items-center justify-center shrink-0 font-heading">
                ST
              </div>
              <div>
                <h3 className="font-bold text-xs text-[#081423] mb-1 font-heading">Sole Traders</h3>
                <p className="text-xs text-[#4b5563] leading-relaxed font-body">
                  Review business structures and consider incorporation.
                </p>
              </div>
            </div>

            {/* LL */}
            <div className="bg-white rounded-xl border border-slate-200 border-b-2 border-b-[#154e9b] p-5 flex items-start gap-4 shadow-sm">
              <div className="w-10 h-10 rounded-full bg-[#1c2e4a] text-white font-bold text-xs flex items-center justify-center shrink-0 font-heading">
                LL
              </div>
              <div>
                <h3 className="font-bold text-xs text-[#081423] mb-1 font-heading">Landlords</h3>
                <p className="text-xs text-[#4b5563] leading-relaxed font-body">
                  Understand property income and associated tax implications.
                </p>
              </div>
            </div>

            {/* IN */}
            <div className="bg-white rounded-xl border border-slate-200 border-b-2 border-b-[#154e9b] p-5 flex items-start gap-4 shadow-sm">
              <div className="w-10 h-10 rounded-full bg-[#1c2e4a] text-white font-bold text-xs flex items-center justify-center shrink-0 font-heading">
                IN
              </div>
              <div>
                <h3 className="font-bold text-xs text-[#081423] mb-1 font-heading">Investors</h3>
                <p className="text-xs text-[#4b5563] leading-relaxed font-body">
                  Plan for capital gains and investment disposals.
                </p>
              </div>
            </div>

            {/* IF */}
            <div className="bg-white rounded-xl border border-slate-200 border-b-2 border-b-[#154e9b] p-5 flex items-start gap-4 shadow-sm">
              <div className="w-10 h-10 rounded-full bg-[#1c2e4a] text-white font-bold text-xs flex items-center justify-center shrink-0 font-heading">
                IF
              </div>
              <div>
                <h3 className="font-bold text-xs text-[#081423] mb-1 font-heading">Individuals and Families</h3>
                <p className="text-xs text-[#4b5563] leading-relaxed font-body">
                  Consider inheritance and wealth transfer planning.
                </p>
              </div>
            </div>

            {/* BO */}
            <div className="bg-white rounded-xl border border-slate-200 border-b-2 border-b-[#154e9b] p-5 flex items-start gap-4 shadow-sm">
              <div className="w-10 h-10 rounded-full bg-[#1c2e4a] text-white font-bold text-xs flex items-center justify-center shrink-0 font-heading">
                BO
              </div>
              <div>
                <h3 className="font-bold text-xs text-[#081423] mb-1 font-heading">Business Owners</h3>
                <p className="text-xs text-[#4b5563] leading-relaxed font-body">
                  Prepare for business sales, succession and exit planning.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 4. TAX PLANNING INCLUDES (01 TO 06) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <h2 className="text-2xl sm:text-3xl font-bold text-center text-[#081423] mb-16 font-serif-heading">
            Tax Planning <span className="text-[#154e9b]">Includes</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* 01 */}
            <div className="bg-white rounded-xl border border-slate-200 border-t-4 border-t-[#154e9b] p-6 shadow-sm relative">
              <span className="text-2xl font-bold text-slate-300 absolute top-5 right-5 font-heading">01</span>
              <h3 className="font-bold text-sm text-[#081423] mb-1 pr-8 font-heading">Business Structure Review</h3>
              <p className="text-xs text-[#154e9b] font-semibold mb-4 font-body">Sole trader, partnership or limited company.</p>
              <ul className="space-y-2.5 text-xs text-[#172c3f] font-body">
                <li className="flex items-center gap-2.5">
                  <span className="text-[#154e9b] font-bold">✓</span>
                  <span>Structure comparison</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="text-[#154e9b] font-bold">✓</span>
                  <span>Tax saving estimates</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="text-[#154e9b] font-bold">✓</span>
                  <span>Incorporation support</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="text-[#154e9b] font-bold">✓</span>
                  <span>Ongoing structure checks</span>
                </li>
              </ul>
            </div>

            {/* 02 */}
            <div className="bg-white rounded-xl border border-slate-200 border-t-4 border-t-[#154e9b] p-6 shadow-sm relative">
              <span className="text-2xl font-bold text-slate-300 absolute top-5 right-5 font-heading">02</span>
              <h3 className="font-bold text-sm text-[#081423] mb-1 pr-8 font-heading">Remuneration Planning</h3>
              <p className="text-xs text-[#154e9b] font-semibold mb-4 font-body">Tax-efficient pay for directors.</p>
              <ul className="space-y-2.5 text-xs text-[#172c3f] font-body">
                <li className="flex items-center gap-2.5">
                  <span className="text-[#154e9b] font-bold">✓</span>
                  <span>Salary and dividend mix</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="text-[#154e9b] font-bold">✓</span>
                  <span>Employer pension contributions</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="text-[#154e9b] font-bold">✓</span>
                  <span>Benefit planning</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="text-[#154e9b] font-bold">✓</span>
                  <span>Annual review</span>
                </li>
              </ul>
            </div>

            {/* 03 */}
            <div className="bg-white rounded-xl border border-slate-200 border-t-4 border-t-[#154e9b] p-6 shadow-sm relative">
              <span className="text-2xl font-bold text-slate-300 absolute top-5 right-5 font-heading">03</span>
              <h3 className="font-bold text-sm text-[#081423] mb-1 pr-8 font-heading">Year-End Tax Planning</h3>
              <p className="text-xs text-[#154e9b] font-semibold mb-4 font-body">Steps to take before the tax year closes.</p>
              <ul className="space-y-2.5 text-xs text-[#172c3f] font-body">
                <li className="flex items-center gap-2.5">
                  <span className="text-[#154e9b] font-bold">✓</span>
                  <span>Allowances and reliefs check</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="text-[#154e9b] font-bold">✓</span>
                  <span>Timing of income and expenses</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="text-[#154e9b] font-bold">✓</span>
                  <span>Capital purchase planning</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="text-[#154e9b] font-bold">✓</span>
                  <span>Year-end action checklist</span>
                </li>
              </ul>
            </div>

            {/* 04 */}
            <div className="bg-white rounded-xl border border-slate-200 border-t-4 border-t-[#154e9b] p-6 shadow-sm relative">
              <span className="text-2xl font-bold text-slate-300 absolute top-5 right-5 font-heading">04</span>
              <h3 className="font-bold text-sm text-[#081423] mb-1 pr-8 font-heading">Property Tax Planning</h3>
              <p className="text-xs text-[#154e9b] font-semibold mb-4 font-body">For landlords and investors.</p>
              <ul className="space-y-2.5 text-xs text-[#172c3f] font-body">
                <li className="flex items-center gap-2.5">
                  <span className="text-[#154e9b] font-bold">✓</span>
                  <span>Ownership structure review</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="text-[#154e9b] font-bold">✓</span>
                  <span>Personal vs company ownership</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="text-[#154e9b] font-bold">✓</span>
                  <span>SDLT and CGT planning</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="text-[#154e9b] font-bold">✓</span>
                  <span>Rental profit forecasts</span>
                </li>
              </ul>
            </div>

            {/* 05 */}
            <div className="bg-white rounded-xl border border-slate-200 border-t-4 border-t-[#154e9b] p-6 shadow-sm relative">
              <span className="text-2xl font-bold text-slate-300 absolute top-5 right-5 font-heading">05</span>
              <h3 className="font-bold text-sm text-[#081423] mb-1 pr-8 font-heading">Inheritance and Succession Planning</h3>
              <p className="text-xs text-[#154e9b] font-semibold mb-4 font-body">Protect family wealth.</p>
              <ul className="space-y-2.5 text-xs text-[#172c3f] font-body">
                <li className="flex items-center gap-2.5">
                  <span className="text-[#154e9b] font-bold">✓</span>
                  <span>Inheritance tax review</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="text-[#154e9b] font-bold">✓</span>
                  <span>Business relief checks</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="text-[#154e9b] font-bold">✓</span>
                  <span>Succession planning</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="text-[#154e9b] font-bold">✓</span>
                  <span>Gifting and trust guidance</span>
                </li>
              </ul>
            </div>

            {/* 06 */}
            <div className="bg-white rounded-xl border border-slate-200 border-t-4 border-t-[#154e9b] p-6 shadow-sm relative">
              <span className="text-2xl font-bold text-slate-300 absolute top-5 right-5 font-heading">06</span>
              <h3 className="font-bold text-sm text-[#081423] mb-1 pr-8 font-heading">Business Sale and Exit Planning</h3>
              <p className="text-xs text-[#154e9b] font-semibold mb-4 font-body">Reduce the tax when you sell.</p>
              <ul className="space-y-2.5 text-xs text-[#172c3f] font-body">
                <li className="flex items-center gap-2.5">
                  <span className="text-[#154e9b] font-bold">✓</span>
                  <span>Valuation support</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="text-[#154e9b] font-bold">✓</span>
                  <span>Business Asset Disposal Relief check</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="text-[#154e9b] font-bold">✓</span>
                  <span>Pre-sale structuring</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="text-[#154e9b] font-bold">✓</span>
                  <span>Exit timeline planning</span>
                </li>
              </ul>
            </div>

          </div>

        </div>
      </section>

      {/* 5. WHAT YOU CAN EXPECT FROM SKS (1 TO 5) */}
      <section className="py-20 bg-[#081423] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#93c5fd] block mb-2 font-heading">
              WHAT YOU CAN EXPECT FROM SKS
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3 font-heading">
              More Than Tax Advice. A Clear Plan for Your Finances.
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 font-body">
              We believe effective tax planning should provide clarity, confidence and practical actions. When working with SKS Accountax, you can expect:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            
            {/* 1 */}
            <div className="bg-[#102238] border border-slate-800 rounded-xl p-5 shadow-sm">
              <div className="w-8 h-8 rounded-full bg-white text-[#081423] font-bold text-sm flex items-center justify-center mb-4 font-heading">
                1
              </div>
              <h3 className="font-bold text-xs text-white mb-2 font-heading">Financial Review</h3>
              <p className="text-[11px] text-slate-300 leading-relaxed font-body">
                An assessment of your current financial and tax position.
              </p>
            </div>

            {/* 2 */}
            <div className="bg-[#102238] border border-slate-800 rounded-xl p-5 shadow-sm">
              <div className="w-8 h-8 rounded-full bg-white text-[#081423] font-bold text-sm flex items-center justify-center mb-4 font-heading">
                2
              </div>
              <h3 className="font-bold text-xs text-white mb-2 font-heading">Opportunity Identification</h3>
              <p className="text-[11px] text-slate-300 leading-relaxed font-body">
                Identification of relevant tax planning opportunities.
              </p>
            </div>

            {/* 3 */}
            <div className="bg-[#102238] border border-slate-800 rounded-xl p-5 shadow-sm">
              <div className="w-8 h-8 rounded-full bg-white text-[#081423] font-bold text-sm flex items-center justify-center mb-4 font-heading">
                3
              </div>
              <h3 className="font-bold text-xs text-white mb-2 font-heading">Tax Implications</h3>
              <p className="text-[11px] text-slate-300 leading-relaxed font-body">
                An explanation of the potential tax implications of available options.
              </p>
            </div>

            {/* 4 */}
            <div className="bg-[#102238] border border-slate-800 rounded-xl p-5 shadow-sm">
              <div className="w-8 h-8 rounded-full bg-white text-[#081423] font-bold text-sm flex items-center justify-center mb-4 font-heading">
                4
              </div>
              <h3 className="font-bold text-xs text-white mb-2 font-heading">Practical Recommendations</h3>
              <p className="text-[11px] text-slate-300 leading-relaxed font-body">
                Clear recommendations tailored to your circumstances.
              </p>
            </div>

            {/* 5 */}
            <div className="bg-[#102238] border border-slate-800 rounded-xl p-5 shadow-sm">
              <div className="w-8 h-8 rounded-full bg-white text-[#081423] font-bold text-sm flex items-center justify-center mb-4 font-heading">
                5
              </div>
              <h3 className="font-bold text-xs text-white mb-2 font-heading">Ongoing Support</h3>
              <p className="text-[11px] text-slate-300 leading-relaxed font-body">
                Reviews and guidance as your circumstances change.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* 6. BANNER CTA */}
      <section className="py-20 bg-[#1f2d3d] text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4 font-heading">
            Don&apos;t Just Prepare for Your Tax Bill. Plan for It.
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto mb-8 font-body">
            Speak to SKS Accountax about your tax planning requirements and discover how proactive planning can support your financial objectives.
          </p>
          <ConsultationButton
            service="Tax Planning"
            className="inline-block bg-white hover:bg-slate-100 text-[#081423] font-bold text-xs px-6 py-3.5 rounded-md transition-colors font-body shadow-sm cursor-pointer"
          >
            Book a Tax Planning Consultation
          </ConsultationButton>
        </div>
      </section>

      {/* 7. RELATED SERVICES */}
      <section className="py-20 bg-[#eef4f9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <h3 className="text-2xl sm:text-3xl font-bold text-center text-[#081423] mb-12 font-serif-heading">
            Related <span className="text-[#154e9b]">Services</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            
            {/* Card 1: Business Advisory */}
            <div className="bg-white rounded-xl border border-slate-200 border-l-4 border-l-[#154e9b] p-6 shadow-sm flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#154e9b] block mb-2 font-heading">
                  BUSINESS ADVISORY
                </span>
                <h4 className="font-bold text-base text-[#081423] mb-2 font-heading">Turn your tax position into a growth plan</h4>
                <p className="text-xs text-[#4b5563] mb-6 leading-relaxed font-body">
                  Combine tax planning with cash flow, budgeting and profitability advice.
                </p>
              </div>

              <div>
                <Link
                  href="/business-advisory"
                  className="inline-block bg-[#1c2e4a] hover:bg-[#142338] text-white text-xs font-semibold px-5 py-2.5 rounded-md transition-colors font-body shadow-sm"
                >
                  Explore Business Advisory →
                </Link>
              </div>
            </div>

            {/* Card 2: Taxation Services */}
            <div className="bg-white rounded-xl border border-slate-200 border-l-4 border-l-[#154e9b] p-6 shadow-sm flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#154e9b] block mb-2 font-heading">
                  TAXATION SERVICES
                </span>
                <h4 className="font-bold text-base text-[#081423] mb-2 font-heading">Keep your compliance in order</h4>
                <p className="text-xs text-[#4b5563] mb-6 leading-relaxed font-body">
                  Self-assessment, corporation tax and HMRC support alongside your planning.
                </p>
              </div>

              <div>
                <Link
                  href="/taxation-services"
                  className="inline-block bg-[#1c2e4a] hover:bg-[#142338] text-white text-xs font-semibold px-5 py-2.5 rounded-md transition-colors font-body shadow-sm"
                >
                  Explore Taxation Services →
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
