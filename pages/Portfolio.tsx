import React from 'react';
import { ExternalLink, Tag } from 'lucide-react';

const Portfolio: React.FC = () => {
  const projects = [
    {
      id: 1,
      title: "FinTech Dashboard",
      category: "Web Application",
      image: "https://picsum.photos/800/600?random=10",
      description: "A comprehensive financial analytics dashboard processing real-time market data with sub-second latency.",
      tags: ["React", "TypeScript", "D3.js", "Node.js"]
    },
    {
      id: 2,
      title: "MediCare Connect",
      category: "Mobile App",
      image: "https://picsum.photos/800/600?random=11",
      description: "HIPAA-compliant telemedicine app allowing patients to schedule appointments and consult doctors remotely.",
      tags: ["React Native", "Firebase", "WebRTC", "Redux"]
    },
    {
      id: 3,
      title: "EcoSmart IoT Platform",
      category: "IoT & Cloud",
      image: "https://picsum.photos/800/600?random=12",
      description: "Centralized management platform for smart home devices, focusing on energy efficiency and automation.",
      tags: ["AWS IoT", "Python", "Vue.js", "Serverless"]
    },
    {
      id: 4,
      title: "LogiChain Supply",
      category: "Enterprise Software",
      image: "https://picsum.photos/800/600?random=13",
      description: "Blockchain-based supply chain transparency tool for a global logistics firm.",
      tags: ["Hyperledger", "Go", "Angular", "Docker"]
    },
    {
      id: 5,
      title: "RetailAI Recommendation",
      category: "AI/ML",
      image: "https://picsum.photos/800/600?random=14",
      description: "Machine learning engine that increased e-commerce conversion rates by 35% via personalized suggestions.",
      tags: ["Python", "TensorFlow", "FastAPI", "PostgreSQL"]
    },
    {
      id: 6,
      title: "Urban Mobility App",
      category: "Mobile App",
      image: "https://picsum.photos/800/600?random=15",
      description: "Ride-sharing aggregator for smart cities integrating public transport APIs.",
      tags: ["Flutter", "Google Maps API", "Node.js", "Redis"]
    }
  ];

  return (
    <div className="pt-24 min-h-screen bg-dark-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Our Work</h1>
        <p className="text-xl text-gray-400 max-w-3xl">
          Explore how we've helped innovative companies disrupt their industries with cutting-edge technology.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="group rounded-xl overflow-hidden bg-dark-900 border border-dark-800 hover:border-primary-500/50 transition-all duration-300 hover:shadow-2xl">
              <div className="relative overflow-hidden h-64">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-dark-950/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <button className="bg-primary-600 text-white px-6 py-2 rounded-full font-medium flex items-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    View Case Study <ExternalLink className="ml-2 w-4 h-4" />
                  </button>
                </div>
                <div className="absolute top-4 left-4 bg-dark-950/90 backdrop-blur-sm px-3 py-1 rounded text-xs text-white uppercase tracking-wider font-semibold">
                  {project.category}
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, idx) => (
                    <span key={idx} className="flex items-center text-xs text-primary-300 bg-primary-900/20 px-2 py-1 rounded">
                      <Tag className="w-3 h-3 mr-1" /> {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Portfolio;