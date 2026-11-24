import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import ConsultationButton from '@/components/ConsultationButton';

export const metadata: Metadata = {
  title: 'Bookkeeping Services UK | SKS Accountax',
  description:
    'Our bookkeeping service keeps your records accurate and real time, so you always know where your business stands.',
};

const cards = [
  {
    num: '01',
    title: 'Daily Bookkeeping',
    subtitle: 'Income and expenses kept up to date.',
    points: [
      'Transaction recording',
      'Bank and credit card reconciliation',
      'Receipt capture and categorisation',
      'Month-end close',
    ],
  },
  {
    num: '02',
    title: 'Cloud Software',
    subtitle: 'Xero, QuickBooks, Sage or FreeAgent.',
    points: [
      'Software setup and configuration',
      'Migration from spreadsheets',
      'Bank feed and rule setup',
      'Staff training',
    ],
  },
  {
    num: '03',
    title: 'Sales and Purchase Ledgers',
    subtitle: 'Invoices and bills under control.',
    points: [
      'Sales invoice processing',
      'Supplier bill entry',
      'Supplier statement reconciliation',
      'Aged debtor and creditor reports',
    ],
  },
  {
    num: '04',
    title: 'Credit Control',
    subtitle: 'Get paid on time.',
    points: [
      'Invoice issuing',
      'Payment reminders',
      'Late payment follow-up',
      'Debtor reporting',
    ],
  },
  {
    num: '05',
    title: 'Catch-up Bookkeeping',
    subtitle: 'Sort out backlogs and messy records.',
    points: [
      'Review of missing records',
      'Reconstruction from bank statements',
      'Error correction',
      'Books ready for accounts and tax',
    ],
  },
  {
    num: '06',
    title: 'Management Reporting',
    subtitle: 'Know your numbers every month.',
    points: [
      'Profit and loss summary',
      'Balance sheet',
      'Cash flow overview',
      'Monthly or quarterly review meeting',
    ],
  },
];

export default function BookkeepingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">

      {/* 1. HERO BANNER - COMPACT & PROPORTIONAL */}
      <section className="relative bg-[#081423] text-white py-16 sm:py-20 lg:py-24 min-h-[320px] sm:min-h-[360px] lg:min-h-[420px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/services/bookkeeping-hero.png"
            alt="Bookkeeping services"
            fill
            priority
            className="object-cover object-center scale-100 sm:scale-105"
          />
          <div className="absolute inset-0 bg-[#081423]/35" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-3 font-serif-heading leading-tight drop-shadow-sm">
            Bookkeeping
          </h1>
          <p className="text-xs sm:text-sm text-white/90 font-body max-w-xl mx-auto leading-relaxed drop-shadow-sm">
            Up-to-date books you can trust, every month.
          </p>
        </div>
      </section>

      {/* 2. LEAD INTRO PARAGRAPH */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs sm:text-sm md:text-[15px] text-[#172c3f] leading-relaxed font-body">
            Our bookkeeping service keeps your records accurate and real time, so you always know where your business stands.
          </p>
        </div>
      </section>

      {/* 3. BOOKKEEPING INCLUDES (EXACT MATCH TO REFERENCE CARDS) */}
      <section className="pb-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center text-[#081423] mb-14 font-serif-heading">
            Bookkeeping <span className="text-[#154e9b]">Includes</span>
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
              service="Bookkeeping"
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
