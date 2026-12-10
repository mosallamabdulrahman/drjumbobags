
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'الرئيسية', path: '/' },
    { name: 'عن الشركة', path: '/about' },
    { name: 'منتجاتنا', path: '/products' },
    { name: 'فيديوهاتنا', path: '/#videos' },
    { name: 'تواصل معنا', path: '/contact' },
  ];

  const isActive = (path: string) => {
    if (path.includes('#')) {
      return location.pathname === '/' && location.hash === '#videos';
    }
    return location.pathname === path && !location.hash;
  };

  const handleLinkClick = (path: string) => {
    setIsOpen(false);
    if (path === '/#videos') {
      const el = document.getElementById('videos');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo Only Image */}
          <Link to="/" className="flex items-center mt-1">
            <div className="w-[6rem]">
               <img 
                src={`${import.meta.env.BASE_URL}images/logo.png`}
                 alt="Dr. Jumbo Bag" 
                 className="h-full" 
                 onError={(e) => {
                   (e.target as HTMLImageElement).src = 'https://picsum.photos/100/50?random=1';
                 }} 
               />
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => handleLinkClick(link.path)}
                className={`text-sm font-bold transition-all hover:text-[#145D31] ${
                  isActive(link.path) ? 'text-[#145D31] border-b-2 border-[#145D31] pb-1' : 'text-gray-600'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/contact"
              className="bg-[#145D31] text-white px-6 py-2.5 rounded-lg font-bold text-sm hover:bg-[#0e4424] transition-all shadow-md active:scale-95"
            >
              اتصل بنا
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-gray-600 hover:text-[#145D31]"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 py-4 px-6">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => handleLinkClick(link.path)}
                className={`text-base font-bold transition-colors ${
                  isActive(link.path) ? 'text-[#145D31]' : 'text-gray-600'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="bg-[#145D31] text-white text-center px-6 py-3 rounded-lg font-bold shadow-sm"
            >
              اطلب الآن
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
