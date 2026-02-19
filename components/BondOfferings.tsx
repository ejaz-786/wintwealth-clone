import React from "react";

interface BondCard {
  tag?: string;
  companyIcon: string;
  companyName: string;
  minInvestment: string;
  ytm: string;
  tenure: string;
  isActive: boolean;
}

const bonds: BondCard[] = [
  {
    tag: "Highest YTM",
    companyIcon: "P",
    companyName: "Progfin",
    minInvestment: "Min. ₹10k",
    ytm: "11.75%",
    tenure: "3-8 months",
    isActive: true,
  },
  {
    companyIcon: "M",
    companyName: "Muthoot MCred",
    minInvestment: "Min. ₹1k",
    ytm: "11%",
    tenure: "3-18 months",
    isActive: true,
  },
  {
    tag: "15 G/H Available",
    companyIcon: "W",
    companyName: "Wint Capital (Ambium Finserve)",
    minInvestment: "Min. ₹10k",
    ytm: "11%",
    tenure: "3-6 months",
    isActive: true,
  },
  {
    tag: "LTCG - Tax saver",
    companyIcon: "M",
    companyName: "Midland Microfin",
    minInvestment: "Min. ₹10k",
    ytm: "10%",
    tenure: "3-12 months",
    isActive: false,
  },
  {
    companyIcon: "N",
    companyName: "Navi Finserv",
    minInvestment: "Min. ₹10k",
    ytm: "10%",
    tenure: "3-9 months",
    isActive: false,
  },
  {
    companyIcon: "N",
    companyName: "Navi Finserv",
    minInvestment: "Min. ₹10k",
    ytm: "10%",
    tenure: "3-9 months",
    isActive: false,
  },
];

export default function BondOfferings() {
  return (
    <section className="w-full bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24">
        <div className="text-center mb-12 md:mb-16">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6">
            <span className="text-gray-700">Diversify </span>
            <span className="text-gray-400">portfolio </span>
            <span className="text-gray-700">with </span>
            <span className="text-gray-400">bonds</span>
          </h1>
          <p className="text-gray-600 text-lg md:text-xl">Sell anytime</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-8 md:mb-12">
          {bonds.map((bond, index) => (
            <div
              key={index}
              className={`bg-gradient-to-br from-amber-50 to-amber-100 p-4 md:p-6 rounded-xl border border-amber-200/50 ${
                bond.isActive ? "opacity-100 shadow-sm hover:shadow-xl" : "opacity-40"
              } transition-all duration-300 cursor-pointer hover:-translate-y-1`}
            >
              {bond.tag && (
                <div className="mb-3">
                  <span className="bg-white text-gray-800 text-xs md:text-sm px-2 md:px-3 py-1 rounded-full font-medium shadow-sm">
                    {bond.tag}
                  </span>
                </div>
              )}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center text-white font-bold shadow-sm">
                  {bond.companyIcon}
                </div>
                <div>
                  <p className="font-semibold text-gray-800 text-sm md:text-base">
                    {bond.companyName}
                  </p>
                  <p className="text-gray-600 text-xs md:text-sm">
                    {bond.minInvestment}
                  </p>
                </div>
              </div>
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-gray-600 text-xs md:text-sm">YTM up to</p>
                  <p className="text-2xl md:text-3xl font-bold text-gray-800">
                    {bond.ytm}
                  </p>
                  <p className="text-gray-600 text-xs md:text-sm mt-1">
                    Tenure: {bond.tenure}
                  </p>
                </div>
                <span className="text-gray-400 text-xl md:text-2xl">→</span>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button className="bg-white border-2 border-gray-800 text-gray-800 px-6 md:px-8 py-3 md:py-4 rounded-lg font-semibold hover:bg-gray-50 hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5">
            Sign up to view all
          </button>
        </div>
      </div>
    </section>
  );
}
