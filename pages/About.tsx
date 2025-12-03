import React from 'react';
import { Users, Award, Target, Coffee } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="pt-24 min-h-screen bg-dark-950">
      {/* Intro */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Innovators at Heart</h1>
          <p className="text-xl text-gray-400">
            Founded in 2015, NexusCore has grown from a small garage startup into a global software powerhouse. 
            We are driven by a singular mission: to empower businesses with transformative technology.
          </p>
        </div>
      </div>

      {/* Stats/Culture */}
      <div className="bg-dark-900 py-16 mb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex flex-col items-center text-center p-4">
              <Users className="w-10 h-10 text-primary-500 mb-4" />
              <h3 className="text-3xl font-bold text-white mb-1">50+</h3>
              <span className="text-gray-400 text-sm">Team Members</span>
            </div>
            <div className="flex flex-col items-center text-center p-4">
              <Award className="w-10 h-10 text-secondary-500 mb-4" />
              <h3 className="text-3xl font-bold text-white mb-1">15</h3>
              <span className="text-gray-400 text-sm">Industry Awards</span>
            </div>
            <div className="flex flex-col items-center text-center p-4">
              <Target className="w-10 h-10 text-green-500 mb-4" />
              <h3 className="text-3xl font-bold text-white mb-1">200+</h3>
              <span className="text-gray-400 text-sm">Projects Completed</span>
            </div>
            <div className="flex flex-col items-center text-center p-4">
              <Coffee className="w-10 h-10 text-yellow-500 mb-4" />
              <h3 className="text-3xl font-bold text-white mb-1">∞</h3>
              <span className="text-gray-400 text-sm">Coffees Consumed</span>
            </div>
          </div>
        </div>
      </div>

      {/* Team */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <h2 className="text-3xl font-bold text-white mb-12 text-center">Meet Leadership</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: "Sarah Jenkins", role: "CEO & Founder", img: "https://picsum.photos/400/400?random=20" },
            { name: "David Chen", role: "CTO", img: "https://picsum.photos/400/400?random=21" },
            { name: "Elena Rodriguez", role: "Head of Product", img: "https://picsum.photos/400/400?random=22" }
          ].map((member, idx) => (
            <div key={idx} className="bg-dark-900 rounded-2xl overflow-hidden border border-dark-800 hover:border-primary-500/30 transition-all group">
              <div className="h-64 overflow-hidden">
                <img src={member.img} alt={member.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-6 text-center">
                <h3 className="text-xl font-bold text-white mb-1">{member.name}</h3>
                <span className="text-primary-500 font-medium text-sm">{member.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;