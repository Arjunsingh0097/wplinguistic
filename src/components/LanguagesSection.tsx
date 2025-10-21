'use client';

function LanguageCard({ name, flag, description }: { name: string; flag: string; description: string }) {
  return (
    <div className="bg-white p-3 sm:p-4 lg:p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 group cursor-pointer h-full flex flex-col justify-center">
      <div className="text-center">
        <div className="text-3xl sm:text-4xl lg:text-6xl mb-2 sm:mb-3 lg:mb-4 group-hover:scale-110 transition-transform duration-300">
          {flag}
        </div>
        <h3 className="text-sm sm:text-base lg:text-lg font-semibold text-gray-900 mb-1 sm:mb-2 group-hover:text-blue-600 transition-colors duration-300">
          {name}
        </h3>
        <p className="text-xs sm:text-sm text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
          {description}
        </p>
      </div>
    </div>
  );
}

function IndianLanguageCard({ name, description }: { name: string; description: string }) {
  return (
    <div className="bg-gradient-to-br from-orange-50 to-blue-50 p-3 sm:p-4 lg:p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-orange-200 group cursor-pointer h-full flex flex-col justify-center">
      <div className="text-center">
        <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 mx-auto mb-2 sm:mb-3 lg:mb-4 bg-gradient-to-br from-orange-500 to-blue-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
          <span className="text-white font-bold text-sm sm:text-base lg:text-xl">{name.charAt(0)}</span>
        </div>
        <h3 className="text-sm sm:text-base lg:text-lg font-semibold text-gray-900 mb-1 sm:mb-2 group-hover:text-orange-600 transition-colors duration-300">
          {name}
        </h3>
        <p className="text-xs sm:text-sm text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
          {description}
        </p>
      </div>
    </div>
  );
}

export default function LanguagesSection() {
  const languages = [
    { name: 'English', flag: '🇺🇸', description: 'Legal & Official Translations' },
    { name: 'Hindi', flag: '🇮🇳', description: 'Certified Legal Translations' },
    { name: 'Spanish', flag: '🇪🇸', description: 'Professional Legal Translations' },
    { name: 'French', flag: '🇫🇷', description: 'Accurate Legal Documents' },
    { name: 'German', flag: '🇩🇪', description: 'Precision Legal Texts' },
    { name: 'Chinese', flag: '🇨🇳', description: 'Expert Legal Translation' },
    { name: 'Japanese', flag: '🇯🇵', description: 'Trusted Legal Translators' },
    { name: 'Arabic', flag: '🇸🇦', description: 'Official Legal Translations' },
    { name: 'Portuguese', flag: '🇵🇹', description: 'Certified Legal Experts' },
    { name: 'Russian', flag: '🇷🇺', description: 'Legal & Court Document Support' },
    { name: 'Italian', flag: '🇮🇹', description: 'Expert Legal Translation' },
    { name: 'Korean', flag: '🇰🇷', description: 'Legal & Corporate Translation' },
    { name: 'Dutch', flag: '🇳🇱', description: 'Professional Legal Service' },
    { name: 'Swedish', flag: '🇸🇪', description: 'Court-Ready Translations' },
    { name: 'Norwegian', flag: '🇳🇴', description: 'Trusted Legal Experts' },
    { name: 'Danish', flag: '🇩🇰', description: 'Certified Legal Documents' },
  ];

  const indianLanguages = [
    { name: 'Tamil', description: 'Legal Translation Services' },
    { name: 'Telugu', description: 'Certified Legal Experts' },
    { name: 'Bengali', description: 'Professional Legal Assistance' },
    { name: 'Gujarati', description: 'Court Document Translation' },
    { name: 'Marathi', description: 'Official Legal Services' },
    { name: 'Punjabi', description: 'Precise Legal Drafts' },
    { name: 'Kannada', description: 'Certified Legal Translation' },
    { name: 'Malayalam', description: 'Accurate Legal Content' },
  ];

  return (
    <section id="languages" className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-white via-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 xl:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-block px-3 sm:px-4 py-2 bg-blue-100 text-blue-600 rounded-full text-xs sm:text-sm font-semibold mb-4">
            Global Language Expertise
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6 leading-tight px-2">
            Premium Legal Translation Services
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-orange-500 mt-1 sm:mt-2">
              Across Every Language
            </span>
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed px-2">
            Trusted by law firms and global clients for certified, precise, and culturally
            accurate legal translations.
          </p>
        </div>

        {/* International */}
        <div className="mb-12 sm:mb-16">
          <h3 className="text-xl sm:text-2xl font-bold text-gray-900 text-center mb-6 sm:mb-8">
            International Languages
          </h3>
           <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-2 sm:gap-3 lg:gap-4">
             {languages.map((language, index) => (
               <LanguageCard key={index} {...language} />
             ))}
           </div>
        </div>

        {/* Indian */}
        <div className="mb-12 sm:mb-16">
          <h3 className="text-xl sm:text-2xl font-bold text-gray-900 text-center mb-6 sm:mb-8">
            Indian Regional Languages
          </h3>
           <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-2 sm:gap-3 lg:gap-4">
             {indianLanguages.map((language, index) => (
               <IndianLanguageCard key={index} {...language} />
             ))}
           </div>
        </div>

        {/* Stats */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 md:p-10 lg:p-12 shadow-lg border border-gray-100 mx-2 sm:mx-0">
          <div className="text-center mb-8 sm:mb-12">
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">
              Our Translation Excellence
            </h3>
            <p className="text-gray-600 text-sm sm:text-base lg:text-lg">
              Delivering precision, confidentiality, and accuracy in every word.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {[
              { number: '50+', label: 'Languages Supported', color: 'text-blue-600' },
              { number: '2500+', label: 'Projects Delivered', color: 'text-orange-500' },
              { number: '100+', label: 'Certified Translators', color: 'text-green-600' },
              { number: '99.9%', label: 'Client Satisfaction', color: 'text-purple-600' },
            ].map((stat, index) => (
              <div
                key={index}
                className="text-center group hover:scale-105 transition-transform duration-300"
              >
                <div
                  className={`text-2xl sm:text-3xl lg:text-4xl font-bold ${stat.color} mb-1 sm:mb-2 group-hover:scale-110 transition-transform duration-300`}
                >
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium text-xs sm:text-sm lg:text-base">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12 sm:mt-16">
          <div className="bg-gradient-to-r from-blue-600 to-orange-500 rounded-2xl p-6 sm:p-8 lg:p-10 text-white shadow-xl mx-2 sm:mx-0">
            <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">
              Need Legal Translation in Any Language?
            </h3>
            <p className="text-white/90 mb-4 sm:mb-6 text-sm sm:text-base lg:text-lg">
              Reach out to our certified translators for precise and confidential legal
              translations tailored to your needs.
            </p>
            <button className="bg-white text-blue-600 hover:bg-gray-100 px-6 sm:px-8 py-2 sm:py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg text-sm sm:text-base">
              Request a Free Quote
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
