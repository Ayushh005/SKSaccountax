import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import SoftwareLogos from '@/components/SoftwareLogos';
import FaqSection from '@/components/FaqSection';
import ConsultationButton from '@/components/ConsultationButton';

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">

      {/* 1. HERO SECTION WITH IMAGE-2.PNG BACKGROUND */}
      <section className="relative bg-[#081423] text-white py-24 lg:py-36 overflow-hidden">
        {/* Background Image: image-2.png */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/image-2.png"
            alt="SKS Accountax boardroom meeting"
            fill
            priority
            className="object-cover object-center opacity-95"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#081423]/60 via-[#081423]/40 to-[#081423]/20" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl lg:max-w-4xl">
            <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-white mb-6 leading-[1.2] font-heading">
              More Than Accountants. Your <br className="hidden sm:inline" />
              Partners in Business Growth.
            </h1>

            <p className="text-xs sm:text-[13.5px] text-slate-300 leading-relaxed mb-8 font-body max-w-xl">
              At SKS Accountax, we help individuals and businesses manage their finances, stay tax-efficient and achieve their business goals. From everyday accounting and taxation to proactive tax planning and business advisory, we provide practical financial support tailored to your needs.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <ConsultationButton
                service="General Consultation"
                className="bg-white hover:bg-slate-100 text-[#081423] font-bold text-xs px-6 py-3.5 rounded-md transition-colors font-body shadow-sm cursor-pointer"
              >
                Book a Free Consultation
              </ConsultationButton>

              <Link
                href="/#services"
                className="border border-white hover:bg-white/10 text-white font-semibold text-xs px-6 py-3.5 rounded-md transition-colors font-body"
              >
                Explore Our Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. YOUR BUSINESS DESERVES MORE THAN JUST AN ACCOUNTANT */}
      <section id="about" className="pt-14 pb-10 lg:pt-16 lg:pb-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">

            {/* Left Content */}
            <div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#081423] mb-6 leading-tight font-heading">
                Your Business Deserves More <br />
                Than <span className="text-[#154e9b]">Just an Accountant.</span>
              </h2>

              <p className="text-xs sm:text-sm text-[#172c3f] leading-relaxed mb-5 font-body">
                Running a business comes with financial responsibilities and challenges. At SKS Accountax, we take the complexity out of accounting and taxation, allowing you to focus on running and growing your business.
              </p>

              <p className="text-xs sm:text-sm text-[#172c3f] leading-relaxed font-body">
                We provide reliable accounting, proactive tax planning and practical business advice to help you make informed financial decisions.
              </p>
            </div>

            {/* Right Graphic Collage */}
            <div className="flex justify-center">
              <div className="relative w-full max-w-lg aspect-[1349/1166]">
                <Image
                  src="/images/trusted-partner-collage.png"
                  alt="Trusted Partner Collage"
                  fill
                  className="object-contain"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. OUR SERVICES MATRIX */}
      <section id="services" className="pt-12 pb-16 lg:pt-14 lg:pb-20 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <h2 className="text-2xl sm:text-3xl font-bold text-center text-[#081423] mb-10 font-serif-heading">
            Our Services – <span className="text-[#154e9b]">Complete Financial Support Under One Roof</span>
          </h2>

          <div className="space-y-10">

            {/* Category A: Accounting & Compliance */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-7 h-7 rounded-full bg-[#1c2e4a] text-white font-bold text-xs flex items-center justify-center shrink-0">
                  A
                </div>
                <div>
                  <h3 className="font-bold text-sm text-[#081423] font-heading">Accounting &amp; Compliance</h3>
                  <p className="text-xs text-[#172c3f] font-body">Looking after your everyday accounting and tax responsibilities, accurately and on time.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {/* 1. Year End Accounts */}
                <div className="bg-white rounded border border-slate-200 overflow-hidden flex flex-col justify-between p-3.5 shadow-sm">
                  <div>
                    <div className="relative h-28 w-full rounded overflow-hidden mb-3">
                      <Image
                        src="/images/services/card-year-end-accounts.jpg"
                        alt="Year End Accounts"
                        fill
                        className="object-cover object-center"
                      />
                    </div>
                    <h4 className="font-bold text-xs text-[#081423] mb-3 font-heading">Year End Accounts</h4>
                  </div>
                  <div>
                    <Link
                      href="/year-end-accounts"
                      className="inline-block bg-[#1c2e4a] hover:bg-[#142338] text-white text-[11px] font-semibold px-4 py-1.5 rounded-full font-body"
                    >
                      Learn More →
                    </Link>
                  </div>
                </div>

                {/* 2. Taxation Services */}
                <div className="bg-white rounded border border-slate-200 overflow-hidden flex flex-col justify-between p-3.5 shadow-sm">
                  <div>
                    <div className="relative h-28 w-full rounded overflow-hidden mb-3">
                      <Image
                        src="/images/services/card-taxation-services.jpg"
                        alt="Taxation Services"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <h4 className="font-bold text-xs text-[#081423] mb-3 font-heading">Taxation Services</h4>
                  </div>
                  <div>
                    <Link
                      href="/taxation-services"
                      className="inline-block bg-[#1c2e4a] hover:bg-[#142338] text-white text-[11px] font-semibold px-4 py-1.5 rounded-full font-body"
                    >
                      Learn More →
                    </Link>
                  </div>
                </div>

                {/* 3. Bookkeeping */}
                <div className="bg-white rounded border border-slate-200 overflow-hidden flex flex-col justify-between p-3.5 shadow-sm">
                  <div>
                    <div className="relative h-28 w-full rounded overflow-hidden mb-3">
                      <Image
                        src="/images/services/card-bookkeeping.jpg"
                        alt="Bookkeeping"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <h4 className="font-bold text-xs text-[#081423] mb-3 font-heading">Bookkeeping</h4>
                  </div>
                  <div>
                    <Link
                      href="/bookkeeping"
                      className="inline-block bg-[#1c2e4a] hover:bg-[#142338] text-white text-[11px] font-semibold px-4 py-1.5 rounded-full font-body"
                    >
                      Learn More →
                    </Link>
                  </div>
                </div>

                {/* 4. VAT Returns */}
                <div className="bg-white rounded border border-slate-200 overflow-hidden flex flex-col justify-between p-3.5 shadow-sm">
                  <div>
                    <div className="relative h-28 w-full rounded overflow-hidden mb-3">
                      <Image
                        src="/images/services/card-vat-returns.jpg"
                        alt="VAT Returns"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <h4 className="font-bold text-xs text-[#081423] mb-3 font-heading">VAT Returns</h4>
                  </div>
                  <div>
                    <Link
                      href="/vat-returns"
                      className="inline-block bg-[#1c2e4a] hover:bg-[#142338] text-white text-[11px] font-semibold px-4 py-1.5 rounded-full font-body"
                    >
                      Learn More →
                    </Link>
                  </div>
                </div>

                {/* 5. Payroll */}
                <div className="bg-white rounded border border-slate-200 overflow-hidden flex flex-col justify-between p-3.5 shadow-sm">
                  <div>
                    <div className="relative h-28 w-full rounded overflow-hidden mb-3">
                      <Image
                        src="/images/services/card-payroll.jpg"
                        alt="Payroll"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <h4 className="font-bold text-xs text-[#081423] mb-3 font-heading">Payroll</h4>
                  </div>
                  <div>
                    <Link
                      href="/payroll"
                      className="inline-block bg-[#1c2e4a] hover:bg-[#142338] text-white text-[11px] font-semibold px-4 py-1.5 rounded-full font-body"
                    >
                      Learn More →
                    </Link>
                  </div>
                </div>

              </div>
            </div>

            {/* Category B & C: 2-Column Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {/* Category B: Tax Planning */}
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-7 h-7 rounded-full bg-[#1c2e4a] text-white font-bold text-xs flex items-center justify-center shrink-0">
                    B
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-[#081423] font-heading">Tax Planning &amp; Financial Management</h3>
                    <p className="text-xs text-[#172c3f] font-body">Helping you plan ahead and make informed financial decisions.</p>
                  </div>
                </div>

                <div className="bg-white rounded border border-slate-200 p-4 flex flex-col sm:flex-row gap-4 items-center shadow-sm">
                  <div className="relative w-36 h-28 rounded overflow-hidden shrink-0">
                    <Image
                      src="/images/services/card-tax-planning.jpg"
                      alt="Tax Planning"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-[#081423] mb-1 font-heading">Tax Planning</h4>
                    <p className="text-xs text-[#172c3f] mb-3 leading-relaxed font-body">
                      Proactive planning to manage your tax position efficiently.
                    </p>
                    <Link
                      href="/tax-planning"
                      className="inline-block bg-[#1c2e4a] hover:bg-[#142338] text-white text-[11px] font-semibold px-4 py-1.5 rounded-full font-body"
                    >
                      Learn More →
                    </Link>
                  </div>
                </div>
              </div>

              {/* Category C: Business Advisory */}
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-7 h-7 rounded-full bg-[#1c2e4a] text-white font-bold text-xs flex items-center justify-center shrink-0">
                    C
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-[#081423] font-heading">Business Advisory &amp; Growth</h3>
                    <p className="text-xs text-[#172c3f] font-body">Helping businesses improve performance, profitability and achieve sustainable growth.</p>
                  </div>
                </div>

                <div className="bg-white rounded border border-slate-200 p-4 flex flex-col sm:flex-row gap-4 items-center shadow-sm">
                  <div className="relative w-36 h-28 rounded overflow-hidden shrink-0">
                    <Image
                      src="/images/services/card-business-advisory.jpg"
                      alt="Business Advisory"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-[#081423] mb-1 font-heading">Business Advisory</h4>
                    <p className="text-xs text-[#172c3f] mb-3 leading-relaxed font-body">
                      Practical advice on cash flow, forecasting and growth.
                    </p>
                    <Link
                      href="/business-advisory"
                      className="inline-block bg-[#1c2e4a] hover:bg-[#142338] text-white text-[11px] font-semibold px-4 py-1.5 rounded-full font-body"
                    >
                      Learn More →
                    </Link>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 4. TAX PLANNING SPOTLIGHT (DARK SECTION) */}
      <section className="py-20 bg-[#081423] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#93c5fd] block mb-3 font-heading">
                T A X &nbsp; P L A N N I N G
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-5 leading-tight font-heading">
                Plan Ahead. Manage Your Tax <br />
                Efficiently.
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6 font-body">
                Tax planning should be proactive, not reactive. We help individuals, business owners, landlords and investors identify the right planning opportunities before deadlines arrive, not after.
              </p>

              <div className="space-y-2.5 mb-8 text-xs sm:text-sm text-slate-200 font-body">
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

              <div className="flex flex-wrap items-center gap-4">
                <ConsultationButton
                  service="Tax Planning"
                  className="bg-white hover:bg-slate-100 text-[#081423] font-bold text-xs px-6 py-3.5 rounded-md transition-colors font-body shadow-sm cursor-pointer"
                >
                  Book a Tax Planning Consultation
                </ConsultationButton>
                <Link
                  href="/tax-planning"
                  className="border border-white hover:bg-white/10 text-white font-semibold text-xs px-6 py-3.5 rounded-md transition-colors font-body"
                >
                  Explore Tax Planning →
                </Link>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="relative w-full max-w-lg aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/tax-planning-hero.jpg"
                  alt="Plan Ahead Manage Your Tax"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. BUSINESS ADVISORY SPOTLIGHT (MATCHING SCREENSHOT 3) */}
      <section className="py-20 bg-[#eef4f9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            {/* Left Image */}
            <div className="flex justify-center">
              <div className="relative w-full max-w-lg aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="/images/boardroom-presentation.jpg"
                  alt="Business Advisory Boardroom Insight"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Right Content */}
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#154e9b] block mb-3 font-heading">
                BUSINESS ADVISORY
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#081423] mb-5 leading-tight font-heading">
                Better Business Decisions Start <br />
                with Better Financial Insight.
              </h2>
              <p className="text-xs sm:text-sm text-[#172c3f] leading-relaxed mb-8 font-body">
                We help business owners understand their numbers, improve financial performance and make confident decisions for sustainable business growth.
              </p>

              {/* 3 Value Cards with Top Navy Border */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mb-8">
                <div className="bg-white rounded-xl border border-slate-200 border-t-4 border-t-[#1c2e4a] p-4 shadow-sm">
                  <h4 className="font-bold text-xs text-[#081423] mb-1 font-heading">Profitability</h4>
                  <p className="text-[11px] text-[#4b5563] leading-tight font-body">Pricing, margin and cost analysis</p>
                </div>
                <div className="bg-white rounded-xl border border-slate-200 border-t-4 border-t-[#1c2e4a] p-4 shadow-sm">
                  <h4 className="font-bold text-xs text-[#081423] mb-1 font-heading">Cash Flow</h4>
                  <p className="text-[11px] text-[#4b5563] leading-tight font-body">Forecasts and early warnings</p>
                </div>
                <div className="bg-white rounded-xl border border-slate-200 border-t-4 border-t-[#1c2e4a] p-4 shadow-sm">
                  <h4 className="font-bold text-xs text-[#081423] mb-1 font-heading">Business Growth</h4>
                  <p className="text-[11px] text-[#4b5563] leading-tight font-body">Planning, funding and expansion</p>
                </div>
              </div>

              {/* 2 Buttons Stacked */}
              <div className="space-y-3">
                <div>
                  <ConsultationButton
                    service="Business Advisory"
                    className="inline-block bg-[#1c2e4a] hover:bg-[#142338] text-white font-bold text-xs px-6 py-3.5 rounded-md transition-colors font-body shadow-sm cursor-pointer"
                  >
                    Let&apos;s Discuss Your Business Growth
                  </ConsultationButton>
                </div>
                <div>
                  <Link
                    href="/business-advisory"
                    className="inline-block bg-transparent border border-[#081423] hover:bg-slate-200/50 text-[#081423] font-semibold text-xs px-6 py-3 rounded-md transition-colors font-body"
                  >
                    Explore Business Advisory →
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE SKS ACCOUNTAX (MATCHING SCREENSHOT 4) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <h2 className="text-2xl sm:text-3xl font-bold text-center text-[#081423] mb-12 font-serif-heading">
            Why Choose <span className="text-[#154e9b]">SKS Accountax?</span>
          </h2>

          {/* 5 Checkmark Cards Matching u4_tick.png */}
          <div className="space-y-3.5 max-w-4xl mx-auto mb-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 flex items-center gap-4 shadow-sm">
                <div className="w-7 h-7 rounded-full bg-[#154e9b] text-white flex items-center justify-center shrink-0">
                  <span className="text-xs leading-none">✓</span>
                </div>
                <span className="text-xs sm:text-sm font-semibold text-[#081423] font-body">
                  Personalised accounting and tax support.
                </span>
              </div>
              <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 flex items-center gap-4 shadow-sm">
                <div className="w-7 h-7 rounded-full bg-[#154e9b] text-white flex items-center justify-center shrink-0">
                  <span className="text-xs leading-none">✓</span>
                </div>
                <span className="text-xs sm:text-sm font-semibold text-[#081423] font-body">
                  Professional and practical advice.
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 flex items-center gap-4 shadow-sm">
                <div className="w-7 h-7 rounded-full bg-[#154e9b] text-white flex items-center justify-center shrink-0">
                  <span className="text-xs leading-none">✓</span>
                </div>
                <span className="text-xs sm:text-sm font-semibold text-[#081423] font-body">
                  Proactive approach to tax planning.
                </span>
              </div>
              <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 flex items-center gap-4 shadow-sm">
                <div className="w-7 h-7 rounded-full bg-[#154e9b] text-white flex items-center justify-center shrink-0">
                  <span className="text-xs leading-none">✓</span>
                </div>
                <span className="text-xs sm:text-sm font-semibold text-[#081423] font-body">
                  Comprehensive financial services under one roof.
                </span>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 flex items-center gap-4 shadow-sm">
              <div className="w-7 h-7 rounded-full bg-[#154e9b] text-white flex items-center justify-center shrink-0">
                <span className="text-xs leading-none">✓</span>
              </div>
              <span className="text-xs sm:text-sm font-semibold text-[#081423] font-body">
                Long-term support for businesses and individuals.
              </span>
            </div>
          </div>

          {/* Dark 2x2 Feature Box */}
          <div className="bg-[#1c2e4a] rounded-2xl p-8 sm:p-12 text-white max-w-5xl mx-auto shadow-2xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">

              <div className="border border-slate-700/60 rounded-xl p-6 bg-[#16253c]/50">
                <h3 className="font-bold text-sm text-white mb-2 font-heading">Experienced Professionals</h3>
                <p className="text-xs text-slate-300 leading-relaxed font-body">
                  Dedicated accounting experts delivering accurate bookkeeping, taxation, payroll, and compliance services with industry knowledge.
                </p>
              </div>

              <div className="border border-slate-700/60 rounded-xl p-6 bg-[#16253c]/50">
                <h3 className="font-bold text-sm text-white mb-2 font-heading">Accurate &amp; Compliant</h3>
                <p className="text-xs text-slate-300 leading-relaxed font-body">
                  Timely, error-free financial solutions that follow current accounting standards and regulatory requirements.
                </p>
              </div>

              <div className="border border-slate-700/60 rounded-xl p-6 bg-[#16253c]/50">
                <h3 className="font-bold text-sm text-white mb-2 font-heading">Cost-Effective Support</h3>
                <p className="text-xs text-slate-300 leading-relaxed font-body">
                  Reduce operational costs with flexible, dedicated accounting support tailored to your business needs.
                </p>
              </div>

              <div className="border border-slate-700/60 rounded-xl p-6 bg-[#16253c]/50">
                <h3 className="font-bold text-sm text-white mb-2 font-heading">Secure &amp; Reliable Partnership</h3>
                <p className="text-xs text-slate-300 leading-relaxed font-body">
                  Your financial data stays protected through strict confidentiality while we focus on quality, efficiency, and long-term partnerships.
                </p>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* 7. SOFTWARE LOGOS (8 IN SINGLE ROW) */}
      <SoftwareLogos />

      {/* 8. WHAT OUR CLIENTS HAVE TO SAY */}
      <section id="testimonials" className="py-20 bg-[#081423] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-normal text-[#93c5fd] block mb-2 font-heading">
            What Our
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-8 font-heading">
            Clients Have To Say
          </h2>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-3xl mx-auto mb-6 font-body">
            SKS KPO has supported our business with insightful accounting services. They&apos;ve been instrumental in our growth journey, setting up efficient structures and introducing us to client-based accounting software. Their innovative solutions have opened new doors for us. We highly recommend SKS for top-notch accounting support.
          </p>

          <p className="text-[11px] text-slate-400 font-body">
            Practice Owner based in London
          </p>
        </div>
      </section>

      {/* 9. FREQUENTLY ASKED QUESTIONS */}
      <FaqSection />

      {/* 10. LET'S TAKE YOUR BUSINESS FORWARD BANNER */}
      <section id="contact" className="py-20 bg-[#1f2d3d] text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4 font-heading">
            Let&apos;s Take Your Business Forward.
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto mb-8 font-body">
            Whether you need help managing your accounts, planning your taxes or improving business performance, SKS Accountax is here to support you.
          </p>
          <ConsultationButton
            service="General Consultation"
            className="inline-block bg-white hover:bg-slate-100 text-[#081423] font-bold text-xs px-6 py-3.5 rounded-md transition-colors font-body shadow-sm cursor-pointer"
          >
            Book a Free Consultation
          </ConsultationButton>
        </div>
      </section>

    </div>
  );
}
