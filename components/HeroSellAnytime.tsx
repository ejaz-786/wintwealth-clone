import React from 'react';

export default function HeroSellAnytime() {
  return (
    <section className="w-full min-h-screen bg-white flex flex-col items-center justify-center">
      <div className="max-w-4xl w-full mx-auto px-4 md:px-8 py-16 md:py-24 flex flex-col items-center">
      <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium text-center mb-8 md:mb-12 max-w-4xl">
        <span className="text-gray-400">Your money is always within </span>
        <span className="text-gray-400">reach. </span>
        <span className="text-black font-bold">Sell anytime</span>
      </h1>
      <div className="w-full max-w-md md:max-w-lg flex justify-center">
        <div className="relative w-full h-64 md:h-80">
          {/* Isometric illustration placeholder */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative">
              {/* Stack of papers */}
              <div className="absolute -top-8 left-4 w-24 h-32 bg-white border-2 border-gray-200 rounded shadow-lg transform rotate-12"></div>
              {/* Money/banknote */}
              <div className="absolute -top-4 left-8 w-20 h-28 bg-green-500 rounded shadow-lg transform -rotate-6 z-10"></div>
              {/* Envelope */}
              <div className="absolute top-12 left-12 w-28 h-20 bg-amber-100 border-2 border-amber-300 rounded shadow-lg transform rotate-6">
                <div className="absolute top-2 right-2 w-4 h-4 bg-red-600 rounded-full"></div>
              </div>
              {/* Open padlock */}
              <div className="absolute top-16 left-20 w-16 h-16 bg-yellow-400 rounded shadow-lg transform -rotate-12">
                <div className="absolute top-2 left-2 w-12 h-8 border-2 border-yellow-600 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
