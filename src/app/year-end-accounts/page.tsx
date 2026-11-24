import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import ConsultationButton from '@/components/ConsultationButton';

export const metadata: Metadata = {
  title: 'Year End Accounts Services UK | SKS Accountax',
  description:
    'Accurate, compliant statutory accounts filed on time with Companies House and HMRC, and figures explained in plain English.',
};

const cards = [
  {
    num: '01',
    title: 'Statutory Accounts',
    subtitle: 'Prepared to UK GAAP, FRS 102, Section 1A or FRS 105.',
    points: [
      'Balance sheet and profit and loss',
      'Notes and disclosures',
      'Company, sole trader and partnership accounts',
      'Review of figures with you before sign-off',
    ],
  },
  {
    num: '02',
    title: 'Companies House Filing',
    subtitle: 'Filed on time, with no late penalties.',
    points: [
      'Annual accounts submission',
      'Confirmation statement',
      'Deadline tracking and reminders',
      'Director and shareholder record updates',
    ],
  },
  {
    num: '03',
    title: 'Corporation Tax',
    subtitle: 'Your CT600 prepared and submitted.',
    points: [
      'Tax computation',
      'CT600 filing with HMRC',
      'Payment deadline reminders',
      'Reliefs and allowances claimed',
    ],
  },
  {
    num: '04',
    title: 'Fixed Assets and Depreciation',
    subtitle: 'Assets recorded and allowances claimed.',
    points: [
      'Fixed asset register',
      'Depreciation schedules',
      'Capital allowances claims',
      'Disposal and write-off treatment',
    ],
  },
  {
    num: '05',
    title: "Directors' Loan Accounts",
    subtitle: 'Avoid unexpected tax charges.',
    points: [
      "Director's loan account review",
      'Section 455 tax check',
      'Dividend and salary records',
      'Reconciliation to bank records',
    ],
  },
  {
    num: '06',
    title: 'Year-end Review',
    subtitle: 'Your numbers explained clearly.',
    points: [
      'Year-end review meeting',
      'Profit and tax summary',
      'Key ratios and trends',
      'Planning points for next year',
    ],
  },
];

export default function YearEndAccountsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">

      {/* 1. HERO BANNER - COMPACT & PROPORTIONAL */}
      <section className="relative bg-[#081423] text-white py-16 sm:py-20 lg:py-24 min-h-[320px] sm:min-h-[360px] lg:min-h-[420px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/services/year-end-accounts-hero.png"
            alt="Year End Accounts services"
            fill
            priority
            className="object-cover object-center scale-100 sm:scale-105"
          />
          <div className="absolute inset-0 bg-[#081423]/35" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-3 font-serif-heading leading-tight drop-shadow-sm">
            Year End Accounts
          </h1>
          <p className="text-xs sm:text-sm text-white/90 font-body max-w-xl mx-auto leading-relaxed drop-shadow-sm">
            Accurate, compliant statutory accounts filed on time.
          </p>
        </div>
      </section>

      {/* 2. LEAD INTRO PARAGRAPH */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs sm:text-sm md:text-[15px] text-[#172c3f] leading-relaxed font-body">
            We prepare your year-end accounts to UK accounting standards, file them with Companies House and HMRC, and explain the figures in plain English.
          </p>
        </div>
      </section>

      {/* 3. YEAR END ACCOUNTS INCLUDES (EXACT MATCH TO REFERENCE CARDS) */}
      <section className="pb-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center text-[#081423] mb-14 font-serif-heading">
            Year End Accounts <span className="text-[#154e9b]">Includes</span>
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
              service="Year End Accounts"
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
