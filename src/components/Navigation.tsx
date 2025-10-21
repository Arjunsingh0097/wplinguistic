'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Navigation() {
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className="bg-white shadow-lg border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          {/* Logo Section */}
          <Link href="/" className="flex items-center hover:opacity-80 transition-opacity duration-200">
            <div className="shrink-0">
              <div className="flex items-center space-x-2 sm:space-x-3">
                {/* Logo */}
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-linear-to-br from-blue-600 to-orange-500 rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-lg sm:text-xl">W</span>
                </div>
                {/* Company Name */}
                <div className="flex flex-col">
                  <span className="text-xl sm:text-2xl font-bold text-gray-900">Word</span>
                  <span className="text-xs text-gray-600 font-medium uppercase tracking-wider hidden xs:block">Legal Translations</span>
                </div>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <Link 
                href={isHomePage ? "#services" : "/#services"} 
                className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-semibold transition-colors duration-200 border-b-2 border-transparent hover:border-blue-600"
              >
                Services
              </Link>
              <Link 
                href={isHomePage ? "#legal-expertise" : "/#legal-expertise"} 
                className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-semibold transition-colors duration-200 border-b-2 border-transparent hover:border-blue-600"
              >
                Legal Expertise
              </Link>
              <Link 
                href={isHomePage ? "#languages" : "/#languages"} 
                className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-semibold transition-colors duration-200 border-b-2 border-transparent hover:border-blue-600"
              >
                Languages
              </Link>
              <Link 
                href={isHomePage ? "#testimonials" : "/#testimonials"} 
                className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-semibold transition-colors duration-200 border-b-2 border-transparent hover:border-blue-600"
              >
                Testimonials
              </Link>
              <Link 
                href="/contact" 
                className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-semibold transition-colors duration-200 border-b-2 border-transparent hover:border-blue-600"
              >
                Contact
              </Link>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="hidden sm:flex items-center space-x-2 lg:space-x-4">
            <button className="bg-blue-600 text-white px-3 py-2 lg:px-6 lg:py-2 rounded-lg text-xs lg:text-sm font-semibold hover:bg-blue-700 transition-colors duration-200 shadow-md hover:shadow-lg">
              Get Quote
            </button>
            <button className="bg-orange-500 text-white px-3 py-2 lg:px-6 lg:py-2 rounded-lg text-xs lg:text-sm font-semibold hover:bg-orange-600 transition-colors duration-200 shadow-md hover:shadow-lg">
              Upload Document
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button 
              onClick={toggleMobileMenu}
              className="text-gray-700 hover:text-blue-600 p-2 transition-colors duration-200"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        <div className={`lg:hidden border-t border-gray-200 bg-white transition-all duration-300 ease-in-out ${
          isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
        }`}>
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link 
              href={isHomePage ? "#services" : "/#services"} 
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md transition-colors"
            >
              Services
            </Link>
            <Link 
              href={isHomePage ? "#legal-expertise" : "/#legal-expertise"} 
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md transition-colors"
            >
              Legal Expertise
            </Link>
            <Link 
              href={isHomePage ? "#languages" : "/#languages"} 
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md transition-colors"
            >
              Languages
            </Link>
            <Link 
              href={isHomePage ? "#testimonials" : "/#testimonials"} 
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md transition-colors"
            >
              Testimonials
            </Link>
            <Link 
              href="/contact" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md transition-colors"
            >
              Contact
            </Link>
            <div className="px-3 py-2 space-y-2 sm:hidden">
              <button className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors">
                Get Quote
              </button>
              <button className="w-full bg-orange-500 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-orange-600 transition-colors">
                Upload Document
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
