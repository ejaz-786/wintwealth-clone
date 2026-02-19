import React from "react";

export default function Footer() {
  return (
    <footer className="w-full bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          <div>
            <h3 className="text-gray-500 text-xs md:text-sm uppercase font-semibold mb-4">
              PRODUCTS
            </h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="text-gray-800 hover:text-gray-600 text-sm md:text-base"
                >
                  Bonds
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-gray-500 text-xs md:text-sm uppercase font-semibold mb-4">
              ABOUT
            </h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="text-gray-800 hover:text-gray-600 text-sm md:text-base"
                >
                  Wint Capital
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-800 hover:text-gray-600 text-sm md:text-base"
                >
                  Our Story
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-800 hover:text-gray-600 text-sm md:text-base"
                >
                  Contact Us
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-800 hover:text-gray-600 text-sm md:text-base"
                >
                  Blogs
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-gray-500 text-xs md:text-sm uppercase font-semibold mb-4">
              IMPORTANT LINKS
            </h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="text-gray-800 hover:text-gray-600 text-sm md:text-base"
                >
                  Terms and Conditions
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-800 hover:text-gray-600 text-sm md:text-base"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-800 hover:text-gray-600 text-sm md:text-base"
                >
                  Investor Awareness
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-800 hover:text-gray-600 text-sm md:text-base"
                >
                  Risk Disclosures & Disclaimers
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 md:mt-12 pt-8 border-t border-gray-200 text-center">
          <p className="text-gray-600 text-xs md:text-sm">
            © 2026 Wint Wealth. Created by ❤️{" "}
            <a
              href="https://github.com/ejaz-786"
              target="_blank"
              className="text-blue-500 hover:text-blue-600"
            >
              Ejaz
            </a>{" "}
          </p>
        </div>
      </div>
    </footer>
  );
}
