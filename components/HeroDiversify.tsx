import React from 'react';

export default function HeroDiversify() {
  return (
    <section className="w-full min-h-screen bg-white flex flex-col items-center justify-center">
      <div className="max-w-6xl w-full mx-auto px-4 md:px-8 py-16 md:py-24">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 md:gap-12">
          {/* Left Side - CTA */}
          <div className="flex-1 text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black mb-6 md:mb-8">
              Diversify portfolio with high returns now
            </h1>
            <button className="bg-black text-white px-6 md:px-8 py-3 md:py-4 rounded-lg font-semibold hover:bg-gray-800 hover:shadow-xl transition-all duration-300 flex items-center gap-2 mx-auto lg:mx-0 hover:-translate-y-0.5 group">
              Download App
              <span className="text-xl group-hover:translate-x-1 transition-transform duration-300">→</span>
            </button>
          </div>

          {/* Right Side - Trust Indicators */}
          <div className="flex-1 flex flex-col gap-4 md:gap-6">
            <div className="bg-gray-50 p-5 md:p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 flex items-center gap-4 border border-gray-100">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center shrink-0">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-bold text-black">20 lakh+</p>
                <p className="text-gray-600 text-sm md:text-base">users trust Wint Wealth</p>
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <div className="bg-gray-50 p-4 md:p-5 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 flex items-center gap-4 border border-gray-100">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <p className="text-gray-800 font-medium">SEBI Registered broker</p>
              </div>
              <div className="bg-gray-50 p-4 md:p-5 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 flex items-center gap-4 border border-gray-100">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <p className="text-gray-800 font-medium">Secured Payments</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
