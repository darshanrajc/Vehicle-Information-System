import React from 'react';
import { Car, Github, Twitter, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white pt-10 pb-6" data-aos="fade-up" data-aos-duration="800">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center mb-4">
              <Car className="h-8 w-8 text-blue-500 mr-2" />
              <h3 className="text-xl font-bold">SAR Vehicle System</h3>
            </div>
            <p className="text-gray-400 mb-4">
              A comprehensive platform for managing vehicles and their owners in search and rescue operations.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Github className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="/" className="text-gray-400 hover:text-white transition-colors">Home</a></li>
              <li><a href="/owners" className="text-gray-400 hover:text-white transition-colors">Owners</a></li>
              <li><a href="/vehicles" className="text-gray-400 hover:text-white transition-colors">Vehicles</a></li>
              <li><a href="/search" className="text-gray-400 hover:text-white transition-colors">Search</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <address className="not-italic text-gray-400">
              <p>123 Rescue Avenue</p>
              <p>Safety City, SC 12345</p>
              <p className="mt-2">Email: info@sarvehicles.com</p>
              <p>Phone: (555) 123-4567</p>
            </address>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-6">
          <p className="text-center text-gray-500">
            &copy; {currentYear} SAR Vehicle Information System. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;