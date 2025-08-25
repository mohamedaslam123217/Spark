import React from 'react';
import { Zap } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold">CreativeFlow</span>
          </div>
          <p className="text-gray-400 mb-6">
            Transforming ideas into digital success stories
          </p>
          <p className="text-gray-500">
            © 2024 CreativeFlow. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;