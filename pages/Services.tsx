import React from 'react';
import { Smartphone, Globe, Cloud, Shield, Database, Cpu, ArrowRight } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      id: "web",
      title: "Web Application Development",
      desc: "High-performance, responsive web applications built with React, Next.js, and modern frameworks.",
      icon: <Globe className="w-8 h-8 text-blue-400" />,
      features: ["SPA & PWA Development", "E-commerce Solutions", "Enterprise Portals", "CMS Integration"]
    },
    {
      id: "mobile",
      title: "Mobile App Development",
      desc: "Native and cross-platform mobile apps that provide seamless user experiences on iOS and Android.",
      icon: <Smartphone className="w-8 h-8 text-green-400" />,
      features: ["React Native & Flutter", "iOS & Android Native", "App Store Optimization", "Mobile UI/UX Design"]
    },
    {
      id: "cloud",
      title: "Cloud & DevOps",
      desc: "Scalable cloud infrastructure designed for reliability, security, and performance.",
      icon: <Cloud className="w-8 h-8 text-sky-400" />,
      features: ["AWS/Azure/GCP Migration", "CI/CD Pipelines", "Docker & Kubernetes", "Serverless Architecture"]
    },
    {
      id: "ai",
      title: "AI & Machine Learning",
      desc: "Transform your data into actionable insights with our custom AI and ML solutions.",
      icon: <Cpu className="w-8 h-8 text-purple-400" />,
      features: ["Predictive Analytics", "NLP & Chatbots", "Computer Vision", "Recommendation Systems"]
    },
    {
      id: "security",
      title: "Cybersecurity Consulting",
      desc: "Protect your digital assets with our comprehensive security audits and implementation services.",
      icon: <Shield className="w-8 h-8 text-red-400" />,
      features: ["Penetration Testing", "Security Audits", "Compliance (GDPR/HIPAA)", "Secure Coding Practices"]
    },
    {
      id: "data",
      title: "Data Engineering",
      desc: "Build robust data pipelines and warehouses to support your business intelligence needs.",
      icon: <Database className="w-8 h-8 text-yellow-400" />,
      features: ["Big Data Processing", "Data Warehousing", "ETL Pipelines", "Real-time Analytics"]
    }
  ];

  return (
    <div className="pt-24 min-h-screen bg-dark-950">
      {/* Header */}
      <div className="bg-dark-900 py-16 mb-12 relative overflow-hidden">
         <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary-900/20 to-transparent"></div>
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
           <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Services</h1>
           <p className="text-xl text-gray-400 max-w-3xl">
             We deliver end-to-end software solutions customized to your industry needs. 
             From concept to deployment, we are your technical partner.
           </p>
         </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div key={service.id} className="bg-dark-900 rounded-xl p-8 border border-dark-800 hover:border-primary-500/30 transition-all duration-300 hover:bg-dark-800/50 group">
              <div className="bg-dark-950 w-14 h-14 rounded-lg flex items-center justify-center mb-6 shadow-lg border border-dark-700 group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">{service.title}</h3>
              <p className="text-gray-400 mb-6 min-h-[60px]">{service.desc}</p>
              
              <ul className="space-y-2 mb-8">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-sm text-gray-300">
                    <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mr-2"></div>
                    {feature}
                  </li>
                ))}
              </ul>

              <button className="text-primary-400 font-medium text-sm flex items-center hover:text-primary-300 transition-colors">
                View Details <ArrowRight className="ml-1 w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-20 bg-gradient-to-r from-primary-900 to-secondary-900 rounded-2xl p-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
          <div className="relative z-10">
            <h2 className="text-3xl font-bold text-white mb-4">Ready to accelerate your growth?</h2>
            <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
              Schedule a free consultation with our solution architects to discuss your specific requirements.
            </p>
            <a href="#/contact" className="bg-white text-primary-900 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors inline-block shadow-lg">
              Get a Quote
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;