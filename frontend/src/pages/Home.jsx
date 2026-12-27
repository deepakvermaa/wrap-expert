import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  Award, 
  ArrowRight, 
  Phone, 
  MessageCircle, 
  CheckCircle2, 
  Building2, 
  UtensilsCrossed, 
  Package, 
  Scale, 
  Truck,
  Factory
} from 'lucide-react';
import api, { readCache, writeCache, fetchWithRetry } from '../services/api';
import ProductCard from '../components/ProductCard';
import QuoteModal from '../components/QuoteModal';
import TypewriterText from '../components/TypewriterText';
import HeroMachineShowcase from '../components/HeroMachineShowcase';

export default function Home({ settings }) {
  const [featuredProducts, setFeaturedProducts] = useState(() => readCache('featured_products') || []);
  const [selectedProductForQuote, setSelectedProductForQuote] = useState(null);
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [loading, setLoading] = useState(() => !(readCache('featured_products')?.length > 0));
  const [slowWake, setSlowWake] = useState(false);

  const phone = settings?.phoneNumber || '+91 99773 30952';
  const whatsapp = settings?.whatsappNumber || '919977330952';
  const cleanPhone = phone.replace(/[^0-9+]/g, '');

  useEffect(() => {
    let active = true;
    const slowTimer = setTimeout(() => {
      if (active) setSlowWake(true);
    }, 3000);

    fetchWithRetry('/products/featured', 2, 2500)
      .then((data) => {
        if (!active) return;
        setFeaturedProducts(data);
        writeCache('featured_products', data);
      })
      .catch((err) => console.error('Error fetching home data:', err))
      .finally(() => {
        clearTimeout(slowTimer);
        if (active) setLoading(false);
      });

    return () => {
      active = false;
      clearTimeout(slowTimer);
    };
  }, []);

  const openQuoteModal = (product = null) => {
    setSelectedProductForQuote(product);
    setIsQuoteModalOpen(true);
  };

  return (
    <div className="space-y-16 lg:space-y-24 pb-16">
      
      {/* 1. HERO SECTION - Warm Linen & Earthy Split Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F4EEE3] via-[#FBF8F3] to-[#F5EFE5] border-b border-[#E3DBD0] pt-8 pb-16 lg:pt-14 lg:pb-20">
        
        {/* Subtle Kraft Clay Hairline Accent */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#E3DBD0] via-[#A47551] to-[#E3DBD0]" />

        {/* Soft Organic Radial Accent */}
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[#A47551]/8 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-[#5E705D]/8 blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            
            {/* Left Column: Factory Pitch, Dynamic Typewriter & CTAs */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Plant Identity Pill */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFFDF9] border border-[#E2D9CB] shadow-xs text-[#675E55] text-xs font-bold uppercase tracking-widest">
                <Building2 className="w-4 h-4 text-[#8C6040]" />
                <span>VS Expert Manufacturers • Plant: Gwalior (M.P.)</span>
              </div>

              {/* Editorial Serif Headline */}
              <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight leading-[1.08] text-[#2B2522]">
                Precision Food Packaging Manufacturing. <br />
                <span className="font-sans text-lg sm:text-xl lg:text-2xl font-bold text-[#3D352E] block mt-3">
                  Direct Factory: <TypewriterText />
                </span>
              </h1>

              {/* Honest Commercial Description */}
              <p className="text-[#5C534B] text-base sm:text-lg font-normal leading-relaxed max-w-2xl">
                Direct factory manufacturer of commercial-grade <strong>Aluminium Foils</strong> (11μ to 18μ, Jumbo Mother Coils &amp; Bare Rewound Rolls) and certified <strong>OGR Butter Papers</strong> under our registered brand <strong>Wrap Expert®</strong>. Direct factory-gate dispatch from our Gwalior plant for commercial kitchens, hotel chains, caterers, and wholesale distributors across India.
              </p>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4">
                <Link
                  to="/products"
                  className="px-6 py-3.5 rounded-xl bg-[#3D352E] hover:bg-[#2B2522] text-[#FFFDF9] font-bold text-sm shadow-md shadow-[#2D2724]/15 flex items-center gap-2 transition-all hover:gap-3"
                >
                  <span>Explore B2B Catalogue</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href={`https://wa.me/${whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent('Hello Wrap Expert, I am interested in wholesale pricing for your products.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 rounded-xl bg-[#4E614D] hover:bg-[#3D4D3C] text-[#FFFDF9] font-bold text-sm shadow-md shadow-[#4E614D]/15 flex items-center gap-2 transition-all active:scale-95"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Wholesale Desk</span>
                </a>

                <a
                  href={`tel:${cleanPhone}`}
                  className="px-5 py-3.5 rounded-xl bg-[#FFFDF9] hover:bg-[#F3EDE2] border border-[#DFD6C7] text-[#2D2724] font-semibold text-sm flex items-center gap-2 transition-colors shadow-xs"
                >
                  <Phone className="w-4 h-4 text-[#8C6040]" />
                  <span>Call Sales: {phone}</span>
                </a>
              </div>

              {/* Quick Value Badges */}
              <div className="pt-3 flex flex-wrap items-center gap-2 sm:gap-3 text-xs font-semibold text-[#5C534B]">
                <span className="inline-flex items-center gap-1.5 bg-[#FFFDF9] px-3 py-1.5 rounded-lg border border-[#E4DDD1] shadow-xs">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#8C6040]" /> Zero Length Shortage Guarantee
                </span>
                <span className="inline-flex items-center gap-1.5 bg-[#EDF1EC] text-[#4E614D] px-3 py-1.5 rounded-lg border border-[#D7DFD5] shadow-xs">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#4E614D]" /> 100% Food-Grade Virgin Raw Materials
                </span>
                <span className="inline-flex items-center gap-1.5 bg-[#F3ECE3] text-[#8C6040] px-3 py-1.5 rounded-lg border border-[#E4D6C5] shadow-xs">
                  <Factory className="w-3.5 h-3.5 text-[#8C6040]" /> In-House Slitting &amp; Rewinding Units
                </span>
              </div>

            </div>

            {/* Right Column: Restored Plant Machinery & Industrial Rolls Showcase */}
            <div className="lg:col-span-5">
              <HeroMachineShowcase />
            </div>

          </div>

        </div>
      </section>


      {/* 2. THE THREE FOUNDATIONAL PILLARS OF WRAP EXPERT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-[#8C6040] uppercase tracking-widest bg-[#F3ECE3] px-3.5 py-1.5 rounded-full border border-[#E4D6C5]">
            Why Packaging Wholesalers &amp; Chefs Choose Us
          </span>
          <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#2B2522] mt-3">
            The Manufacturer Advantage
          </h2>
          <p className="text-[#675E55] text-sm sm:text-base mt-2">
            The food packaging market is filled with under-weight rolls, short meters, and false micron ratings. VS Expert Manufacturers is built on absolute integrity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Pillar 1 */}
          <div className="bg-[#FFFDF9] rounded-2xl p-8 border border-[#E3DBD0] shadow-xs hover:shadow-md transition-shadow">
            <div className="w-14 h-14 rounded-2xl bg-[#F3ECE3] border border-[#E4D6C5] flex items-center justify-center text-[#8C6040] mb-6">
              <Scale className="w-7 h-7" />
            </div>
            <h3 className="text-lg font-bold text-[#2D2724] mb-2">100% Metric Guarantee</h3>
            <p className="text-[#675E55] text-sm leading-relaxed">
              When our roll says 72 meters or 1 kg net weight, you get exactly that. No thick paper cores to inflate gross weight, and no short lengths.
            </p>
            <div className="mt-4 pt-4 border-t border-[#EFE8DC] flex items-center gap-2 text-xs font-semibold text-[#8C6040]">
              <CheckCircle2 className="w-4 h-4" /> Lab-tested gauge accuracy
            </div>
          </div>

          {/* Pillar 2 */}
          <div className="bg-[#FFFDF9] rounded-2xl p-8 border border-[#E3DBD0] shadow-xs hover:shadow-md transition-shadow">
            <div className="w-14 h-14 rounded-2xl bg-[#EDF1EC] border border-[#D7DFD5] flex items-center justify-center text-[#4E614D] mb-6">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <h3 className="text-lg font-bold text-[#2D2724] mb-2">Certified Food Safety</h3>
            <p className="text-[#675E55] text-sm leading-relaxed">
              Manufactured with virgin food-grade raw materials. High heat resistance for aluminium foil, and 100% organic cellulose with OGR coating for butter paper.
            </p>
            <div className="mt-4 pt-4 border-t border-[#EFE8DC] flex items-center gap-2 text-xs font-semibold text-[#4E614D]">
              <CheckCircle2 className="w-4 h-4" /> Non-toxic &amp; direct food contact safe
            </div>
          </div>

          {/* Pillar 3 */}
          <div className="bg-[#FFFDF9] rounded-2xl p-8 border border-[#E3DBD0] shadow-xs hover:shadow-md transition-shadow">
            <div className="w-14 h-14 rounded-2xl bg-[#F3EDE2] border border-[#DFD6C7] flex items-center justify-center text-[#5C534B] mb-6">
              <Truck className="w-7 h-7" />
            </div>
            <h3 className="text-lg font-bold text-[#2D2724] mb-2">Direct Factory Dispatch</h3>
            <p className="text-[#675E55] text-sm leading-relaxed">
              Bypass middlemen, agents, and traders. Get factory-gate wholesale rates, reliable bulk carton logistics, and consistent batch-to-batch quality.
            </p>
            <div className="mt-4 pt-4 border-t border-[#EFE8DC] flex items-center gap-2 text-xs font-semibold text-[#5C534B]">
              <CheckCircle2 className="w-4 h-4" /> Fast dispatch from Gwalior (M.P.)
            </div>
          </div>

        </div>
      </section>


      {/* 3. CORE PRODUCT CATEGORIES - Aluminium Foil & Butter Paper Divisions */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#F3EDE2] rounded-3xl p-8 lg:p-12 border border-[#DFD6C7]">
          <div className="max-w-3xl mb-10">
            <span className="text-xs font-bold text-[#8C6040] uppercase tracking-widest bg-[#FFFDF9] px-3.5 py-1.5 rounded-full border border-[#E4D6C5]">
              Two Dedicated Manufacturing Divisions
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#2B2522] mt-3">
              Our Primary Manufacturing Categories
            </h2>
            <p className="text-[#675E55] text-sm mt-2">
              Every roll is precision-wound, tested for thickness and length, and dispatched in heavy-duty commercial shippers with honest specifications.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Category Card 1: Foil */}
            <div className="bg-[#FFFDF9] rounded-2xl overflow-hidden border border-[#DFD6C7] shadow-xs hover:shadow-lg transition-shadow flex flex-col justify-between">
              <div>
                <div className="relative aspect-16/9 bg-[#EFECE6] overflow-hidden border-b border-[#E3DBD0]">
                  <img 
                    src="/gallery/bare-foil-rolls.jpg" 
                    alt="Commercial Bare Aluminium Foil Rolls" 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-[#3D352E]/90 text-[#FFFDF9] text-[11px] font-bold px-2.5 py-1 rounded-md shadow-xs">
                    Division 01 • Aluminium Foil
                  </span>
                  <span className="absolute top-3 right-3 bg-[#FFFDF9]/95 text-[#2D2724] text-[11px] font-bold px-2.5 py-1 rounded-md shadow-xs border border-[#E2D9CB]">
                    11μ to 18μ Calibrated
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#2D2724] mb-2">Aluminium Foil (Jumbo &amp; Finished Rolls)</h3>
                  <p className="text-xs text-[#675E55] leading-relaxed mb-4">
                    From raw jumbo mother coils to 72-meter guaranteed rolls with metal cutters, 18-micron heavy duty 1 Kg Gross &amp; Net catering packs, and 40m/18m/9m/4m formats. High thermal retention and uniform gauge.
                  </p>
                  <div className="flex flex-wrap gap-2 text-[11px] text-[#5C534B]">
                    <span className="bg-[#F3EDE2] px-2.5 py-1 rounded-md border border-[#E2D9CB] font-medium">Jumbo Mother Coils</span>
                    <span className="bg-[#F3EDE2] px-2.5 py-1 rounded-md border border-[#E2D9CB] font-medium">1 Kg Gross &amp; Net (18μ)</span>
                    <span className="bg-[#F3EDE2] px-2.5 py-1 rounded-md border border-[#E2D9CB] font-medium">72M Full Length Guaranteed</span>
                    <span className="bg-[#F3EDE2] px-2.5 py-1 rounded-md border border-[#E2D9CB] font-medium">18M, 9M &amp; 4M Formats</span>
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 border-t border-[#EFE8DC] flex items-center justify-between">
                <span className="text-xs font-medium text-[#7D7369]">Commercial &amp; Retail Formats</span>
                <Link
                  to="/products?category=aluminium-foil"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#8C6040] hover:text-[#2D2724] transition-colors"
                >
                  <span>Explore Aluminium Foil Range</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Category Card 2: Butter Paper */}
            <div className="bg-[#FFFDF9] rounded-2xl overflow-hidden border border-[#DFD6C7] shadow-xs hover:shadow-lg transition-shadow flex flex-col justify-between">
              <div>
                <div className="relative aspect-16/9 bg-[#EFECE6] overflow-hidden border-b border-[#E3DBD0]">
                  <img 
                    src="/gallery/butter-paper-rolls.jpg" 
                    alt="Certified OGR Butter Paper Rolls" 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-[#3D473C]/90 text-[#FFFDF9] text-[11px] font-bold px-2.5 py-1 rounded-md shadow-xs">
                    Division 02 • Butter Paper
                  </span>
                  <span className="absolute top-3 right-3 bg-[#FFFDF9]/95 text-[#2D2724] text-[11px] font-bold px-2.5 py-1 rounded-md shadow-xs border border-[#E2D9CB]">
                    100% Organic Cellulose
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#2D2724] mb-2">Food-Grade Butter Paper (OGR)</h3>
                  <p className="text-xs text-[#675E55] leading-relaxed mb-4">
                    Non-stick, chlorine-free, certified Oil &amp; Grease Resistant (OGR) wrapping paper. Ideal for wrapping burgers, sandwiches, shawarmas, and lining food trays. Featuring exact 1.000 kg net packs and 25m/9m rolls.
                  </p>
                  <div className="flex flex-wrap gap-2 text-[11px] text-[#4E614D]">
                    <span className="bg-[#EDF1EC] px-2.5 py-1 rounded-md border border-[#D7DFD5] font-medium">Master Jumbo Reels</span>
                    <span className="bg-[#EDF1EC] px-2.5 py-1 rounded-md border border-[#D7DFD5] font-medium">Exact 1.000 Kg Net Weight</span>
                    <span className="bg-[#EDF1EC] px-2.5 py-1 rounded-md border border-[#D7DFD5] font-medium">500g Parchment (₹375 MRP)</span>
                    <span className="bg-[#EDF1EC] px-2.5 py-1 rounded-md border border-[#D7DFD5] font-medium">25M &amp; 9M with Metal Cutter</span>
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 border-t border-[#EFE8DC] flex items-center justify-between">
                <span className="text-xs font-medium text-[#7D7369]">Commercial &amp; Pantry Formats</span>
                <Link
                  to="/products?category=butter-paper"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#4E614D] hover:text-[#2D2724] transition-colors"
                >
                  <span>Explore Butter Paper Range</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* 4. FEATURED PRODUCTS GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-bold text-[#8C6040] uppercase tracking-widest bg-[#F3ECE3] px-3.5 py-1 rounded-full border border-[#E4D6C5]">
              Commercial Heavy Hitters
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#2B2522] mt-2">
              Featured Packaging Products
            </h2>
            <p className="text-[#675E55] text-sm mt-1">
              Direct factory supply for restaurant chains, caterers, and wholesale distributors.
            </p>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#8C6040] hover:text-[#2D2724] transition-colors"
          >
            <span>View Complete Catalogue</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="bg-[#FFFDF9] rounded-3xl border border-[#DFD6C7] py-14 px-6 text-center space-y-3 shadow-xs">
            <div className="w-9 h-9 mx-auto rounded-full border-3 border-[#DFD6C7] border-t-[#8C6040] animate-spin" />
            <p className="text-sm font-bold text-[#2D2724]">Loading live Wrap Expert® catalogue…</p>
            <p className="text-xs text-[#7D7369] max-w-md mx-auto">
              {slowWake
                ? 'Our cloud server is waking up from standby — products will appear in just a few seconds.'
                : 'Fetching latest verified products and carton packing specs.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.slice(0, 6).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onOpenQuoteModal={openQuoteModal}
                whatsappNumber={whatsapp}
              />
            ))}
          </div>
        )}
      </section>


      {/* 5. TARGET BUSINESS SECTORS */}
      <section className="bg-[#F3EDE2] py-16 lg:py-20 border-y border-[#E3DBD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#2B2522]">
              Serving Commercial Food Businesses
            </h2>
            <p className="text-[#675E55] text-sm mt-2">
              We cater exclusively to B2B bulk buyers across high-demand culinary sectors.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="bg-[#FFFDF9] rounded-2xl p-6 border border-[#E2D9CB] shadow-xs">
              <div className="w-12 h-12 rounded-xl bg-[#F3ECE3] border border-[#E4D6C5] text-[#8C6040] flex items-center justify-center mb-4">
                <UtensilsCrossed className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-[#2D2724] text-base mb-1">Restaurants &amp; Hotels</h3>
              <p className="text-xs text-[#675E55] leading-relaxed">
                Heavy duty 18-micron foils and 72-meter dispenser packs designed for high-heat roasting, oven baking, and hygienic food presentation.
              </p>
            </div>

            <div className="bg-[#FFFDF9] rounded-2xl p-6 border border-[#E2D9CB] shadow-xs">
              <div className="w-12 h-12 rounded-xl bg-[#EDF1EC] border border-[#D7DFD5] text-[#4E614D] flex items-center justify-center mb-4">
                <Package className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-[#2D2724] text-base mb-1">Cloud Kitchens &amp; QSRs</h3>
              <p className="text-xs text-[#675E55] leading-relaxed">
                Food-safe doodle print OGR butter paper prevents grease leakage in burgers, sandwiches, shawarmas, and meal trays.
              </p>
            </div>

            <div className="bg-[#FFFDF9] rounded-2xl p-6 border border-[#E2D9CB] shadow-xs">
              <div className="w-12 h-12 rounded-xl bg-[#F3ECE3] border border-[#E4D6C5] text-[#8C6040] flex items-center justify-center mb-4">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-[#2D2724] text-base mb-1">Catering &amp; Banquets</h3>
              <p className="text-xs text-[#675E55] leading-relaxed">
                Large 1 Kg Gross &amp; Net rolls with built-in metal cutters for fast, safe tearing in high-tempo live catering counters and buffet warmers.
              </p>
            </div>

            <div className="bg-[#FFFDF9] rounded-2xl p-6 border border-[#E2D9CB] shadow-xs">
              <div className="w-12 h-12 rounded-xl bg-[#EDF1EC] border border-[#D7DFD5] text-[#4E614D] flex items-center justify-center mb-4">
                <Truck className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-[#2D2724] text-base mb-1">Stockists &amp; Wholesalers</h3>
              <p className="text-xs text-[#675E55] leading-relaxed">
                Protected territory distribution, volume slab discounts, branded master shippers, and reliable production cycles from Gwalior.
              </p>
            </div>

          </div>
        </div>
      </section>


      {/* 6. CALL TO ACTION / INSTANT FACTORY ENQUIRY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-[#2C2623] via-[#3A312C] to-[#241F1D] rounded-3xl p-8 sm:p-12 text-[#FBF8F3] shadow-xl relative overflow-hidden border border-[#4E433D]">
          
          {/* Top Kraft Clay Accent Trim */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#8C6040] via-[#CFA788] to-[#8C6040]" />

          <div className="relative z-10 max-w-3xl">
            <span className="text-xs font-bold text-[#CFA788] uppercase tracking-widest bg-white/10 px-3 py-1 rounded-full border border-white/15">
              Direct Manufacturer Supply
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold mt-3 leading-tight">
              Ready to Upgrade Your Packaging Supply Chain?
            </h2>
            <p className="text-[#D2C8BD] text-sm sm:text-base mt-3 leading-relaxed">
              Connect directly with our commercial desk at VS Expert Manufacturers. Share your required roll sizes, micron specifications, or monthly carton consumption for factory-direct rates.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                onClick={() => openQuoteModal(null)}
                className="px-6 py-3.5 bg-[#A47551] hover:bg-[#8C6040] text-[#FFFDF9] font-bold text-sm rounded-xl shadow-md transition-all active:scale-95"
              >
                Request Commercial Quotation
              </button>

              <a
                href={`https://wa.me/${whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent('Hello Wrap Expert team, I am looking for a wholesale quotation for food packaging products.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 bg-[#4E614D] hover:bg-[#3F4F3E] text-[#FFFDF9] font-bold text-sm rounded-xl shadow-md flex items-center gap-2 transition-all active:scale-95 border border-[#677D66]"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Instant WhatsApp Query</span>
              </a>

              <a
                href={`tel:${cleanPhone}`}
                className="px-5 py-3.5 bg-white/10 hover:bg-white/15 text-[#FBF8F3] font-semibold text-sm rounded-xl flex items-center gap-2 transition-colors border border-white/15"
              >
                <Phone className="w-4 h-4 text-[#CFA788]" />
                <span>Call Sales: {phone}</span>
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* Quote Modal */}
      <QuoteModal
        isOpen={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
        product={selectedProductForQuote}
        settings={settings}
      />

    </div>
  );
}
