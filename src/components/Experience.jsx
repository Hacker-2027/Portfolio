import React, { useEffect, useRef, useState } from 'react';
import { MapPin, Calendar, ChevronRight, Award } from 'lucide-react';
import { experience } from '../data/mock';

const Experience = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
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
      id="experience" 
      ref={sectionRef}
      className="py-20 lg:py-32 bg-gray-950 text-white relative"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Section Header */}
        <div className={`text-center mb-16 transform transition-all duration-1000 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <div className="text-sm font-mono text-gray-400 uppercase tracking-wider mb-4">
            Career Journey
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight mb-8">
            Professional Experience
          </h2>
          <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            A timeline of growth, innovation, and impactful contributions 
            across diverse projects and technologies.
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-1/2 md:transform md:-translate-x-0.5 top-0 bottom-0 w-0.5 bg-gray-800"></div>

          {/* Experience Items */}
          <div className="space-y-16">
            {experience.map((exp, index) => (
              <div
                key={exp.id}
                className={`relative transform transition-all duration-1000 ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 300}ms` }}
              >
                {/* Timeline Dot */}
                <div className="absolute left-2 md:left-1/2 md:transform md:-translate-x-1/2 w-4 h-4 bg-white border-4 border-black rounded-full z-10"></div>

                {/* Content Card */}
                <div className={`ml-12 md:ml-0 ${
                  index % 2 === 0 ? 'md:pr-8 md:text-right' : 'md:pl-8 md:ml-auto'
                } md:w-1/2`}>
                  <div className="bg-gray-900 border border-gray-800 p-8 hover:border-gray-600 transition-all duration-300">
                    
                    {/* Period Badge */}
                    <div className={`inline-flex items-center gap-2 bg-gray-800 text-gray-300 px-3 py-1 text-sm font-mono mb-4 ${
                      index % 2 === 0 ? 'md:ml-auto' : ''
                    }`}>
                      <Calendar size={14} />
                      {exp.period}
                    </div>

                    {/* Job Title and Company */}
                    <div className={`mb-4 ${index % 2 === 0 ? 'md:text-right' : ''}`}>
                      <h3 className="text-2xl font-semibold text-white mb-2">
                        {exp.title}
                      </h3>
                      <div className="flex items-center gap-2 text-gray-400 mb-2">
                        <span className="text-lg font-medium">{exp.company}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-500">
                        <MapPin size={16} />
                        <span className="text-sm">{exp.location}</span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className={`text-gray-300 leading-relaxed mb-6 ${
                      index % 2 === 0 ? 'md:text-right' : ''
                    }`}>
                      {exp.description}
                    </p>

                    {/* Key Achievements */}
                    <div className={`mb-6 ${index % 2 === 0 ? 'md:text-right' : ''}`}>
                      <h4 className="text-white font-medium mb-3 flex items-center gap-2">
                        <Award size={16} />
                        Key Achievements
                      </h4>
                      <ul className={`space-y-2 ${index % 2 === 0 ? 'md:text-right' : ''}`}>
                        {exp.achievements.map((achievement, achIndex) => (
                          <li 
                            key={achIndex}
                            className={`text-gray-400 text-sm flex items-start gap-2 ${
                              index % 2 === 0 ? 'md:flex-row-reverse md:text-right' : ''
                            }`}
                          >
                            <ChevronRight size={14} className="text-gray-600 mt-0.5 flex-shrink-0" />
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technologies Used */}
                    <div className={`${index % 2 === 0 ? 'md:text-right' : ''}`}>
                      <div className={`flex flex-wrap gap-2 ${
                        index % 2 === 0 ? 'md:justify-end' : ''
                      }`}>
                        {exp.tech.map((tech, techIndex) => (
                          <span
                            key={techIndex}
                            className="text-xs bg-gray-800 text-gray-300 px-2 py-1 font-mono border border-gray-700"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Career Summary */}
        <div className={`mt-20 text-center transform transition-all duration-1000 delay-1000 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <div className="bg-gray-900 border border-gray-800 p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-semibold text-white mb-6">Career Highlights</h3>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-3xl font-mono font-semibold text-white mb-2">5+</div>
                <div className="text-sm text-gray-400 uppercase tracking-wider mb-2">Years Experience</div>
                <p className="text-gray-500 text-xs">Building scalable applications</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-mono font-semibold text-white mb-2">3</div>
                <div className="text-sm text-gray-400 uppercase tracking-wider mb-2">Companies</div>
                <p className="text-gray-500 text-xs">From startup to enterprise</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-mono font-semibold text-white mb-2">50+</div>
                <div className="text-sm text-gray-400 uppercase tracking-wider mb-2">Projects Delivered</div>
                <p className="text-gray-500 text-xs">Successful implementations</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;