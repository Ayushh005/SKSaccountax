import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import ConsultationButton from '@/components/ConsultationButton';

export const metadata: Metadata = {
  title: 'Taxation Services UK | SKS Accountax',
  description:
    'Returns filed correctly and on time, with HMRC handled for you. From personal self-assessment to corporation tax and HMRC enquiries.',
};

const cards = [
  {
    num: '01',
    title: 'Self-assessment',
    subtitle: 'For directors, sole traders, landlords and partners.',
    points: [
      'Return preparation and filing',
      'Income and expense review',
      'Payments on account guidance',
      'Deadline reminders',
    ],
  },
  {
    num: '02',
    title: 'Corporation Tax',
    subtitle: 'Company tax returns without the stress.',
    points: [
      'CT600 preparation',
      'Tax computation',
      'Filing with HMRC',
      'Payment reminders',
    ],
  },
  {
    num: '03',
    title: 'Landlord Tax',
    subtitle: 'Rental income reported correctly.',
    points: [
      'Rental income and expenses accounts',
      'Allowable cost review',
      'Mortgage interest treatment',
      'MTD compliant',
    ],
  },
  {
    num: '04',
    title: 'Capital Gains Tax',
    subtitle: 'Gains on property, shares and business assets.',
    points: [
      'CGT calculations',
      'UK property gain reporting',
      'Reliefs and exemptions review',
      'Base cost record support',
    ],
  },
  {
    num: '05',
    title: 'R&D Tax Relief',
    subtitle: 'Claim what your business is entitled to.',
    points: [
      'Eligibility review',
      'Qualifying cost identification',
      'Claim preparation',
      'HMRC submission support',
    ],
  },
  {
    num: '06',
    title: 'HMRC Support',
    subtitle: "We deal with HMRC so you don't have to.",
    points: [
      'Letters and queries handled',
      'Enquiry and investigation support',
      'Penalty appeals',
      'Time to Pay arrangements',
    ],
  },
];

export default function TaxationServicesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      
      {/* 1. HERO BANNER - COMPACT & PROPORTIONAL */}
      <section className="relative bg-[#081423] text-white py-16 sm:py-20 lg:py-24 min-h-[320px] sm:min-h-[360px] lg:min-h-[420px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/services/taxation-services-hero.png"
            alt="Taxation Services"
            fill
            priority
            className="object-cover object-center scale-100 sm:scale-105"
          />
          <div className="absolute inset-0 bg-[#081423]/35" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-3 font-serif-heading leading-tight drop-shadow-sm">
            Taxation Services
          </h1>
          <p className="text-xs sm:text-sm text-white/90 font-body max-w-xl mx-auto leading-relaxed drop-shadow-sm">
            Returns filed correctly and on time, with HMRC handled for you.
          </p>
        </div>
      </section>

      {/* 2. LEAD INTRO PARAGRAPH */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs sm:text-sm md:text-[15px] text-[#172c3f] leading-relaxed font-body">
            From personal self-assessment to company tax and HMRC enquiries, we keep you compliant and make sure you pay no more tax than you need to.
          </p>
        </div>
      </section>

      {/* 3. TAXATION SERVICES INCLUDES (EXACT MATCH TO REFERENCE CARDS) */}
      <section className="pb-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center text-[#081423] mb-14 font-serif-heading">
            Taxation Services <span className="text-[#154e9b]">Includes</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {cards.map((card) => (
              <div
                key={card.num}
                className="bg-white rounded-xl border border-slate-200 border-t-4 border-t-[#154e9b] p-6 shadow-sm relative hover:shadow-md transition-shadow"
              >
                <span className="text-2xl font-bold text-slate-300 absolute top-5 right-5 font-heading">
                  {card.num}
                </span>

                <h3 className="font-bold text-sm sm:text-base text-[#081423] mb-1 pr-8 font-heading">
                  {card.title}
                </h3>

                <p className="text-xs text-[#154e9b] font-semibold mb-4 font-body">
                  {card.subtitle}
                </p>

                <ul className="space-y-2.5 text-xs text-[#172c3f] font-body">
                  {card.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="text-[#154e9b] font-bold shrink-0">✓</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* CALLOUT & CTA BUTTON */}
          <div className="mt-14 text-center">
            <p className="text-xs sm:text-sm text-[#172c3f] mb-6 font-body">
              Not sure what you need? Speak to one of our experts for a free, no-obligation chat.
            </p>
            <ConsultationButton
              service="Taxation Services"
              className="inline-block bg-[#1c2e4a] hover:bg-[#142338] text-white font-bold text-xs px-7 py-3 rounded-md transition-colors shadow-sm font-body cursor-pointer"
            >
              Connect with an Expert →
            </ConsultationButton>
          </div>

        </div>
      </section>

    </div>
  );
}
