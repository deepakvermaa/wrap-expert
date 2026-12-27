import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, MessageCircle, ShieldCheck, Award, Flame, Leaf, CheckCircle2, Instagram } from 'lucide-react';

export default function Footer({ settings }) {
  const phone = settings?.phoneNumber || '+91 99773 30952';
  const whatsapp = settings?.whatsappNumber || '919977330952';
  const email = settings?.email || 'vsexpertmanufacturers@gmail.com';
  const address = settings?.registeredAddress || 'Gwalior-474006 (M.P.), India';
  const cleanPhone = phone.replace(/[^0-9+]/g, '');

  return (
    <footer className="border-t border-[#E3DBD0]">
      
      {/* Top Warm Metallic Trim */}
      <div className="h-1 w-full bg-gradient-to-r from-[#E3DBD0] via-[#A47551] to-[#E3DBD0]" />

      {/* Top Value Assurance Strip */}
      <div className="bg-[#F3EDE2] py-8 px-4 sm:px-6 lg:px-8 border-b border-[#E3DBD0]">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          <div className="flex items-center gap-3 bg-[#FFFDF9] p-3.5 rounded-2xl border border-[#E3DBD0] shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-[#F3ECE3] border border-[#E4D6C5] flex items-center justify-center text-[#8C6040] shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xs sm:text-sm font-bold text-[#2D2724]">Zero Shortage Pledge</h3>
              <p className="text-[11px] text-[#7D7369]">Guaranteed full meters &amp; honest weight</p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-[#FFFDF9] p-3.5 rounded-2xl border border-[#E3DBD0] shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-[#EDF1EC] border border-[#D7DFD5] flex items-center justify-center text-[#4E614D] shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xs sm:text-sm font-bold text-[#2D2724]">Food Safety Certified</h3>
              <p className="text-[11px] text-[#7D7369]">100% Food-grade virgin materials</p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-[#FFFDF9] p-3.5 rounded-2xl border border-[#E3DBD0] shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-[#EFECE7] border border-[#DDD7CD] flex items-center justify-center text-[#5C534B] shrink-0">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xs sm:text-sm font-bold text-[#2D2724]">High Heat Resistance</h3>
              <p className="text-[11px] text-[#7D7369]">Oven cooking, roasting &amp; tandoor safe</p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-[#FFFDF9] p-3.5 rounded-2xl border border-[#E3DBD0] shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-[#EDF1EC] border border-[#D7DFD5] flex items-center justify-center text-[#4E614D] shrink-0">
              <Leaf className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xs sm:text-sm font-bold text-[#2D2724]">OGR Grease Protection</h3>
              <p className="text-[11px] text-[#7D7369]">Organic cellulose oil-barrier paper</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content with Subtle Photographic Aluminium Foil Texture */}
      <div className="relative bg-[#2C2623] text-[#D2C8BD] py-12 lg:py-16 overflow-hidden">
        
        {/* Real Photographic Aluminium Foil Roll Texture */}
        <img 
          src="/gallery/foil-footer-bg.jpg" 
          alt="Aluminium Foil Roll Background" 
          className="absolute inset-0 w-full h-full object-cover opacity-15 pointer-events-none select-none mix-blend-screen"
        />

        {/* Deep Espresso Contrast Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#2C2623]/95 via-[#2C2623]/88 to-[#241F1D] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            
            {/* Company Column */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <img 
                  src="/logo.png" 
                  alt="Wrap Expert" 
                  className="h-11 w-auto object-contain bg-[#FFFDF9]/95 p-1 rounded-lg" 
                />
                <div>
                  <div className="flex items-center gap-1">
                    <span className="text-xl font-black text-[#FBF8F3]">
                      Wrap <span className="text-[#CFA788]">Expert</span>
                    </span>
                    <span className="text-xs text-[#CFA788] font-bold">®</span>
                  </div>
                  <p className="text-[10px] text-[#BEB3A7] font-semibold tracking-wider uppercase">
                    VS Expert Manufacturers
                  </p>
                </div>
              </div>
              <p className="text-xs text-[#BEB3A7] leading-relaxed">
                India's trusted manufacturer of food-grade aluminium foils and OGR butter paper rolls. Supplying high-turnover hotels, restaurants, QSR chains, catering houses, and bulk wholesale distributors across India.
              </p>
              <div className="pt-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-[#38302C] border border-[#4E433D] text-[#CFA788]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#8FAE8D]" /> Direct Factory Pricing
                </span>
              </div>
            </div>

            {/* Product Lines */}
            <div>
              <h3 className="text-sm font-bold text-[#FBF8F3] uppercase tracking-wider mb-4 border-l-2 border-[#A47551] pl-2.5">
                Manufacturing Lines
              </h3>
              <ul className="space-y-2 text-xs text-[#BEB3A7]">
                <li>
                  <Link to="/products?category=aluminium-foil" className="hover:text-[#FBF8F3] transition-colors">
                    72 Metres Guaranteed Foil Roll
                  </Link>
                </li>
                <li>
                  <Link to="/products?category=aluminium-foil" className="hover:text-[#FBF8F3] transition-colors">
                    72 Metre* Star &amp; 40M Premium Foil
                  </Link>
                </li>
                <li>
                  <Link to="/products?category=aluminium-foil" className="hover:text-[#FBF8F3] transition-colors">
                    18M, 9M &amp; 4M Everyday Foil Rolls
                  </Link>
                </li>
                <li>
                  <Link to="/products?category=aluminium-foil" className="hover:text-[#FBF8F3] transition-colors">
                    1 Kg Gross &amp; Net Heavy Duty (18μ)
                  </Link>
                </li>
                <li>
                  <Link to="/products?category=butter-paper" className="hover:text-[#FBF8F3] transition-colors">
                    1.000 Kg Net Butter Paper Roll
                  </Link>
                </li>
                <li>
                  <Link to="/products?category=butter-paper" className="hover:text-[#FBF8F3] transition-colors">
                    500g Parchment Paper Pack
                  </Link>
                </li>
                <li>
                  <Link to="/products?category=butter-paper" className="hover:text-[#FBF8F3] transition-colors">
                    25M &amp; 9M Butter Paper with Cutter
                  </Link>
                </li>
              </ul>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-sm font-bold text-[#FBF8F3] uppercase tracking-wider mb-4 border-l-2 border-[#A47551] pl-2.5">
                Commercial Information
              </h3>
              <ul className="space-y-2 text-xs text-[#BEB3A7]">
                <li>
                  <Link to="/" className="hover:text-[#FBF8F3] transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/products" className="hover:text-[#FBF8F3] transition-colors">
                    Product Catalogue &amp; Specifications
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-[#FBF8F3] transition-colors">
                    About VS Expert Manufacturers
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-[#FBF8F3] transition-colors">
                    Factory Location &amp; Wholesale Enquiry
                  </Link>
                </li>
                <li className="pt-2">
                  <span className="text-[11px] text-[#9BB799] font-semibold block">
                    • Minimum Order Quantity (MOQ): Standard Master Shipper Cartons
                  </span>
                </li>
              </ul>
            </div>

            {/* Factory Contact & Wholesale Desk */}
            <div>
              <h3 className="text-sm font-bold text-[#FBF8F3] uppercase tracking-wider mb-4 border-l-2 border-[#A47551] pl-2.5">
                Factory Wholesale Desk
              </h3>
              <div className="space-y-3 text-xs text-[#BEB3A7]">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#CFA788] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[#FBF8F3]">VS Expert Manufacturers</strong><br />
                    Mfg. Plant: {address}
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#CFA788] shrink-0" />
                  <a href={`tel:${cleanPhone}`} className="hover:text-white transition-colors text-[#FBF8F3] font-semibold">
                    {phone}
                  </a>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#CFA788] shrink-0" />
                  <a href={`mailto:${email}`} className="hover:text-white transition-colors">
                    {email}
                  </a>
                </div>
                <div className="pt-2 flex flex-wrap gap-2.5">
                  <a
                    href={`https://wa.me/${whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent('Hello Wrap Expert team, I am interested in wholesale pricing for your products.')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#4E614D] hover:bg-[#3F4F3E] text-[#FFFDF9] font-bold text-xs shadow-xs transition-colors border border-[#677D66]"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp Enquiry</span>
                  </a>
                  <a
                    href="https://www.instagram.com/vs_expert_manufacturer/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#38302C] hover:bg-[#8C6040] text-[#FFFDF9] font-bold text-xs shadow-xs transition-colors border border-[#5A4C43]"
                  >
                    <Instagram className="w-4 h-4 text-[#CFA788]" />
                    <span>@vs_expert_manufacturer</span>
                  </a>
                </div>
              </div>
            </div>

          </div>

          {/* Bottom Bar */}
          <div className="mt-12 pt-8 border-t border-[#403732] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9E9388]">
            <p>
              © {new Date().getFullYear()} VS Expert Manufacturers. Brand: Wrap Expert®. All rights reserved.
            </p>
            <div className="flex items-center gap-3">
              <span>B2B Commercial Food Packaging</span>
              <span>•</span>
              <span>Gwalior (M.P.), India</span>
            </div>
          </div>

        </div>
      </div>

    </footer>
  );
}
