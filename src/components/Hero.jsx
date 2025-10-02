import React, { useEffect, useState } from 'react';
import { ChevronDown, Download, ExternalLink } from 'lucide-react';
import { personalInfo } from '../data/mock';

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          
          {/* Name with Animation */}
          <div className={`transform transition-all duration-1000 delay-300 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}>
            <div className="mb-4">
              <span className="text-gray-400 text-lg font-mono">Hello, I'm</span>
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-light tracking-tight mb-6">
              <span className="block font-mono font-semibold bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
                {personalInfo.name}
              </span>
            </h1>
          </div>

          {/* Title with Animation */}
          <div className={`transform transition-all duration-1000 delay-500 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}>
            <h2 className="text-2xl md:text-3xl lg:text-4xl text-gray-300 font-light mb-8">
              {personalInfo.title}
            </h2>
          </div>

          {/* Subtitle with Animation */}
          <div className={`transform transition-all duration-1000 delay-700 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}>
            <p className="text-xl md:text-2xl text-gray-400 font-light max-w-3xl mx-auto mb-12 leading-relaxed">
              {personalInfo.subtitle}
            </p>
          </div>

          {/* CTA Buttons with Animation */}
          <div className={`transform transition-all duration-1000 delay-900 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
              <button
                onClick={() => scrollToSection('projects')}
                className="bg-white text-black px-8 py-4 rounded-none font-mono text-sm uppercase tracking-wider hover:bg-gray-200 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl min-w-48"
              >
                View My Work
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="border border-white text-white px-8 py-4 rounded-none font-mono text-sm uppercase tracking-wider hover:bg-white hover:text-black transition-all duration-300 transform hover:scale-105 flex items-center gap-2 min-w-48"
              >
                <ExternalLink size={16} />
                Get In Touch
              </button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className={`transform transition-all duration-1000 delay-1100 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}>
            <div className="grid grid-cols-3 gap-8 max-w-md mx-auto mb-16">
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-mono font-semibold text-white">5+</div>
                <div className="text-sm text-gray-400 uppercase tracking-wider">Years</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-mono font-semibold text-white">50+</div>
                <div className="text-sm text-gray-400 uppercase tracking-wider">Projects</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-mono font-semibold text-white">100%</div>
                <div className="text-sm text-gray-400 uppercase tracking-wider">Client Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 transition-all duration-1000 delay-1300 ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
      }`}>
        <button 
          onClick={() => scrollToSection('about')}
          className="flex flex-col items-center text-gray-400 hover:text-white transition-colors duration-300 group"
        >
          <span className="text-xs uppercase tracking-wider mb-2 font-mono">Scroll Down</span>
          <ChevronDown size={20} className="animate-bounce group-hover:text-white" />
        </button>
      </div>
    </section>
  );
};

export default Hero;