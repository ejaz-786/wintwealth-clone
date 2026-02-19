import React from "react";
import Image from "next/image";

const partners = [
  {
    name: "ZERODHA",
    logo: "/images/zerodha-logo.svg",
    pic: "/images/zerod-pic.svg",
  },
  { name: "CRED", logo: "/images/cred-logo.svg", pic: "/images/cred-pic.svg" },
  { name: "Groww", logo: "/images/grow-logo.svg", pic: "/images/grow-pic.svg" },
  { name: "dhan", logo: "/images/dhan-logo.svg", pic: "/images/dhan-pic.svg" },
];

export default function BackedBy() {
  return (
    <section className="w-full bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black mb-12 md:mb-16 text-center">
          Backed by the best in Finance world
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="p-4 md:p-6 bg-white">
                <div className="w-20 h-20 mb-3 flex items-center justify-center shrink-0">
                  <Image
                    src={partner.logo}
                    alt={`${partner.name} logo`}
                    width={80}
                    height={80}
                    className="w-full h-full object-contain object-center"
                  />
                </div>
                {/* <p className="text-lg md:text-xl font-bold text-gray-800">
                  {partner.name}
                </p> */}
              </div>
              <div className="h-40 md:h-48 bg-gray-100 flex items-center justify-center overflow-hidden relative">
                <Image
                  src={partner.pic}
                  alt={`${partner.name} representative`}
                  fill
                  className="object-cover object-center"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
