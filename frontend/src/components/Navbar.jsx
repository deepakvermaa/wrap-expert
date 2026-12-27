import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Mail, MapPin, MessageCircle, Menu, X, ShieldCheck, Lock } from 'lucide-react';

export default function Navbar({ settings }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const phone = settings?.phoneNumber || '+91 99773 30952';
  const whatsapp = settings?.whatsappNumber || '919977330952';
  const email = settings?.email || 'vsexpertmanufacturers@gmail.com';
  const address = settings?.registeredAddress || 'Gwalior-474006 (M.P.), India';

  const cleanPhone = phone.replace(/[^0-9+]/g, '');

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Product Catalogue', path: '/products' },
    { name: 'About Manufacturer', path: '/about' },
    { name: 'Contact & Enquiries', path: '/contact' },
  ];

  const isActive = (path) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FFFDF9]/95 backdrop-blur-md shadow-xs border-b border-[#E3DBD0]">
      {/* Top B2B Contact Strip - Subtle Warm Sand Palette */}
      <div className="bg-[#F3EDE2] text-[#675E55] text-[11px] sm:text-xs py-1.5 sm:py-2 px-3 sm:px-4 border-b border-[#E3DBD0]">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <span className="flex items-center gap-1 text-[#3D352E] truncate">
              <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#8C6040] shrink-0" />
              <span className="font-medium truncate">Plant: {address}</span>
            </span>
            <span className="hidden md:inline-block text-[#D4C9B9]">|</span>
            <a 
              href={`mailto:${email}`}
              className="hidden sm:flex items-center gap-1.5 text-[#675E55] hover:text-[#2D2724] transition-colors shrink-0"
            >
              <Mail className="w-3.5 h-3.5 text-[#8C6040]" />
              <span>{email}</span>
            </a>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <span className="hidden sm:inline-flex items-center gap-1.5 text-[#4E614D] font-semibold bg-[#EDF1EC] px-2.5 py-0.5 rounded-full border border-[#D7DFD5] text-[11px]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#4E614D]" /> 100% Food Safety Certified
            </span>
          </div>
        </div>
      </div>

      {/* Subtle Kraft Clay Hairline Accent */}
      <div className="h-0.5 w-full bg-gradient-to-r from-[#E3DBD0] via-[#A47551]/70 to-[#E3DBD0]" />

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-2">
          
          {/* Logo & Manufacturer Brand */}
          <Link to="/" className="flex items-center gap-2 sm:gap-3.5 group min-w-0 shrink">
            <img 
              src="/logo.png" 
              alt="Wrap Expert Logo" 
              className="h-9 sm:h-12 w-auto object-contain shrink-0 transition-transform duration-200 group-hover:scale-105" 
            />
            <div className="min-w-0">
              <div className="flex items-center gap-1">
                <span className="text-lg sm:text-2xl font-black tracking-tight text-[#2D2724] whitespace-nowrap leading-none">
                  Wrap <span className="text-[#8C6040]">Expert</span>
                </span>
                <span className="text-[9px] sm:text-[10px] font-bold text-[#8C6040] border border-[#E4D6C5] bg-[#F3ECE3] rounded px-1 py-0.5 leading-none shrink-0">
                  ®
                </span>
              </div>
              <p className="text-[9px] sm:text-[10.5px] font-semibold text-[#7D7369] tracking-wide sm:tracking-widest uppercase whitespace-nowrap truncate mt-0.5 leading-none">
                VS Expert Manufacturers
              </p>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center space-x-1 shrink-0">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3.5 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-colors ${
                  isActive(link.path)
                    ? 'text-[#8C6040] bg-[#F3ECE3] border border-[#E4D6C5]'
                    : 'text-[#5C534B] hover:text-[#2D2724] hover:bg-[#F3EDE2]/70'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Direct CTA Buttons */}
          <div className="hidden sm:flex items-center gap-2.5 shrink-0">
            <a
              href={`tel:${cleanPhone}`}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-[#2D2724] hover:text-[#8C6040] bg-[#F3EDE2] hover:bg-[#EAE1D3] rounded-xl transition-colors border border-[#DFD6C7] whitespace-nowrap"
              title="Call Sales Office"
            >
              <Phone className="w-4 h-4 text-[#8C6040] shrink-0" />
              <span className="font-semibold">{phone}</span>
            </a>

            <a
              href={`https://wa.me/${whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent('Hello Wrap Expert, I am looking for wholesale packaging supplies for our business.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-semibold text-[#FFFDF9] bg-[#4E614D] hover:bg-[#3D4D3C] rounded-xl shadow-xs transition-all active:scale-95 whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>WhatsApp Quote</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-2">
            <a
              href={`tel:${cleanPhone}`}
              className="p-2 text-[#2D2724] bg-[#F3EDE2] border border-[#DFD6C7] rounded-xl sm:hidden"
              title="Call"
            >
              <Phone className="w-5 h-5 text-[#8C6040]" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-[#5C534B] hover:text-[#2D2724] hover:bg-[#F3EDE2] focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E3DBD0] bg-[#FFFDF9] px-4 pt-3 pb-6 space-y-3">
          <nav className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-3 rounded-xl text-base font-semibold ${
                  isActive(link.path)
                    ? 'text-[#8C6040] bg-[#F3ECE3]'
                    : 'text-[#5C534B] hover:bg-[#F3EDE2]'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="pt-3 border-t border-[#E3DBD0] space-y-2">
            <a
              href={`tel:${cleanPhone}`}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-[#F3EDE2] border border-[#DFD6C7] text-[#2D2724] rounded-xl font-semibold text-sm"
            >
              <Phone className="w-4 h-4 text-[#8C6040]" />
              Call Factory: {phone}
            </a>
            <a
              href={`https://wa.me/${whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent('Hello Wrap Expert, I am looking for wholesale packaging supplies.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-[#4E614D] text-[#FFFDF9] rounded-xl font-semibold text-sm"
            >
              <MessageCircle className="w-4 h-4" />
              Instant WhatsApp Enquiry
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
