import React from 'react';

export default function HeroBonds() {
  return (
    <section className="w-full min-h-screen bg-gradient-to-br from-indigo-900 via-blue-900 to-black flex flex-col items-center justify-center relative overflow-hidden">
      <div className="max-w-6xl w-full mx-auto px-4 md:px-8 py-16 md:py-24 z-10">
        <div className="text-center mb-8 md:mb-12">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6">
            <span className="text-gray-300">Invest in bonds with</span>
            <br />
            <span className="text-white">9-12% fixed returns</span>
          </h1>
          <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4 text-gray-300 text-sm md:text-base mb-6 md:mb-8">
            <span>SEBI Registered Broker</span>
            <span className="text-gray-500">|</span>
            <span>Start with just ₹1,000 today</span>
            <span className="text-gray-500">|</span>
            <span>Sell anytime</span>
          </div>
          <div className="flex items-center justify-center gap-4 md:gap-6 mb-6 md:mb-8">
            <div className="flex items-center gap-2">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 md:w-6 md:h-6 text-yellow-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-white font-semibold text-lg md:text-xl">4.6</span>
            </div>
          </div>
          <button className="bg-white text-black px-8 md:px-10 py-4 md:py-5 rounded-lg font-bold text-lg md:text-xl hover:bg-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5">
            Get Started
          </button>
        </div>
      </div>
    </section>
  );
}
