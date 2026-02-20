import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer id="contact" className="bg-black pt-20 pb-10 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div>
          <h3 className="text-2xl font-bold mb-6 tracking-tight">AUTO<span className="text-neon-green">VERSE</span></h3>
          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Redefining the automotive retail experience with cutting-edge technology and premium service.
          </p>
          <div className="flex gap-4">
            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
              <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-neon-green hover:text-black transition-all hover:-translate-y-1">
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-bold mb-6 text-lg text-white">Quick Links</h4>
          <ul className="space-y-4 text-gray-400 text-sm">
            {['Showroom', 'About Us', 'Financing', 'Service Center', 'Blog'].map(item => (
              <li key={item}><a href="#" className="hover:text-neon-green transition-colors">{item}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6 text-lg text-white">Vehicles</h4>
          <ul className="space-y-4 text-gray-400 text-sm">
            {['Supercars', 'Luxury SUVs', 'Electric', 'Convertibles', 'Concept Cars'].map(item => (
              <li key={item}><a href="#" className="hover:text-neon-green transition-colors">{item}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6 text-lg text-white">Contact</h4>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="text-neon-green mt-1" />
              <span>123 Innovation Drive, Tech City, TC 90210</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-neon-green" />
              <span>+1 (555) 123-4567</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-neon-green" />
              <span>contact@autoverse.com</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
        <p>&copy; 2024 Autoverse Inc. All rights reserved.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
