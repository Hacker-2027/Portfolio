import React, { useEffect, useRef, useState } from 'react';
import { Mail, Phone, MapPin, Send, Github, Linkedin, ExternalLink } from 'lucide-react';
import { personalInfo } from '../data/mock';

const Contact = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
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

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      alert('Thank you for your message! I\'ll get back to you soon.');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setIsSubmitting(false);
    }, 1000);
  };

  const contactMethods = [
    {
      icon: Mail,
      title: 'Email',
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      description: 'Send me an email'
    },
    {
      icon: Phone,
      title: 'Phone',
      value: personalInfo.phone,
      href: `tel:${personalInfo.phone}`,
      description: 'Give me a call'
    },
    {
      icon: MapPin,
      title: 'Location',
      value: personalInfo.location,
      href: null,
      description: 'Based in'
    }
  ];

  const socialLinks = [
    {
      icon: Github,
      title: 'GitHub',
      href: personalInfo.social.github,
      description: 'Check out my code'
    },
    {
      icon: Linkedin,
      title: 'LinkedIn',
      href: personalInfo.social.linkedin,
      description: 'Connect with me'
    },
    {
      icon: ExternalLink,
      title: 'Portfolio',
      href: personalInfo.social.portfolio,
      description: 'View my work'
    }
  ];

  return (
    <section 
      id="contact" 
      ref={sectionRef}
      className="py-20 lg:py-32 bg-black text-white relative"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Section Header */}
        <div className={`text-center mb-16 transform transition-all duration-1000 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <div className="text-sm font-mono text-gray-400 uppercase tracking-wider mb-4">
            Get In Touch
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight mb-8">
            Let's Work Together
          </h2>
          <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Ready to bring your ideas to life? I'm always open to discussing new projects, 
            creative collaborations, and exciting opportunities.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Contact Information */}
          <div className={`space-y-12 transform transition-all duration-1000 delay-200 ${
            isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'
          }`}>
            
            {/* Contact Methods */}
            <div className="space-y-8">
              <h3 className="text-2xl font-semibold text-white mb-8">Contact Information</h3>
              
              {contactMethods.map((method, index) => {
                const Icon = method.icon;
                return (
                  <div key={method.title} className="flex items-start gap-4">
                    <div className="p-3 bg-gray-900 border border-gray-800 rounded-none">
                      <Icon size={20} className="text-white" />
                    </div>
                    <div>
                      <h4 className="text-white font-medium mb-1">{method.title}</h4>
                      <p className="text-gray-400 text-sm mb-2">{method.description}</p>
                      {method.href ? (
                        <a 
                          href={method.href}
                          className="text-gray-300 hover:text-white transition-colors duration-200 font-mono text-sm"
                        >
                          {method.value}
                        </a>
                      ) : (
                        <span className="text-gray-300 font-mono text-sm">{method.value}</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Social Links */}
            <div className="space-y-8">
              <h3 className="text-2xl font-semibold text-white mb-8">Follow Me</h3>
              
              <div className="space-y-6">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.title}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 text-gray-300 hover:text-white transition-all duration-200 group"
                    >
                      <div className="p-3 bg-gray-900 border border-gray-800 group-hover:border-gray-600 transition-colors duration-200">
                        <Icon size={20} />
                      </div>
                      <div>
                        <h4 className="font-medium mb-1">{social.title}</h4>
                        <p className="text-gray-400 text-sm">{social.description}</p>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Availability Status */}
            <div className="bg-gray-950 border border-gray-800 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <h4 className="text-white font-medium">Available for Work</h4>
              </div>
              <p className="text-gray-400 text-sm">
                I'm currently available for freelance projects and full-time opportunities. 
                Let's discuss how we can work together!
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className={`transform transition-all duration-1000 delay-400 ${
            isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'
          }`}>
            <div className="bg-gray-950 border border-gray-800 p-8">
              <h3 className="text-2xl font-semibold text-white mb-8">Send a Message</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name and Email Row */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-gray-300 text-sm font-medium mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full bg-gray-900 border border-gray-700 text-white px-4 py-3 focus:border-white focus:outline-none transition-colors duration-200"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-gray-300 text-sm font-medium mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full bg-gray-900 border border-gray-700 text-white px-4 py-3 focus:border-white focus:outline-none transition-colors duration-200"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label htmlFor="subject" className="block text-gray-300 text-sm font-medium mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-gray-900 border border-gray-700 text-white px-4 py-3 focus:border-white focus:outline-none transition-colors duration-200"
                    placeholder="Project inquiry, collaboration, etc."
                  />
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-gray-300 text-sm font-medium mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    className="w-full bg-gray-900 border border-gray-700 text-white px-4 py-3 resize-y focus:border-white focus:outline-none transition-colors duration-200"
                    placeholder="Tell me about your project, timeline, budget, and any specific requirements..."
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-white text-black px-8 py-4 font-mono text-sm uppercase tracking-wider hover:bg-gray-200 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-3"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;