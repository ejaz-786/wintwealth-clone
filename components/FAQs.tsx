'use client';

import React, { useState } from 'react';
import Image from 'next/image';

interface FAQ {
  question: string;
  answer?: string;
}

const faqs: FAQ[] = [
  {
    question: "I have already invested in mutual funds, equity, and FDs. Why should I invest in bonds?",
    answer: "Bonds offer portfolio diversification with fixed returns and lower volatility compared to equity. They can provide steady income and act as a cushion during market downturns.",
  },
  {
    question: "What are bonds?",
    answer: "Bonds are debt instruments where you lend money to a company or government. In return, you receive periodic interest payments and your principal back at maturity.",
  },
  {
    question: "How does the debt market work exactly?",
    answer: "The debt market allows companies and governments to raise capital by issuing bonds. Investors buy these bonds and earn fixed interest (coupon) until maturity when the principal is repaid.",
  },
  {
    question: "What are Senior Secured Bonds?",
    answer: "Senior Secured Bonds are debt instruments backed by specific collateral. If the issuer defaults, bondholders have priority claim on the pledged assets.",
  },
  {
    question: "What is the minimum amount required to invest in bonds?",
    answer: "You can start investing in bonds on Wint Wealth with as low as ₹1,000. Some bonds may have higher minimum investment requirements.",
  },
];

export default function FAQs() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="w-full bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          {/* FAQs Section */}
          <div>
            <h2 className="text-gray-400 text-sm md:text-base uppercase mb-6 md:mb-8">FAQs</h2>
            <div className="space-y-4 md:space-y-6">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="border-b border-gray-200 pb-4 md:pb-6 cursor-pointer hover:bg-gray-50/50 -mx-2 px-2 rounded-lg transition-colors duration-200"
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                >
                  <div className="flex justify-between items-start">
                    <p className="text-gray-800 font-medium text-sm md:text-base pr-4">
                      {faq.question}
                    </p>
                    <span className={`text-gray-400 transition-transform duration-300 flex-shrink-0 ${openIndex === index ? 'rotate-180' : ''}`}>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </span>
                  </div>
                  <div
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      openIndex === index ? 'max-h-64' : 'max-h-0'
                    }`}
                  >
                    {faq.answer && (
                      <p className="text-gray-600 text-sm md:text-base mt-2 pb-2">{faq.answer}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Section */}
          <div className="flex flex-col items-center lg:items-start">
            <div className="mb-8 md:mb-12 w-full max-w-xs">
              <div className="relative h-48 md:h-64 bg-blue-50 rounded-lg flex items-center justify-center p-4">
                <Image
                  src="/images/contact.svg"
                  alt="Contact us illustration"
                  width={300}
                  height={300}
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
            <div className="w-full max-w-xs">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
                Want to learn more?
              </h2>
              <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-4">
                Connect with us now!
              </h3>
              <p className="text-gray-600 text-sm md:text-base mb-6">
                Responses within 45 minutes. 7 days a week (10 am to 7 pm)
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-white border border-gray-300 text-gray-800 px-4 md:px-6 py-3 rounded-lg font-medium hover:bg-gray-50 hover:shadow-md transition-all duration-300 flex items-center justify-center gap-2 group">
                  <svg className="w-5 h-5 text-green-500 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                  WhatsApp Us
                </button>
                <button className="bg-white border border-gray-300 text-gray-800 px-4 md:px-6 py-3 rounded-lg font-medium hover:bg-gray-50 hover:shadow-md transition-all duration-300 flex items-center justify-center gap-2 group">
                  <svg className="w-5 h-5 text-gray-600 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  Email us
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
