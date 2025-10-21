'use client';

import { useState, useEffect } from 'react';

interface ExpertiseCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  stats: string;
  delay: number;
}

function ExpertiseCard({ title, description, icon, stats, delay }: ExpertiseCardProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [count, setCount] = useState(0);

  // Card appearance delay
  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  // Animated number count
  useEffect(() => {
    if (isVisible) {
      const target = parseInt(stats.replace(/\D/g, ''));
      const increment = target / 60;
      const timer = setInterval(() => {
        setCount(prev => {
          if (prev >= target) {
            clearInterval(timer);
            return target;
          }
          return prev + increment;
        });
      }, 25);
      return () => clearInterval(timer);
    }
  }, [isVisible, stats]);

  return (
    <div
      className={`transform transition-all duration-1000 ${
        isVisible ? 'translate-x-0 opacity-100' : 'translate-x-16 opacity-0'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="bg-white/90 backdrop-blur-md border border-gray-100 shadow-xl hover:shadow-2xl rounded-2xl p-4 sm:p-6 lg:p-8 transition-all duration-500 group h-full flex flex-col hover:-translate-y-2">
        <div className="flex items-center justify-between mb-4 sm:mb-6">
          <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-gradient-to-br from-blue-600 to-orange-500 rounded-2xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300">
            {icon}
          </div>
          <div className="text-right">
            <div className="text-2xl sm:text-3xl font-bold text-blue-700 group-hover:text-orange-500 transition-colors duration-300">
              {Math.floor(count)}
              {stats.replace(/\d/g, '')}
            </div>
            <div className="text-xs sm:text-sm text-gray-500">Years Experience</div>
          </div>
        </div>

        <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3 group-hover:text-blue-700 transition-colors duration-300">
          {title}
        </h3>
        <p className="text-sm sm:text-base text-gray-600 leading-relaxed flex-grow">
          {description}
        </p>
      </div>
    </div>
  );
}

export default function LegalExpertiseSection() {
  const expertise = [
    {
      title: 'International Law',
      description:
        'Expertise in cross-border legal matters, international treaties, and multi-jurisdictional frameworks.',
      icon: (
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
      stats: '15+',
    },
    {
      title: 'Corporate Law',
      description:
        'Specialized in business contracts, mergers & acquisitions, and corporate governance documentation.',
      icon: (
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
          />
        </svg>
      ),
      stats: '12+',
    },
    {
      title: 'Immigration Law',
      description:
        'Handling immigration documents, visa applications, and citizenship legal paperwork with precision.',
      icon: (
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </svg>
      ),
      stats: '10+',
    },
    {
      title: 'Intellectual Property',
      description:
        'Specialized in patents, trademarks, and copyright protection for global and domestic clients.',
      icon: (
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
          />
        </svg>
      ),
      stats: '8+',
    },
  ];

  return (
    <section id="legal-expertise" className="relative py-12 sm:py-16 lg:py-24 bg-gradient-to-b from-white to-blue-50 overflow-hidden">
      {/* Faint background SVG */}
      <div className="absolute inset-0 bg-[url('/hero-bg.svg')] bg-cover bg-center opacity-5 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <div className="inline-block px-3 sm:px-5 py-2 bg-orange-100 text-orange-600 rounded-full text-xs sm:text-sm font-semibold mb-4 sm:mb-5 animate-pulse">
            Legal Expertise
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6 px-2">
            Our Legal Specializations
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-orange-500">
              & Expertise
            </span>
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed px-2">
            Certified translators specializing in diverse branches of law — delivering accurate, compliant, and
            confidential legal translations for global clients.
          </p>
        </div>

        {/* Expertise Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 lg:gap-10 mb-12 sm:mb-16 lg:mb-20 items-stretch">
          {expertise.map((item, index) => (
            <ExpertiseCard key={index} {...item} delay={index * 250} />
          ))}
        </div>

        {/* Translation Process */}
        <div className="bg-gradient-to-r from-blue-50 to-orange-50 rounded-3xl p-6 sm:p-8 md:p-10 lg:p-14 shadow-xl border border-gray-100 mx-2 sm:mx-0">
          <div className="text-center mb-8 sm:mb-12 lg:mb-14">
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">
              Our Translation Process
            </h3>
            <p className="text-gray-600 text-sm sm:text-base lg:text-lg">
              A precise, quality-driven workflow ensuring legal accuracy and reliability.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {[
              {
                step: '01',
                title: 'Document Analysis',
                description: 'Thorough evaluation of document structure and legal terminology.',
              },
              {
                step: '02',
                title: 'Expert Translation',
                description: 'Translation by a certified legal expert in relevant jurisdiction.',
              },
              {
                step: '03',
                title: 'Quality Review',
                description: 'Multi-level linguistic and legal verification for precision.',
              },
              {
                step: '04',
                title: 'Final Delivery',
                description: 'Certified translation delivered securely and on time.',
              },
            ].map((process, index) => (
              <div
                key={index}
                className="text-center group hover:scale-105 transition-transform duration-500"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-gradient-to-br from-blue-600 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-5 group-hover:rotate-12 transition-transform duration-500 shadow-lg">
                  <span className="text-white font-bold text-sm sm:text-base lg:text-lg">{process.step}</span>
                </div>
                <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-2 group-hover:text-blue-700 transition-colors duration-300">
                  {process.title}
                </h4>
                <p className="text-gray-600 text-xs sm:text-sm max-w-xs mx-auto">{process.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
