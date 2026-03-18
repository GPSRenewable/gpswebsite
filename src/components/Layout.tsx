import { Outlet, Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, MapPin, Linkedin, Facebook, Youtube } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '../lib/utils';

export function Layout() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Projects', path: '/projects' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact Us', path: '/contact' },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans text-slate-800 bg-slate-50">
      {/* Top Bar */}
      <div className="bg-emerald-900 text-white py-2 px-4 text-sm hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex space-x-6">
            <a href="mailto:renewable.energy.services2025@gmail.com" className="flex items-center hover:text-emerald-200 transition-colors">
              <Mail className="w-4 h-4 mr-2" />
              renewable.energy.services2025@gmail.com
            </a>
            <a href="tel:+919876543210" className="flex items-center hover:text-emerald-200 transition-colors">
              <Phone className="w-4 h-4 mr-2" />
              +91 98765 43210
            </a>
          </div>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-emerald-200 transition-colors"><Linkedin className="w-4 h-4" /></a>
            <a href="#" className="hover:text-emerald-200 transition-colors"><Facebook className="w-4 h-4" /></a>
            <a href="#" className="hover:text-emerald-200 transition-colors"><Youtube className="w-4 h-4" /></a>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <header className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300 bg-white border-b border-slate-200",
        isScrolled ? "shadow-md py-2" : "py-4"
      )}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <Link to="/" className="flex items-center space-x-3">
              <img src="/WhatsApp Image 2026-03-17 at 4.40.41 PM.jpeg" alt="GPS Renewable Energy Services Logo" className="h-12 w-auto object-contain" />
              <div className="flex items-center space-x-2">
                <span className="text-2xl font-bold text-emerald-800 tracking-tight">GPS</span>
                <span className="text-sm font-medium text-slate-500 leading-tight hidden sm:block border-l-2 border-emerald-500 pl-2">
                  Renewable Energy<br/>Services
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-emerald-600",
                    location.pathname === link.path ? "text-emerald-700 font-semibold" : "text-slate-600"
                  )}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            <Link to="/contact" className="hidden md:inline-flex items-center justify-center px-6 py-2.5 border border-transparent text-sm font-medium rounded-md text-white bg-emerald-600 hover:bg-emerald-700 transition-colors shadow-sm">
              Get a Quote
            </Link>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2 text-slate-600"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-slate-200 shadow-lg">
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={cn(
                    "block px-3 py-3 rounded-md text-base font-medium",
                    location.pathname === link.path ? "bg-emerald-50 text-emerald-700" : "text-slate-700 hover:bg-slate-50 hover:text-emerald-600"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <Link to="/contact" className="block w-full text-center mt-4 px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-emerald-600 hover:bg-emerald-700">
                Get a Quote
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center space-x-3 mb-4">
                <img src="/WhatsApp Image 2026-03-17 at 4.40.41 PM.jpeg" alt="GPS Renewable Energy Services Logo" className="h-10 w-auto object-contain bg-white/10 rounded p-1" />
                <span className="text-2xl font-bold text-white tracking-tight block">GPS</span>
              </div>
              <p className="text-sm text-slate-400 mb-6">
                Powering Sustainable Energy with Engineering Excellence. Your reliable technical partner in the renewable energy sector.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-slate-400 hover:text-white transition-colors"><Linkedin className="w-5 h-5" /></a>
                <a href="#" className="text-slate-400 hover:text-white transition-colors"><Facebook className="w-5 h-5" /></a>
                <a href="#" className="text-slate-400 hover:text-white transition-colors"><Youtube className="w-5 h-5" /></a>
              </div>
            </div>
            
            <div>
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Quick Links</h3>
              <ul className="space-y-3">
                {navLinks.map(link => (
                  <li key={link.name}>
                    <Link to={link.path} className="text-sm hover:text-emerald-400 transition-colors">{link.name}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Core Services</h3>
              <ul className="space-y-3">
                <li><Link to="/services" className="text-sm hover:text-emerald-400 transition-colors">Solar Projects</Link></li>
                <li><Link to="/services" className="text-sm hover:text-emerald-400 transition-colors">Wind Energy</Link></li>
                <li><Link to="/services" className="text-sm hover:text-emerald-400 transition-colors">BESS</Link></li>
                <li><Link to="/services" className="text-sm hover:text-emerald-400 transition-colors">Hybrid Projects</Link></li>
                <li><Link to="/services" className="text-sm hover:text-emerald-400 transition-colors">O&M Services</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Contact Us</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <MapPin className="w-5 h-5 mr-3 text-emerald-500 shrink-0" />
                  <span className="text-sm">Indore, Madhya Pradesh, India</span>
                </li>
                <li className="flex items-center">
                  <Phone className="w-5 h-5 mr-3 text-emerald-500 shrink-0" />
                  <span className="text-sm">+91 98765 43210</span>
                </li>
                <li className="flex items-center">
                  <Mail className="w-5 h-5 mr-3 text-emerald-500 shrink-0" />
                  <span className="text-sm">renewable.energy.services2025@gmail.com</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-slate-500">
              &copy; {new Date().getFullYear()} GPS Renewable Energy Services. All rights reserved.
            </p>
            <div className="mt-4 md:mt-0 flex space-x-4">
              <Link to="/admin" className="text-sm text-slate-500 hover:text-white transition-colors">Admin Login</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
