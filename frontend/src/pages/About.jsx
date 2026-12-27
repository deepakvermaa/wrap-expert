import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Building2, 
  ShieldCheck, 
  Award, 
  MapPin, 
  CheckCircle2, 
  Scale, 
  Truck, 
  Factory, 
  Phone, 
  MessageCircle 
} from 'lucide-react';

export default function About({ settings }) {
  const phone = settings?.phoneNumber || '+91 99773 30952';
  const whatsapp = settings?.whatsappNumber || '919977330952';
  const address = settings?.registeredAddress || 'Gwalior-474006, Madhya Pradesh, India';
  const ownerName = settings?.ownerName || 'Vijay Shankar Verma';
  const ownerPhotoUrl = settings?.ownerPhotoUrl || '';
  const cleanPhone = phone.replace(/[^0-9+]/g, '');

  return (
    <div className="space-y-16 pb-16">
      
      {/* Hero Header - Warm Linen & Oat Sand */}
      <section className="bg-gradient-to-b from-[#F3EDE2] via-[#FBF8F3] to-[#F5EFE5] border-b border-[#E3DBD0] py-14 lg:py-20 text-[#2D2724]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-bold text-[#8C6040] uppercase tracking-widest bg-[#FFFDF9] px-3.5 py-1.5 rounded-full border border-[#E4D6C5]">
            About The Manufacturer
          </span>
          <h1 className="font-editorial text-4xl sm:text-5xl font-bold tracking-tight text-[#2B2522]">
            Setting the Standard for Commercial Food Packaging in India
          </h1>
          <p className="text-[#675E55] text-base sm:text-lg leading-relaxed">
            <strong>VS Expert Manufacturers</strong> operates our modern packaging conversion plant from Gwalior (Madhya Pradesh), producing premium food-grade aluminium foils and OGR butter paper rolls under our registered trademark <strong>Wrap Expert®</strong>.
          </p>
        </div>
      </section>

      {/* The Story & Integrity Pledge */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-5">
            <span className="text-xs font-bold text-[#8C6040] uppercase tracking-wider bg-[#F3ECE3] px-3 py-1 rounded-full border border-[#E4D6C5]">
              Our Founding Mission
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#2B2522]">
              Why We Founded VS Expert Manufacturers
            </h2>
            <p className="text-[#5C534B] text-sm leading-relaxed">
              In the Indian commercial food packaging sector, a widespread problem has persisted for years: traders and generic suppliers frequently sell rolls labelled as "72 Meters" or "1 Kg" that fall drastically short in actual metric length, or use heavy cardboard inner cores to deceptively inflate gross weight.
            </p>
            <p className="text-[#5C534B] text-sm leading-relaxed">
              <strong>VS Expert Manufacturers</strong> was established to end this compromise. Our brand, <strong>Wrap Expert®</strong>, is founded on an uncompromising principle: <em>Honest weight, verified gauge thickness, and guaranteed full metric length.</em>
            </p>
            
            <div className="space-y-3 pt-3">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-[#EDF1EC] text-[#4E614D] border border-[#D7DFD5] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#2D2724]">Guaranteed Full Length (No Shortage Policy)</h4>
                  <p className="text-xs text-[#675E55]">Every 72m, 40m, 25m, 18m, 9m, or 4m roll contains the full stated meterage without corner-cutting.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-[#EDF1EC] text-[#4E614D] border border-[#D7DFD5] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#2D2724]">Exact 1.000 kg Net Weight Butter Paper</h4>
                  <p className="text-xs text-[#675E55]">Calibrated on precision digital scales — pure paper weight, not core trickery.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-[#EDF1EC] text-[#4E614D] border border-[#D7DFD5] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#2D2724]">Built-in High-Carbon Metal Cutters</h4>
                  <p className="text-xs text-[#675E55]">Equipped on commercial dispenser packs for safe, clean, rapid tearing during kitchen rushes.</p>
                </div>
              </div>
            </div>

          </div>

          <div className="lg:col-span-5">
            <div className="bg-[#2C2623] text-[#FBF8F3] rounded-3xl p-8 shadow-xl border border-[#4E433D] space-y-6 relative overflow-hidden">
              <div className="flex items-center gap-4">
                {/* Passport-Size Owner Portrait Slot (Uploaded via Admin Portal) */}
                <div className="w-24 h-28 rounded-2xl bg-[#F3EDE2] border-2 border-[#A47551]/60 overflow-hidden shrink-0 flex items-center justify-center shadow-md">
                  {ownerPhotoUrl ? (
                    <img
                      src={ownerPhotoUrl}
                      alt={ownerName}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="text-center px-2">
                      <span className="font-editorial text-2xl font-bold text-[#8C6040] block leading-none">VSV</span>
                      <span className="text-[9px] font-semibold uppercase tracking-wider text-[#7D7369] mt-1 block">Founder</span>
                    </div>
                  )}
                </div>

                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#CFA788] block">
                    Proprietor &amp; Founder
                  </span>
                  <h3 className="font-editorial text-2xl font-bold text-[#FBF8F3] leading-tight mt-0.5">
                    {ownerName}
                  </h3>
                  <p className="text-xs text-[#D2C8BD] mt-1">VS Expert Manufacturers</p>
                  <span className="inline-block text-[10px] text-[#CFA788] font-semibold mt-1 px-2 py-0.5 rounded bg-white/8 border border-white/10">
                    Registered Brand: Wrap Expert®
                  </span>
                </div>
              </div>

              <div className="space-y-4 text-xs text-[#D2C8BD] border-t border-[#403732] pt-5">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#CFA788] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#FFFDF9] block">Registered Manufacturing Base:</strong>
                    <span>{address}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Factory className="w-4 h-4 text-[#CFA788] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#FFFDF9] block">Production Lines:</strong>
                    <span>High-speed automated foil rewinding, micron gauge control, and OGR parchment conversion.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Truck className="w-4 h-4 text-[#9BB799] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#FFFDF9] block">Distribution Reach:</strong>
                    <span>Central India dispatch hub serving hotels, restaurant chains, and wholesalers across North, West, and Central India.</span>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={`https://wa.me/${whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent('Hello VS Expert Manufacturers, I would like to discuss distributorship / wholesale supply.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 bg-[#4E614D] hover:bg-[#3F4F3E] text-[#FFFDF9] rounded-xl text-xs font-bold transition-all border border-[#677D66]"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Connect With Management on WhatsApp</span>
                </a>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Factory Machinery & Infrastructure - Restored Spotless Machines */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#F3EDE2] rounded-3xl p-8 lg:p-12 border border-[#DFD6C7] shadow-xs">
          
          <div className="max-w-3xl mb-10">
            <span className="text-xs font-bold text-[#8C6040] uppercase tracking-widest bg-[#FFFDF9] px-3 py-1 rounded-full border border-[#E4D6C5]">
              Made in Gwalior
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#2B2522] mt-3">
              Inside Our Factory
            </h2>
            <p className="text-[#675E55] text-sm mt-2">
              This is where we convert aluminium foil and butter paper jumbo coils into finished commercial rolls prepared for dispatch to restaurants, hotels, caterers and distributors.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Machine 1: Restored Foil Rewinder */}
            <div className="bg-[#FFFDF9] rounded-2xl overflow-hidden border border-[#DFD6C7] shadow-xs hover:shadow-md transition-shadow flex flex-col">
              <div className="relative aspect-4/3 bg-[#EFECE6] overflow-hidden border-b border-[#E3DBD0]">
                <img 
                  src="/gallery/machine-angle-foil-overview.jpg" 
                  alt="High-Speed Aluminium Foil Rewinder Machine" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 bg-[#FFFDF9]/95 backdrop-blur-xs text-[#2D2724] text-xs font-bold px-3 py-1 rounded-full shadow-xs border border-[#DFD6C7]">
                  Foil Division Line
                </span>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-[#2D2724] mb-1">
                    Aluminium foil production line
                  </h3>
                  <p className="text-xs text-[#675E55] leading-relaxed">
                    We slit and rewind master foil coils into verified commercial sizes (11μ to 18μ) with electronic meter monitoring.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#EFE8DC] flex items-center justify-between text-xs text-[#7D7369]">
                  <span className="font-semibold text-[#2D2724]">Made at our factory</span>
                  <span className="font-semibold text-[#8C6040]">Length checked</span>
                </div>
              </div>
            </div>

            {/* Machine 2: Restored Butter Paper PLC Line */}
            <div className="bg-[#FFFDF9] rounded-2xl overflow-hidden border border-[#DFD6C7] shadow-xs hover:shadow-md transition-shadow flex flex-col">
              <div className="relative aspect-4/3 bg-[#EFECE6] overflow-hidden border-b border-[#E3DBD0]">
                <img 
                  src="/gallery/machine-angle-paper-controls.jpg" 
                  alt="PLC Controlled Butter Paper Processing Line" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 bg-[#FFFDF9]/95 backdrop-blur-xs text-[#2D2724] text-xs font-bold px-3 py-1 rounded-full shadow-xs border border-[#DFD6C7]">
                  Paper Division Line
                </span>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-[#2D2724] mb-1">
                    Butter paper production line
                  </h3>
                  <p className="text-xs text-[#675E55] leading-relaxed">
                    Automated PLC converting unit preparing certified OGR food-grade butter paper rolls for wrapping, lining trays and serving food.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#EFE8DC] flex items-center justify-between text-xs text-[#7D7369]">
                  <span className="font-semibold text-[#2D2724]">Made in Gwalior</span>
                  <span className="font-semibold text-[#4E614D]">For food businesses</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Quality Standards & Certifications */}
      <section className="bg-[#F3EDE2] py-16 border-y border-[#E3DBD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#2B2522]">
              Rigorous Quality &amp; Food Hygiene Benchmarks
            </h2>
            <p className="text-[#675E55] text-sm mt-2">
              Every production lot undergoes inspection before master carton sealing.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="bg-[#FFFDF9] rounded-2xl p-6 border border-[#DFD6C7] shadow-xs">
              <ShieldCheck className="w-8 h-8 text-[#4E614D] mb-3" />
              <h3 className="font-bold text-[#2D2724] text-base mb-1">100% Food Safety</h3>
              <p className="text-xs text-[#675E55] leading-relaxed">
                Non-toxic, heavy-metal-free virgin alloy aluminium and pure cellulose parchment suitable for direct hot and cold food wrapping.
              </p>
            </div>

            <div className="bg-[#FFFDF9] rounded-2xl p-6 border border-[#DFD6C7] shadow-xs">
              <Scale className="w-8 h-8 text-[#8C6040] mb-3" />
              <h3 className="font-bold text-[#2D2724] text-base mb-1">Electronic Weight Calibration</h3>
              <p className="text-xs text-[#675E55] leading-relaxed">
                Tare-compensated digital weighing to ensure our 1 kg and 500g butter paper packs deliver 100% net product weight.
              </p>
            </div>

            <div className="bg-[#FFFDF9] rounded-2xl p-6 border border-[#DFD6C7] shadow-xs">
              <Award className="w-8 h-8 text-[#8C6040] mb-3" />
              <h3 className="font-bold text-[#2D2724] text-base mb-1">Micron Precision (11–18μ)</h3>
              <p className="text-xs text-[#675E55] leading-relaxed">
                Accurate micron gauge prevents foil pinholing, tearing during baking, and thermal breakdown in buffet warmers.
              </p>
            </div>

            <div className="bg-[#FFFDF9] rounded-2xl p-6 border border-[#DFD6C7] shadow-xs">
              <Building2 className="w-8 h-8 text-[#4E614D] mb-3" />
              <h3 className="font-bold text-[#2D2724] text-base mb-1">Make in India Commitment</h3>
              <p className="text-xs text-[#675E55] leading-relaxed">
                100% manufactured and packaged in Madhya Pradesh, supporting regional industrial growth and local manufacturing excellence.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Commercial Distributorship Invitation */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-[#2C2623] to-[#3A312C] text-[#FBF8F3] rounded-3xl p-8 sm:p-12 shadow-xl border border-[#4E433D] flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-bold text-[#CFA788] uppercase tracking-widest">
              Join Our Distribution Network
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold">
              Become an Authorized Wrap Expert Wholesaler
            </h2>
            <p className="text-xs sm:text-sm text-[#D2C8BD] leading-relaxed">
              We offer regional distributorships, volume-based factory pricing, promotional marketing support, and guaranteed supply continuity for established packaging stockists.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Link
              to="/contact"
              className="px-6 py-3.5 bg-[#A47551] hover:bg-[#8C6040] text-[#FFFDF9] font-bold text-xs uppercase tracking-wider rounded-xl transition-all text-center"
            >
              Apply For Distributorship
            </Link>
            <a
              href={`tel:${cleanPhone}`}
              className="px-5 py-3.5 bg-white/10 hover:bg-white/20 text-[#FBF8F3] font-semibold text-xs rounded-xl flex items-center justify-center gap-2 transition-colors border border-white/20"
            >
              <Phone className="w-4 h-4 text-[#CFA788]" />
              <span>Call: {phone}</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
