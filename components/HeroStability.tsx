import React from 'react';

export default function HeroStability() {
  return (
    <section className="w-full min-h-screen bg-[#1A1A1A] flex flex-col items-center justify-center">
      <div className="max-w-4xl w-full mx-auto px-4 md:px-8 py-16 md:py-24 text-center">
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-center mb-4 md:mb-6">
        <span className="text-gray-400">It&apos;s time to add </span>
        <span className="text-white font-bold">stability</span>
        <span className="text-gray-400"> to your portfolio</span>
        </h1>
        <p className="text-gray-400 text-lg md:text-xl mb-8 md:mb-12 text-center">
        Without compromising on high returns.
        </p>
        <button className="bg-white text-black px-6 md:px-8 py-3 md:py-4 rounded-lg font-semibold hover:bg-gray-100 hover:shadow-xl transition-all duration-300 text-sm md:text-base hover:-translate-y-0.5">
          Get Started
        </button>
      </div>
    </section>
  );
}
