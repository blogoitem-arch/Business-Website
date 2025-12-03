import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Code, Cloud, Database, Cpu, CheckCircle } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="w-full overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Abstract Background */}
        <div className="absolute inset-0 bg-dark-950">
          <div className="absolute top-0 -left-4 w-96 h-96 bg-primary-500/20 rounded-full mix-blend-screen filter blur-[100px] opacity-50 animate-blob"></div>
          <div className="absolute top-0 -right-4 w-96 h-96 bg-secondary-500/20 rounded-full mix-blend-screen filter blur-[100px] opacity-50 animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-20 w-96 h-96 bg-purple-500/20 rounded-full mix-blend-screen filter blur-[100px] opacity-50 animate-blob animation-delay-4000"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center z-10">
          <div className="inline-flex items-center px-4 py-2 rounded-full border border-primary-500/30 bg-primary-500/10 backdrop-blur-sm mb-8 animate-fade-in">
            <span className="flex h-2 w-2 rounded-full bg-primary-500 mr-2 animate-pulse"></span>
            <span className="text-sm font-medium text-primary-300">Leading the AI Revolution</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-6 leading-tight animate-slide-up">
            Architecting the <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 via-secondary-400 to-purple-400">
              Digital Future
            </span>
          </h1>

          <p className="mt-4 text-xl text-gray-400 max-w-2xl mx-auto mb-10 animate-slide-up animation-delay-500">
            We transform complex business challenges into elegant software solutions. 
            Experience world-class development, cloud infrastructure, and AI integration.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 animate-slide-up animation-delay-700">
            <Link 
              to="/contact" 
              className="px-8 py-4 bg-primary-600 hover:bg-primary-500 text-white rounded-lg font-semibold transition-all hover:scale-105 shadow-[0_0_20px_rgba(14,165,233,0.3)] flex items-center justify-center"
            >
              Start Your Project <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link 
              to="/portfolio" 
              className="px-8 py-4 bg-dark-800 hover:bg-dark-700 text-white border border-dark-600 rounded-lg font-semibold transition-all hover:scale-105 flex items-center justify-center"
            >
              View Case Studies
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16 border-t border-white/10 pt-10 w-full animate-fade-in">
            <div className="flex flex-col items-center">
              <span className="text-4xl font-bold text-white mb-2">200+</span>
              <span className="text-gray-500 text-sm">Projects Delivered</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-4xl font-bold text-white mb-2">98%</span>
              <span className="text-gray-500 text-sm">Client Retention</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-4xl font-bold text-white mb-2">50+</span>
              <span className="text-gray-500 text-sm">Expert Engineers</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-4xl font-bold text-white mb-2">10+</span>
              <span className="text-gray-500 text-sm">Years Experience</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-dark-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Core Expertise</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">We provide a full spectrum of software development services to help your business scale.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Code className="w-8 h-8 text-primary-400" />,
                title: "Custom Development",
                desc: "Tailor-made software solutions designed to fit your unique business processes and goals."
              },
              {
                icon: <Cloud className="w-8 h-8 text-secondary-400" />,
                title: "Cloud Infrastructure",
                desc: "Scalable, secure, and robust cloud architectures using AWS, Azure, and Google Cloud."
              },
              {
                icon: <Cpu className="w-8 h-8 text-purple-400" />,
                title: "AI & Machine Learning",
                desc: "Integrate intelligent algorithms to automate tasks and gain predictive insights."
              }
            ].map((service, idx) => (
              <div key={idx} className="bg-dark-950 p-8 rounded-2xl border border-dark-800 hover:border-primary-500/50 transition-all hover:-translate-y-2 hover:shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)]">
                <div className="bg-dark-900 w-16 h-16 rounded-xl flex items-center justify-center mb-6 border border-dark-700">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                <p className="text-gray-400 leading-relaxed mb-6">
                  {service.desc}
                </p>
                <Link to="/services" className="text-primary-500 font-medium flex items-center hover:text-primary-400 transition-colors">
                  Learn more <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section className="py-24 bg-dark-950 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Why Industry Leaders Choose <span className="text-primary-500">NexusCore</span>
              </h2>
              <p className="text-gray-400 mb-8 text-lg">
                We don't just write code; we solve business problems. Our agile approach ensures rapid delivery without compromising on quality or security.
              </p>
              
              <div className="space-y-4">
                {[
                  "Enterprise-grade Security Standards",
                  "Agile Development Methodology",
                  "24/7 Dedicated Support",
                  "Transparent Communication"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-secondary-500" />
                    <span className="text-gray-300">{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-10">
                <Link to="/about" className="bg-white text-dark-950 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors">
                  Meet Our Team
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary-500 to-secondary-500 rounded-2xl transform rotate-3 blur-sm opacity-30"></div>
              <img 
                src="https://picsum.photos/800/600?random=1" 
                alt="Team working" 
                className="relative rounded-2xl shadow-2xl border border-white/10 grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;