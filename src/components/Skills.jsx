import React, { useEffect, useRef, useState } from 'react';
import { Code2, Database, Cloud, Monitor } from 'lucide-react';
import { skills } from '../data/mock';

const Skills = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [animatedSkills, setAnimatedSkills] = useState({});
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Animate skill bars with delay
          setTimeout(() => {
            const allSkills = [...skills.frontend, ...skills.backend, ...skills.database, ...skills.cloud];
            const skillLevels = {};
            allSkills.forEach(skill => {
              skillLevels[skill.name] = skill.level;
            });
            setAnimatedSkills(skillLevels);
          }, 500);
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

  const skillCategories = [
    {
      title: 'Frontend',
      icon: Monitor,
      skills: skills.frontend,
      description: 'Creating responsive and interactive user interfaces'
    },
    {
      title: 'Backend',
      icon: Code2,
      skills: skills.backend,
      description: 'Building robust server-side applications and APIs'
    },
    {
      title: 'Database',
      icon: Database,
      skills: skills.database,
      description: 'Designing and optimizing data storage solutions'
    },
    {
      title: 'Cloud & DevOps',
      icon: Cloud,
      skills: skills.cloud,
      description: 'Deploying and scaling applications in the cloud'
    }
  ];

  return (
    <section 
      id="skills" 
      ref={sectionRef}
      className="py-20 lg:py-32 bg-black text-white relative"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Section Header */}
        <div className={`text-center mb-16 transform transition-all duration-1000 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <div className="text-sm font-mono text-gray-400 uppercase tracking-wider mb-4">
            Technical Expertise
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight mb-8">
            Skills & Technologies
          </h2>
          <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            A comprehensive toolkit built through years of hands-on experience 
            and continuous learning in modern web development.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
          {skillCategories.map((category, categoryIndex) => {
            const Icon = category.icon;
            return (
              <div
                key={category.title}
                className={`transform transition-all duration-1000 ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                }`}
                style={{ transitionDelay: `${(categoryIndex + 1) * 200}ms` }}
              >
                <div className="bg-gray-950 border border-gray-800 p-8 hover:border-gray-600 transition-all duration-300">
                  
                  {/* Category Header */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className="p-3 bg-gray-800 border border-gray-700">
                      <Icon size={24} className="text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-1">
                        {category.title}
                      </h3>
                      <p className="text-sm text-gray-400">
                        {category.description}
                      </p>
                    </div>
                  </div>

                  {/* Skills List */}
                  <div className="space-y-4">
                    {category.skills.map((skill, skillIndex) => (
                      <div 
                        key={skill.name}
                        className={`transform transition-all duration-500 ${
                          isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'
                        }`}
                        style={{ transitionDelay: `${(categoryIndex + 1) * 200 + skillIndex * 100}ms` }}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-white font-medium">{skill.name}</span>
                          <span className="text-gray-400 text-sm font-mono">
                            {animatedSkills[skill.name] || 0}%
                          </span>
                        </div>
                        
                        {/* Progress Bar */}
                        <div className="w-full bg-gray-800 h-2 relative overflow-hidden">
                          <div 
                            className="h-full bg-white transition-all duration-1500 ease-out"
                            style={{ 
                              width: `${animatedSkills[skill.name] || 0}%`,
                              transitionDelay: `${(categoryIndex + 1) * 200 + skillIndex * 100 + 500}ms`
                            }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional Skills Summary */}
        <div className={`mt-16 text-center transform transition-all duration-1000 delay-1000 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-2xl font-mono font-semibold text-white mb-2">15+</div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">Technologies</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-mono font-semibold text-white mb-2">5+</div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-mono font-semibold text-white mb-2">4</div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">Specializations</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-mono font-semibold text-white mb-2">∞</div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">Learning</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;