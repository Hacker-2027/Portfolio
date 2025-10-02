import React from 'react';
import { Github, Linkedin, Mail, ExternalLink, Heart } from 'lucide-react';
import { personalInfo } from '../data/mock';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { href: personalInfo.social.github, icon: Github, label: 'GitHub' },
    { href: personalInfo.social.linkedin, icon: Linkedin, label: 'LinkedIn' },
    { href: `mailto:${personalInfo.email}`, icon: Mail, label: 'Email' },
    { href: personalInfo.social.portfolio, icon: ExternalLink, label: 'Portfolio' }
  ];

  const quickLinks = [
    { href: '#about', label: 'About' },
    { href: '#projects', label: 'Projects' },
    { href: '#skills', label: 'Skills' },
    { href: '#experience', label: 'Experience' },
    { href: '#contact', label: 'Contact' }
  ];

  return (
    <footer className="bg-gray-950 border-t border-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Main Footer Content */}
        <div className="py-16 grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <h3 className="text-2xl font-mono font-semibold text-white mb-4">
                {personalInfo.name}
              </h3>
              <p className="text-gray-400 text-lg mb-6 max-w-md">
                {personalInfo.title} passionate about creating innovative digital solutions 
                and building the future through clean, scalable code.
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-3 mb-8">
              <div className="flex items-center gap-3 text-gray-300">
                <Mail size={16} className="text-gray-500" />
                <a 
                  href={`mailto:${personalInfo.email}`}
                  className="hover:text-white transition-colors duration-200 font-mono text-sm"
                >
                  {personalInfo.email}
                </a>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <span className="w-4 h-4 flex items-center justify-center">📍</span>
                <span className="font-mono text-sm">{personalInfo.location}</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-white transition-all duration-200 p-2 border border-gray-800 hover:border-gray-600"
                    aria-label={social.label}
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-6 text-lg">Quick Links</h4>
            <nav className="space-y-3">
              {quickLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block text-gray-400 hover:text-white transition-colors duration-200 text-sm"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-6 text-lg">Services</h4>
            <div className="space-y-3 text-sm text-gray-400">
              <div>Full Stack Development</div>
              <div>Frontend Development</div>
              <div>Backend Development</div>
              <div>API Development</div>
              <div>Technical Consulting</div>
              <div>Code Review</div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            
            {/* Copyright */}
            <div className="text-gray-400 text-sm font-mono">
              © {currentYear} {personalInfo.name}. All rights reserved.
            </div>

            {/* Made with Love */}
            <div className="flex items-center gap-2 text-gray-400 text-sm">
              <span>Made with</span>
              <Heart size={14} className="text-red-500 fill-current" />
              <span>using React & Tailwind CSS</span>
            </div>

            {/* Status */}
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-gray-400 text-sm font-mono">Available for work</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;