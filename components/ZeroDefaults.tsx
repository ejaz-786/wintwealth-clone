import React from "react";
import Image from "next/image";

export default function ZeroDefaults() {
  return (
    <section className="w-full min-h-screen bg-black flex flex-col items-center justify-center">
      <div className="max-w-4xl w-full mx-auto px-4 md:px-8 py-16 md:py-24 flex flex-col items-center">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 md:mb-6 text-center">
        Zero defaults
        </h1>
        <p className="text-white text-xl md:text-2xl mb-12 md:mb-16 text-center">
        till date
        </p>

        {/* Large 3D Zero */}
        <div className="mb-10 md:mb-14">
        <div className="relative flex items-center justify-center">
          <Image
            src="/images/zerodefault.webp"
            alt="Zero defaults"
            width={200}
            height={200}
            className="w-40 md:w-48 lg:w-56 h-auto"
            priority
          />
        </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 w-full mb-12 md:mb-16">
          <div className="bg-gray-800 p-6 md:p-8 rounded-lg">
          <p className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2">
            ₹7,000+ crores
          </p>
          <p className="text-gray-400 text-sm md:text-base">
            Bonds sold so far
          </p>
          </div>
          <div className="bg-gray-800 p-6 md:p-8 rounded-lg">
          <p className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2">
            ₹2,700+ crores
          </p>
          <p className="text-gray-400 text-sm md:text-base">Already repaid</p>
          </div>
        </div>

        {/* Disclaimer */}
        <p className="text-gray-500 text-xs md:text-sm text-center max-w-3xl leading-relaxed">
        Zero defaults till date indicates that, as of now, no bonds issued on
        Wint Wealth have defaulted. However, this does not guarantee that
        defaults will not occur in the future.
        </p>
      </div>
    </section>
  );
}
