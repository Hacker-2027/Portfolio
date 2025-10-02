import React, { useEffect, useRef, useState } from 'react';
import { MapPin, Mail, Phone, Download } from 'lucide-react';
import { personalInfo } from '../data/mock';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section 
      id="about" 
      ref={sectionRef}
      className="py-20 lg:py-32 bg-black text-white relative"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left Content */}
          <div className={`space-y-8 transform transition-all duration-1000 ${
            isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'
          }`}>
            <div>
              <div className="text-sm font-mono text-gray-400 uppercase tracking-wider mb-4">
                About Me
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight mb-8">
                Building the future, 
                <span className="block text-gray-400">one line at a time</span>
              </h2>
            </div>

            <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
              {personalInfo.bio}
            </p>

            {/* Contact Info */}
            <div className="space-y-4 pt-8">
              <div className="flex items-center gap-4 text-gray-300">
                <MapPin size={20} className="text-gray-500" />
                <span>{personalInfo.location}</span>
              </div>
              <div className="flex items-center gap-4 text-gray-300">
                <Mail size={20} className="text-gray-500" />
                <a 
                  href={`mailto:${personalInfo.email}`}
                  className="hover:text-white transition-colors duration-200"
                >
                  {personalInfo.email}
                </a>
              </div>
              <div className="flex items-center gap-4 text-gray-300">
                <Phone size={20} className="text-gray-500" />
                <a 
                  href={`tel:${personalInfo.phone}`}
                  className="hover:text-white transition-colors duration-200"
                >
                  {personalInfo.phone}
                </a>
              </div>
            </div>

            {/* Download Resume Button */}
            <div className="pt-8">
              <button className="border border-white text-white px-8 py-4 rounded-none font-mono text-sm uppercase tracking-wider hover:bg-white hover:text-black transition-all duration-300 transform hover:scale-105 flex items-center gap-3">
                <Download size={16} />
                Download Resume
              </button>
            </div>
          </div>

          {/* Right Content - Stats & Highlights */}
          <div className={`transform transition-all duration-1000 delay-300 ${
            isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'
          }`}>
            <div className="space-y-12">
              
              {/* Professional Stats */}
              <div className="grid grid-cols-2 gap-8">
                <div className="text-center p-6 border border-gray-800 bg-gray-900/20">
                  <div className="text-3xl font-mono font-semibold text-white mb-2">5+</div>
                  <div className="text-sm text-gray-400 uppercase tracking-wider">Years Experience</div>
                </div>
                <div className="text-center p-6 border border-gray-800 bg-gray-900/20">
                  <div className="text-3xl font-mono font-semibold text-white mb-2">50+</div>
                  <div className="text-sm text-gray-400 uppercase tracking-wider">Projects Completed</div>
                </div>
                <div className="text-center p-6 border border-gray-800 bg-gray-900/20">
                  <div className="text-3xl font-mono font-semibold text-white mb-2">20+</div>
                  <div className="text-sm text-gray-400 uppercase tracking-wider">Happy Clients</div>
                </div>
                <div className="text-center p-6 border border-gray-800 bg-gray-900/20">
                  <div className="text-3xl font-mono font-semibold text-white mb-2">99%</div>
                  <div className="text-sm text-gray-400 uppercase tracking-wider">Success Rate</div>
                </div>
              </div>

              {/* Key Highlights */}
              <div className="space-y-6">
                <h3 className="text-xl font-mono text-white mb-6">What I Bring</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-2 h-2 bg-white mt-3 flex-shrink-0"></div>
                    <div>
                      <h4 className="text-white font-medium mb-1">Technical Excellence</h4>
                      <p className="text-gray-400 text-sm">Clean, scalable code with focus on performance and maintainability</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-2 h-2 bg-white mt-3 flex-shrink-0"></div>
                    <div>
                      <h4 className="text-white font-medium mb-1">Problem Solving</h4>
                      <p className="text-gray-400 text-sm">Analytical approach to complex challenges with innovative solutions</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-2 h-2 bg-white mt-3 flex-shrink-0"></div>
                    <div>
                      <h4 className="text-white font-medium mb-1">Team Leadership</h4>
                      <p className="text-gray-400 text-sm">Mentoring junior developers and driving technical decisions</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-2 h-2 bg-white mt-3 flex-shrink-0"></div>
                    <div>
                      <h4 className="text-white font-medium mb-1">Continuous Learning</h4>
                      <p className="text-gray-400 text-sm">Staying current with latest technologies and best practices</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;