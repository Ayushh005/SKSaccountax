import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { 
  Phone, 
  Mail, 
  ArrowRight,
  HardHat,
  Building2,
  Stethoscope,
  Briefcase,
  Cpu,
  ShoppingBag,
  Scale,
  Rocket
} from 'lucide-react';
import SoftwareLogos from '@/components/SoftwareLogos';
import ConsultationButton from '@/components/ConsultationButton';

export const metadata: Metadata = {
  title: 'About Us | SKS Accountax',
  description:
    'Trusted Accountants & Tax Advisers delivering reliable accounting, tax planning, and practical business advisory across London and the UK.',
};

const whoWeWorkWith = [
  { name: 'Sole Traders', icon: '/images/about/icons/sole-traders.png', width: 75, height: 60 },
  { name: 'Limited companies', icon: '/images/about/icons/limited-companies.png', width: 75, height: 55 },
  { name: 'Contractors and consultants', icon: '/images/about/icons/contractors-consultants.png', width: 70, height: 58 },
  { name: 'Start-ups', icon: '/images/about/icons/startups.png', width: 80, height: 56 },
  { name: 'Property investors', icon: '/images/about/icons/property-investors.png', width: 75, height: 60 },
  { name: 'Partnerships', icon: '/images/about/icons/partnerships.png', width: 70, height: 60 },
  { name: 'Established SMEs', icon: '/images/about/icons/established-smes.png', width: 72, height: 62 },
];

const industries = [
  {
    title: 'Construction and Trades',
    badge: '01',
    icon: HardHat,
    desc: 'CIS returns, subcontractor management, job-costing, and cash-flow control tailored for contractors and builders.',
  },
  {
    title: 'Property Investors and Landlords',
    badge: '02',
    icon: Building2,
    desc: 'Tax-efficient SPV limited company structures, capital gains tax planning, and portfolio mortgage accounting.',
  },
  {
    title: 'Healthcare Professionals',
    badge: '03',
    icon: Stethoscope,
    desc: 'Dedicated accounting for doctors, dentists, opticians, and locums, including NHS pension compliance.',
  },
  {
    title: 'Consultants and Contractors',
    badge: '04',
    icon: Briefcase,
    desc: 'Comprehensive IR35 guidance, efficient profit extraction, VAT compliance, and corporate tax structuring.',
  },
  {
    title: 'Technology Companies',
    badge: '05',
    icon: Cpu,
    desc: 'R&D tax credits, software cost capitalisation, venture funding tracking, and SaaS financial models.',
  },
  {
    title: 'Retail and E-commerce Businesses',
    badge: '06',
    icon: ShoppingBag,
    desc: 'Multi-channel sales reconciliations, Shopify/Amazon cross-border VAT, inventory valuation, and payment feeds.',
  },
  {
    title: 'Professional Service Firms',
    badge: '07',
    icon: Scale,
    desc: 'Partnership and LLP accounts, partner profit distribution, billing reconciliations, and compliance advisory.',
  },
  {
    title: 'Start-ups and Growing SMEs',
    badge: '08',
    icon: Rocket,
    desc: 'End-to-end launch support, cloud software setup, financial forecasting, and scalable dedicated finance support.',
  },
];

const processSteps = [
  {
    num: 1,
    title: 'Initial Consultation',
    desc: 'We learn about your business and current accounting setup.',
  },
  {
    num: 2,
    title: 'Tailored Proposal',
    desc: 'You receive a clear scope of services and fixed-fee quote.',
  },
  {
    num: 3,
    title: 'Onboarding',
    desc: 'We gather your records and set up secure communication and software access.',
  },
  {
    num: 4,
    title: 'Ongoing Support',
    desc: 'We manage deadlines, provide advice, and keep you informed throughout the year.',
  },
];

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      
      {/* 1. HERO SECTION */}
      <section className="relative bg-[#081423] text-white py-16 sm:py-20 overflow-hidden flex items-center min-h-[340px] sm:min-h-[420px] lg:h-[550px]">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/about/about-hero-london.jpg"
            alt="London Tower Bridge and City Hall at twilight - SKS Accountax"
            fill
            priority
            className="object-cover object-bottom"
          />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl text-left">
            <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-white mb-5 leading-[1.2] font-heading">
              About SKS Accountax
            </h1>
            <p className="text-xs sm:text-[13.5px] text-slate-300 leading-relaxed font-body max-w-xl">
              Trusted accountants and tax advisers supporting businesses and individuals across London and the UK. From everyday bookkeeping and statutory compliance to proactive tax planning and strategic business advisory, we deliver practical, reliable financial guidance tailored to your goals.
            </p>
          </div>
        </div>
      </section>

      {/* 2. WHO WE WORK WITH */}
      <section className="py-20 bg-gradient-to-b from-[#f8f9fd] to-[#edf3fa]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#081423] mb-3 font-serif-heading">
            Who We <span className="text-[#154e9b]">Work With</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#172c3f] font-body mb-14">
            We support a wide range of clients, including:
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-6 sm:gap-8 items-start">
            {whoWeWorkWith.map((item) => (
              <div key={item.name} className="flex flex-col items-center">
                <div className="h-16 w-16 relative flex items-center justify-center mb-3">
                  <Image
                    src={item.icon}
                    alt={item.name}
                    width={item.width}
                    height={item.height}
                    className="object-contain"
                  />
                </div>
                <span className="text-xs sm:text-[13px] font-semibold text-[#081423] font-body leading-snug">
                  {item.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. INDUSTRIES WE SUPPORT */}
      <section className="pt-16 pb-10 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16 max-w-3xl mx-auto">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#154e9b] block mb-2 font-heading">
              SECTOR EXPERTISE
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#081423] mb-3 font-serif-heading">
              Industries <span className="text-[#154e9b]">We Support</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#172c3f] font-body leading-relaxed">
              We work with businesses and professionals throughout London and South East England, delivering specialized industry knowledge to keep you compliant and profitable.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {industries.map((ind) => {
              const IconComponent = ind.icon;
              return (
                <div
                  key={ind.title}
                  className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-7 shadow-sm hover:shadow-xl hover:border-[#154e9b]/40 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
                >
                  {/* Top hover accent bar */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#154e9b] to-[#1c2e4a] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div>
                    {/* Top row: Icon and Badge */}
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#1c2e4a] to-[#154e9b] text-white flex items-center justify-center shadow-md shadow-blue-900/10 group-hover:scale-110 transition-transform duration-300">
                        <IconComponent className="w-6 h-6 stroke-[1.8]" />
                      </div>
                      <span className="text-xs font-bold text-slate-300 group-hover:text-[#154e9b] transition-colors font-heading tracking-wider">
                        {ind.badge}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-sm sm:text-base font-bold text-[#081423] font-heading group-hover:text-[#154e9b] transition-colors leading-snug mb-2.5">
                      {ind.title}
                    </h3>

                    {/* Description */}
                    <p className="text-xs text-slate-600 font-body leading-relaxed">
                      {ind.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. OUR PROCESS */}
      <section className="pt-10 pb-16 bg-white border-t border-slate-100">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#081423] mb-2 font-serif-heading">
              Our <span className="text-[#154e9b]">Process</span>
            </h2>
            <p className="text-xs sm:text-sm font-bold text-[#081423] font-body">
              Simple and stress-free
            </p>
          </div>

          <div className="max-w-lg mx-auto">
            {processSteps.map((step, idx) => (
              <div key={step.num} className="relative pl-14 pb-8 last:pb-0">
                {/* Vertical connecting line */}
                {idx < processSteps.length - 1 && (
                  <div className="absolute left-[19px] top-10 bottom-0 w-[2px] bg-slate-300" />
                )}
                <div className="absolute left-0 top-0 w-10 h-10 rounded-full bg-[#1c2e4a] text-white font-bold text-sm sm:text-base flex items-center justify-center shadow-sm font-heading z-10">
                  {step.num}
                </div>
                <div className="pt-1">
                  <h3 className="font-bold text-sm sm:text-base text-[#081423] font-heading mb-1">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#172c3f] font-body leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. GET IN TOUCH STRIP */}
      <section className="bg-[#eef2f6] py-6">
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
      </section>

      {/* 6. ACCOUNTING SOFTWARE EXPERTISE */}
      <SoftwareLogos />

      {/* 7. FULL-WIDTH SPLIT CTA BANNER */}
      <section className="w-full grid grid-cols-1 lg:grid-cols-2">
        {/* Left Dark Navy Box */}
        <div className="bg-[#1c2e4a] text-white py-16 sm:py-24 px-6 sm:px-12 lg:px-16 flex items-center justify-center lg:justify-end">
          <div className="max-w-md w-full">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-serif-heading text-white flex items-center gap-4 leading-tight">
              <span>Let&apos;s Talk About Your Service Needs</span>
              <ArrowRight className="w-8 h-8 sm:w-10 sm:h-10 text-white shrink-0" />
            </h2>
          </div>
        </div>

        {/* Right Light Slate Box */}
        <div className="bg-[#e2e8f0] text-[#081423] py-16 sm:py-24 px-6 sm:px-12 lg:px-16 flex items-center justify-center lg:justify-start">
          <div className="max-w-md w-full space-y-6">
            <p className="text-xs sm:text-sm text-[#172c3f] font-body leading-relaxed">
              Get in touch with our specialists to explore your unique requirements and enjoy a trial to experience our customised solutions before making a decision.
            </p>
            <div>
              <ConsultationButton
                service="General Consultation"
                className="inline-block border border-slate-900 hover:bg-slate-900 hover:text-white text-slate-900 font-semibold text-xs px-7 py-2.5 rounded-full transition-colors font-body cursor-pointer shadow-sm"
              >
                Hire Us
              </ConsultationButton>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
