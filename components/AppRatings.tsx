"use client";

import React from "react";
import Image from "next/image";

export default function AppRatings() {
  return (
    <section className="w-full bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-start">
          {/* Left Section - App Ratings */}
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black mb-8 md:mb-12">
              We&apos;re highly rated on
            </h2>

            <div className="space-y-6 md:space-y-8">
              {/* Google Play Store Rating */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 md:gap-6">
                <div className="flex-1">
                  <p className="text-gray-700 text-base md:text-lg mb-2">
                    Google Play Store
                  </p>
                  <div className="flex items-center gap-3">
                    <span className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#114526]">
                      4.6
                    </span>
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
                  </div>
                </div>
              </div>

              {/* App Store Rating */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 md:gap-6">
                <div className="flex-1">
                  <p className="text-gray-700 text-base md:text-lg mb-2">
                    App Store
                  </p>
                  <div className="flex items-center gap-3">
                    <span className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#114526]">
                      4.7
                    </span>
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
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Section - App Downloads */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-6 md:gap-8">
            {/* Android App Card */}
            <div className="bg-white rounded-xl shadow-md hover:shadow-xl p-6 md:p-8 border border-gray-100 transition-all duration-300 hover:-translate-y-1">
              <div className="flex gap-2 mb-4">
                <span className="bg-gray-100 text-gray-700 text-xs md:text-sm px-3 py-1 rounded-full font-medium">
                  4.6 ★
                </span>
                <span className="bg-gray-100 text-gray-700 text-xs md:text-sm px-3 py-1 rounded-full font-medium">
                  1L+ Downloads
                </span>
              </div>

              <div className="relative mb-6 h-48 md:h-56 bg-gradient-to-br from-blue-50 to-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
                <Image
                  src="/images/android-pic.png"
                  alt="Android App"
                  width={300}
                  height={300}
                  className="w-full h-full object-contain"
                />
              </div>

              <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-2">
                Android App
              </h3>
              <p className="text-gray-600 text-sm md:text-base mb-4">
                Scan to download
              </p>

              <button className="w-full bg-gray-900 text-white px-4 md:px-6 py-3 rounded-lg font-medium hover:bg-gray-800 hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 group">
                Download App
                <svg
                  className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>

            {/* iOS App Card */}
            <div className="bg-gray-900 rounded-xl shadow-md hover:shadow-xl p-6 md:p-8 border border-gray-800 transition-all duration-300 hover:-translate-y-1">
              <div className="flex gap-2 mb-4">
                <span className="bg-gray-800 text-white text-xs md:text-sm px-3 py-1 rounded-full font-medium">
                  4.7 ★
                </span>
              </div>

              <div className="relative mb-6 h-48 md:h-56 bg-gradient-to-br from-gray-800 to-black rounded-lg flex items-center justify-center overflow-hidden">
                <Image
                  src="/images/ios-pic.png"
                  alt="iOS App"
                  width={300}
                  height={300}
                  className="w-full h-full object-contain"
                />
              </div>

              <h3 className="text-lg md:text-xl font-bold text-white mb-2">
                iOS App
              </h3>
              <p className="text-gray-400 text-sm md:text-base mb-4">
                Scan to download
              </p>

              <button className="w-full bg-white text-gray-900 px-4 md:px-6 py-3 rounded-lg font-medium hover:bg-gray-100 hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 group">
                Download App
                <svg
                  className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
