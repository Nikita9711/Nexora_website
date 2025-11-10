import { Linkedin, Youtube, Mail, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="text-2xl font-bold text-white mb-4">
              NEXORA<span className="text-blue-500">TECH</span>
            </div>
            <p className="text-sm mb-4">
              Strategic IT. Scalable Innovation. Industry-Driven Results.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-slate-800 rounded-lg hover:bg-blue-600 transition-colors"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-slate-800 rounded-lg hover:bg-red-600 transition-colors"
              >
                <Youtube size={20} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-blue-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-blue-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <a href="#services" className="hover:text-blue-400 transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#insights" className="hover:text-blue-400 transition-colors">
                  Insights
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-2">
                <Mail size={16} className="mt-1 flex-shrink-0" />
                <div>
                  <a
                    href="mailto:aparna@nexoratechsolutions.com"
                    className="hover:text-blue-400 transition-colors block"
                  >
                    aparna@nexoratechsolutions.com
                  </a>
                  <a
                    href="mailto:preeti@nexoratechsolutions.com"
                    className="hover:text-blue-400 transition-colors block"
                  >
                    preeti@nexoratechsolutions.com
                  </a>
                </div>
              </li>
              <li className="flex items-center space-x-2">
                <Phone size={16} />
                <a href="tel:+918799918172" className="hover:text-blue-400 transition-colors">
                  +91-8799918172
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 text-sm text-center">
          <p>&copy; {new Date().getFullYear()} Nexora Tech. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
