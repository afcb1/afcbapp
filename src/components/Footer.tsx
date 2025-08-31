import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin as LinkedIn, Phone, Mail, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-400 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">AFC</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">AFC Digital Service Centre</h3>
                <p className="text-gray-300">Er. Aman A Bekinal</p>
              </div>
            </div>
            <p className="text-gray-300 mb-4">
              Your trusted digital service provider for all government and official document services. 
              We make complex processes simple and accessible.
            </p>
            <div className="space-y-2 text-sm text-gray-300">
              <div className="flex items-center">
                <MapPin className="w-4 h-4 mr-2" />
                J M Road, Near K H B Colony, Bijapur, Vijayapura – 586104
              </div>
              <div className="flex items-center">
                <Phone className="w-4 h-4 mr-2" />
                +91 72-0404-2626
              </div>
              <div className="flex items-center">
                <Mail className="w-4 h-4 mr-2" />
                afcbijapur@gmail.com
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { name: 'Home', path: '/' },
                { name: 'Services', path: '/services' },
                { name: 'Latest Updates', path: '/updates' },
                { name: 'Contact', path: '/contact' },
                { name: 'Login', path: '/login' }
              ].map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.path}
                    className="text-gray-300 hover:text-white transition-colors duration-200 hover:translate-x-1 inline-block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2 text-gray-300">
              <li>Aadhaar Services</li>
              <li>Passport Services</li>
              <li>Government Schemes</li>
              <li>Tax Services</li>
              <li>Civil Services</li>
              <li>Transport Services</li>
            </ul>
          </div>
        </div>

        {/* Social Links & Copyright */}
        <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex space-x-4 mb-4 md:mb-0">
            {[
              { icon: Facebook, href: '#' },
              { icon: Twitter, href: '#' },
              { icon: Instagram, href: '#' },
              { icon: LinkedIn, href: '#' }
            ].map((social, index) => (
              <a
                key={index}
                href={social.href}
                className="bg-gray-800 p-2 rounded-full hover:bg-blue-600 transition-all duration-300 transform hover:scale-110"
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
          <div className="text-center md:text-right text-gray-300 text-sm">
            <p>&copy; 2024 AFC Digital Service Centre. All rights reserved.</p>
            <p className="mt-1">Designed & Developed with ❤️ for Digital India</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;