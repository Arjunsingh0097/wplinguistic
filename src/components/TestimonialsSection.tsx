'use client';

interface TestimonialProps {
  name: string;
  role: string;
  company: string;
  avatar: string;
  content: string;
  rating: number;
}

function TestimonialCard({ name, role, company, avatar, content, rating }: TestimonialProps) {
  return (
    <div className="bg-white p-4 sm:p-6 lg:p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 group h-full flex flex-col">
      {/* Rating */}
      <div className="flex items-center mb-4 sm:mb-6">
        {[...Array(5)].map((_, i) => (
          <svg 
            key={i}
            className={`w-4 h-4 sm:w-5 sm:h-5 ${
              i < rating ? 'text-yellow-400' : 'text-gray-300'
            } group-hover:scale-110 transition-transform duration-300`}
            fill="currentColor" 
            viewBox="0 0 20 20"
          >
            <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
          </svg>
        ))}
      </div>

      {/* Content */}
      <blockquote className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6 leading-relaxed group-hover:text-gray-700 transition-colors duration-300 flex-grow">
        &ldquo;{content}&rdquo;
      </blockquote>

      {/* Author */}
      <div className="flex items-center">
        <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-blue-500 to-orange-500 rounded-full flex items-center justify-center mr-3 sm:mr-4 group-hover:scale-110 transition-transform duration-300">
          <span className="text-white font-bold text-sm sm:text-lg">{avatar}</span>
        </div>
        <div>
          <div className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-300 text-sm sm:text-base">
            {name}
          </div>
          <div className="text-gray-600 text-xs sm:text-sm">
            {role}, {company}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: "Sarah Mitchell",
      role: "Senior Partner",
      company: "Mitchell & Associates Law Firm",
      avatar: "SM",
      content: "Exceptional legal translation services! They translated our complex international contracts with incredible accuracy and attention to legal nuances. The team understood the cultural context perfectly and delivered certified translations that were accepted by courts worldwide.",
      rating: 5
    },
    {
      name: "Rajesh Kumar",
      role: "Legal Director",
      company: "TechCorp India",
      avatar: "RK",
      content: "Outstanding translation services for our Indian market expansion. They handled multiple regional languages with expertise and delivered on time. Their understanding of Indian legal systems and business practices is remarkable.",
      rating: 5
    },
    {
      name: "Maria Rodriguez",
      role: "General Counsel",
      company: "Global Enterprises Inc.",
      avatar: "MR",
      content: "Professional, reliable, and culturally aware. They made our international business communication seamless. Their certified translations have been accepted by regulatory bodies in multiple countries. Highly recommended!",
      rating: 5
    },
    {
      name: "David Chen",
      role: "Immigration Attorney",
      company: "Chen Immigration Law",
      avatar: "DC",
      content: "Their immigration document translations are flawless. Every translation has been accepted by USCIS and other immigration authorities. The attention to detail and legal accuracy is outstanding.",
      rating: 5
    },
    {
      name: "Priya Sharma",
      role: "Corporate Lawyer",
      company: "Sharma Legal Services",
      avatar: "PS",
      content: "We've been using their services for over 3 years. Their expertise in Indian legal terminology and international law is unmatched. They've helped us expand our practice globally.",
      rating: 5
    },
    {
      name: "Michael Thompson",
      role: "Managing Partner",
      company: "Thompson & Partners",
      avatar: "MT",
      content: "The best legal translation service we've ever used. Their certified translators are true professionals who understand the legal implications of every word. Highly accurate and reliable.",
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-block px-3 sm:px-4 py-2 bg-orange-100 text-orange-600 rounded-full text-xs sm:text-sm font-semibold mb-4">
            Client Testimonials
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6 px-2">
            What Our Clients Say
            <span className="block text-orange-600">About Our Services</span>
          </h2>
          <p className="text-sm sm:text-base lg:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-2">
            Trusted by legal professionals, law firms, and corporations worldwide 
            for accurate and reliable legal translation services.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 mb-12 sm:mb-16 items-stretch">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={index}
              {...testimonial}
            />
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="bg-gradient-to-r from-blue-50 to-orange-50 rounded-3xl p-6 sm:p-8 md:p-10 lg:p-12 mx-2 sm:mx-0">
          <div className="text-center mb-8 sm:mb-12">
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">
              Trusted by Legal Professionals Worldwide
            </h3>
            <p className="text-gray-600 text-sm sm:text-base lg:text-lg">
              Our track record speaks for itself
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {[
              { number: "500+", label: "Law Firms Served", icon: "⚖️" },
              { number: "10K+", label: "Legal Documents Translated", icon: "📄" },
              { number: "50+", label: "Countries Served", icon: "🌍" },
              { number: "99.9%", label: "Client Satisfaction", icon: "⭐" }
            ].map((stat, index) => (
              <div 
                key={index}
                className="text-center group hover:scale-105 transition-transform duration-300"
              >
                <div className="text-3xl sm:text-4xl mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300">
                  {stat.icon}
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-blue-600 mb-1 sm:mb-2 group-hover:text-orange-500 transition-colors duration-300">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium text-xs sm:text-sm lg:text-base">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-12 sm:mt-16">
          <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-100 mx-2 sm:mx-0">
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">
              Ready to Experience Our Legal Translation Services?
            </h3>
            <p className="text-gray-600 mb-4 sm:mb-6 text-sm sm:text-base">
              Join hundreds of satisfied clients who trust us with their legal document translations.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 sm:px-8 py-2 sm:py-3 rounded-lg font-semibold transition-all duration-300 hover:shadow-lg text-sm sm:text-base">
                Get Free Quote
              </button>
              <button className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-6 sm:px-8 py-2 sm:py-3 rounded-lg font-semibold transition-all duration-300 text-sm sm:text-base">
                View Case Studies
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
