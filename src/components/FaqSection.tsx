'use client';

import React, { useState } from 'react';

const faqs = [
  {
    q: 'Do I need an accountant if I use accounting software?',
    a: 'Yes. Software helps record transactions, but an accountant ensures compliance, prepares statutory accounts and tax returns, identifies tax-saving opportunities, and provides strategic advice.',
  },
  {
    q: 'Can you help if my bookkeeping is behind?',
    a: 'Absolutely. We regularly help businesses catch up on outstanding bookkeeping, payroll, VAT returns, and accounts submissions.',
  },
  {
    q: 'Do you work remotely?',
    a: 'Yes. We work with clients across the UK using secure cloud accounting and digital document sharing.',
  },
  {
    q: 'How much do your services cost?',
    a: 'Our fees depend on the complexity of your business and the services required. We provide transparent fixed-fee quotes with no hidden charges.',
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        <h2 className="text-2xl sm:text-3xl font-bold text-center text-[#081423] mb-12">
          Frequently Asked <span className="text-[#154e9b]">Questions</span>
        </h2>

        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.q}
                className="border border-slate-200 rounded p-4 sm:p-5 transition-all"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  className="w-full text-left flex items-center justify-between text-xs sm:text-sm font-semibold text-[#154e9b] hover:text-[#103a75] transition-colors focus:outline-none"
                >
                  <span className="pr-4">
                    {faq.q} <span className="font-normal">{isOpen ? '−' : '+'}</span>
                  </span>
                </button>

                {isOpen && (
                  <div className="pt-3 text-xs sm:text-sm text-[#172c3f] leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
