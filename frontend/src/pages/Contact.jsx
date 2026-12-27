import React, { useState } from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  MessageCircle, 
  Clock, 
  Send, 
  CheckCircle2, 
  AlertCircle, 
  Truck,
  Instagram 
} from 'lucide-react';
import api from '../services/api';

export default function Contact({ settings }) {
  const phone = settings?.phoneNumber || '+91 99773 30952';
  const whatsapp = settings?.whatsappNumber || '919977330952';
  const email = settings?.email || 'vsexpertmanufacturers@gmail.com';
  const address = settings?.registeredAddress || 'Gwalior-474006, Madhya Pradesh, India';
  const workingHours = settings?.workingHours || 'Monday - Saturday: 9:00 AM - 7:00 PM (IST)';
  const cleanPhone = phone.replace(/[^0-9+]/g, '');

  const [formData, setFormData] = useState({
    customerName: '',
    businessName: '',
    phone: '',
    email: '',
    cityState: '',
    productName: 'General Wholesale Inquiry',
    variantName: '',
    estimatedQuantity: '',
    message: ''
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.customerName || !formData.phone) {
      setError('Please provide your name and phone number.');
      return;
    }

    setSubmitting(true);
    try {
      await api.post('/enquiries', formData);
      setSubmitted(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit enquiry. Please try again or WhatsApp us directly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-16 pb-16">
      
      {/* Page Header - Warm Linen Palette */}
      <section className="bg-gradient-to-b from-[#F3EDE2] via-[#FBF8F3] to-[#F5EFE5] border-b border-[#E3DBD0] py-14 text-[#2D2724]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <span className="text-xs font-bold text-[#8C6040] uppercase tracking-widest bg-[#FFFDF9] px-3.5 py-1.5 rounded-full border border-[#E4D6C5]">
            Commercial Wholesale Desk
          </span>
          <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-[#2B2522]">
            Contact VS Expert Manufacturers
          </h1>
          <p className="text-[#675E55] text-sm sm:text-base leading-relaxed">
            Connect directly with our factory sales and distribution desk in Gwalior. Request pricing quotations, sample batches, or authorized territory distributorship.
          </p>
        </div>
      </section>

      {/* Primary Instant Channels: Highlighted WhatsApp & Direct Call */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Priority 1: WhatsApp Wholesale Desk */}
          <a
            href={`https://wa.me/${whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent('Hello Wrap Expert team, I would like to request wholesale pricing and product details.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-[#3D473C] hover:bg-[#323C31] text-[#FFFDF9] rounded-3xl p-7 sm:p-8 border border-[#566455] shadow-lg transition-all hover:-translate-y-0.5 flex flex-col justify-between gap-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest bg-white/15 text-[#E5F0E3] px-3 py-1 rounded-full">
                  Fastest Response • Direct Chat
                </span>
                <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-white">
                  WhatsApp Wholesale Desk
                </h2>
                <p className="text-xs sm:text-sm text-[#D7E2D5] leading-relaxed max-w-md">
                  Message us directly on WhatsApp for instant factory rate lists, carton quantities, product photos, and dispatch timelines.
                </p>
              </div>
              <div className="w-14 h-14 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <MessageCircle className="w-7 h-7 text-white" />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-white/15">
              <span className="text-base sm:text-lg font-extrabold tracking-wide">
                +{whatsapp.replace(/[^0-9]/g, '')}
              </span>
              <span className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#FFFDF9] text-[#2D382C] font-bold text-xs uppercase tracking-wider shadow-xs whitespace-nowrap">
                Chat on WhatsApp →
              </span>
            </div>
          </a>

          {/* Priority 2: Direct Phone Call */}
          <a
            href={`tel:${cleanPhone}`}
            className="group bg-[#2C2623] hover:bg-[#221D1B] text-[#FBF8F3] rounded-3xl p-7 sm:p-8 border border-[#4E433D] shadow-lg transition-all hover:-translate-y-0.5 flex flex-col justify-between gap-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest bg-[#A47551]/25 text-[#CFA788] px-3 py-1 rounded-full border border-[#A47551]/40">
                  Direct Sales Desk • Call Now
                </span>
                <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#FFFDF9]">
                  Call Factory Office
                </h2>
                <p className="text-xs sm:text-sm text-[#D2C8BD] leading-relaxed max-w-md">
                  Speak directly with our Gwalior sales desk regarding bulk orders, sample batches, or territory distributorship ({workingHours}).
                </p>
              </div>
              <div className="w-14 h-14 rounded-2xl bg-[#A47551]/20 border border-[#A47551]/40 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <Phone className="w-7 h-7 text-[#CFA788]" />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-white/15">
              <span className="text-base sm:text-lg font-extrabold tracking-wide text-[#FFFDF9]">
                {phone}
              </span>
              <span className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#A47551] text-[#FFFDF9] font-bold text-xs uppercase tracking-wider shadow-xs whitespace-nowrap">
                Call Factory Direct →
              </span>
            </div>
          </a>

        </div>
      </section>

      {/* Secondary Details & Optional Online Form */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          {/* Left Column: Official Contact Card */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-[#FFFDF9] rounded-3xl p-6 sm:p-8 border border-[#DFD6C7] shadow-xs space-y-6">
              <div>
                <span className="text-xs font-bold text-[#8C6040] uppercase tracking-wider">
                  Corporate &amp; Factory Office
                </span>
                <h2 className="font-editorial text-2xl font-bold text-[#2B2522] mt-1">
                  VS Expert Manufacturers
                </h2>
                <p className="text-xs text-[#7D7369] font-medium">Brand: Wrap Expert®</p>
              </div>

              <div className="space-y-4 text-xs text-[#5C534B] border-t border-[#EFE8DC] pt-6">
                
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#F3ECE3] text-[#8C6040] border border-[#E4D6C5] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-[#2D2724] text-sm block">Registered Office:</strong>
                    <span className="text-[#675E55]">{address}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#F3ECE3] text-[#8C6040] border border-[#E4D6C5] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-[#2D2724] text-sm block">Official Email:</strong>
                    <a href={`mailto:${email}`} className="text-[#8C6040] hover:underline font-medium">
                      {email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#EDF1EC] text-[#4E614D] border border-[#D7DFD5] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-[#2D2724] text-sm block">Direct Phone Line:</strong>
                    <a href={`tel:${cleanPhone}`} className="text-[#2D2724] font-bold hover:text-[#8C6040] text-sm">
                      {phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#F3EDE2] text-[#675E55] border border-[#DFD6C7] flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-[#2D2724] text-sm block">Factory Operating Hours:</strong>
                    <span>{workingHours}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#F3ECE3] text-[#8C6040] border border-[#E4D6C5] flex items-center justify-center shrink-0">
                    <Instagram className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-[#2D2724] text-sm block">Official Instagram:</strong>
                    <a
                      href="https://www.instagram.com/vs_expert_manufacturer/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#8C6040] hover:underline font-semibold"
                    >
                      @vs_expert_manufacturer
                    </a>
                  </div>
                </div>

              </div>

              {/* Direct WhatsApp & Instagram Callouts */}
              <div className="pt-2 space-y-2.5">
                <a
                  href={`https://wa.me/${whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent('Hello Wrap Expert team, I would like to get a wholesale quotation.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3.5 bg-[#4E614D] hover:bg-[#3D4D3C] text-[#FFFDF9] rounded-xl font-bold text-xs uppercase tracking-wider shadow-sm transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Instant WhatsApp Chat</span>
                </a>
                <a
                  href="https://www.instagram.com/vs_expert_manufacturer/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3 bg-[#F3ECE3] hover:bg-[#EAE1D3] text-[#3D352E] rounded-xl font-bold text-xs uppercase tracking-wider border border-[#DFD6C7] transition-all"
                >
                  <Instagram className="w-4 h-4 text-[#8C6040]" />
                  <span>Follow @vs_expert_manufacturer</span>
                </a>
              </div>

            </div>

            {/* Quick Distributorship Callout */}
            <div className="bg-[#2C2623] rounded-2xl p-6 text-[#FBF8F3] text-xs space-y-3 border border-[#4E433D]">
              <div className="flex items-center gap-2 text-[#CFA788] font-bold">
                <Truck className="w-4 h-4" />
                <span>Pan-India Wholesale Logistics</span>
              </div>
              <p className="text-[#D2C8BD] leading-relaxed">
                We supply bulk master carton shipments for regional stockists and distributor networks across Madhya Pradesh, Delhi-NCR, Uttar Pradesh, Rajasthan, Gujarat, and Maharashtra.
              </p>
            </div>

          </div>

          {/* Right Column: B2B Quotation Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#FFFDF9] rounded-3xl p-6 sm:p-10 border border-[#DFD6C7] shadow-xs">
              
              <div className="mb-6">
                <span className="text-xs font-bold text-[#8C6040] uppercase tracking-wider">
                  Optional Online Form
                </span>
                <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#2B2522] mt-1">
                  Prefer Sending Details Online?
                </h2>
                <p className="text-xs text-[#675E55] mt-1">
                  For fastest pricing we recommend WhatsApp or Call above, or leave your requirements here and our sales desk will call you back.
                </p>
              </div>

              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-16 h-16 bg-[#EDF1EC] text-[#4E614D] border border-[#D7DFD5] rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <h3 className="text-xl font-bold text-[#2D2724]">Enquiry Submitted Successfully!</h3>
                  <p className="text-sm text-[#675E55] max-w-md mx-auto">
                    Thank you for reaching out to <strong>VS Expert Manufacturers</strong>. One of our sales representatives will contact you shortly via phone / WhatsApp.
                  </p>
                  <div className="pt-4 flex justify-center gap-3">
                    <button
                      onClick={() => setSubmitted(false)}
                      className="px-5 py-2.5 bg-[#3D352E] text-[#FFFDF9] rounded-xl text-xs font-semibold hover:bg-[#2B2522] transition-colors"
                    >
                      Submit Another Enquiry
                    </button>
                    <a
                      href={`https://wa.me/${whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Hello Wrap Expert, I just submitted an enquiry for ${formData.businessName || formData.customerName}. Connecting for fast response.`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2.5 bg-[#4E614D] text-[#FFFDF9] rounded-xl text-xs font-semibold hover:bg-[#3D4D3C] transition-colors flex items-center gap-1.5"
                    >
                      <MessageCircle className="w-4 h-4" /> Message on WhatsApp
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  
                  {error && (
                    <div className="p-3 bg-[#F9ECEA] border border-[#E5C5BF] text-[#8E3E33] text-xs rounded-xl flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#5C534B] mb-1">
                        Contact Person Name *
                      </label>
                      <input
                        type="text"
                        name="customerName"
                        required
                        value={formData.customerName}
                        onChange={handleChange}
                        placeholder="e.g. Anand Agrawal"
                        className="w-full px-3.5 py-2.5 bg-[#FBF8F3] border border-[#DFD6C7] rounded-xl text-sm text-[#2D2724] focus:ring-2 focus:ring-[#A47551] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#5C534B] mb-1">
                        Business / Hotel / Wholesaler Name
                      </label>
                      <input
                        type="text"
                        name="businessName"
                        value={formData.businessName}
                        onChange={handleChange}
                        placeholder="e.g. Royal Packaging Mart"
                        className="w-full px-3.5 py-2.5 bg-[#FBF8F3] border border-[#DFD6C7] rounded-xl text-sm text-[#2D2724] focus:ring-2 focus:ring-[#A47551] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#5C534B] mb-1">
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="e.g. 9977330952"
                        className="w-full px-3.5 py-2.5 bg-[#FBF8F3] border border-[#DFD6C7] rounded-xl text-sm text-[#2D2724] focus:ring-2 focus:ring-[#A47551] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#5C534B] mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="e.g. orders@packagingco.in"
                        className="w-full px-3.5 py-2.5 bg-[#FBF8F3] border border-[#DFD6C7] rounded-xl text-sm text-[#2D2724] focus:ring-2 focus:ring-[#A47551] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#5C534B] mb-1">
                        Delivery City &amp; State
                      </label>
                      <input
                        type="text"
                        name="cityState"
                        value={formData.cityState}
                        onChange={handleChange}
                        placeholder="e.g. Gwalior / Bhopal / Jaipur"
                        className="w-full px-3.5 py-2.5 bg-[#FBF8F3] border border-[#DFD6C7] rounded-xl text-sm text-[#2D2724] focus:ring-2 focus:ring-[#A47551] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#5C534B] mb-1">
                        Product of Interest
                      </label>
                      <select
                        name="productName"
                        value={formData.productName}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2.5 border border-[#DFD6C7] rounded-xl text-sm text-[#2D2724] focus:ring-2 focus:ring-[#A47551] focus:outline-none bg-[#FBF8F3]"
                      >
                        <option value="General Wholesale Inquiry">All Products / General Inquiry</option>
                        <option value="72 Metres Guaranteed Aluminium Foil">72 Metres Guaranteed Foil Roll (300 mm)</option>
                        <option value="72 Metre Star Aluminium Foil">72 Metre* Star Aluminium Foil (11μ)</option>
                        <option value="72 Number Premium Aluminium Foil">72 Number Premium Foil (40M)</option>
                        <option value="18 Metres Guaranteed Aluminium Foil">18 Metres Guaranteed Foil (11μ)</option>
                        <option value="9 Metres Guaranteed Aluminium Foil">9 Metres Guaranteed Foil (11μ)</option>
                        <option value="4 Metres Guaranteed Aluminium Foil">4 Metres Guaranteed Foil (11μ)</option>
                        <option value="1 Kg Gross Heavy Duty Aluminium Foil">1 Kg Gross Heavy Duty Foil (18μ)</option>
                        <option value="1 Kg Net Weight Heavy Duty Aluminium Foil">1 Kg Net Heavy Duty Foil (18μ)</option>
                        <option value="1 Kg Net Weight Food Grade Butter Paper">1 Kg Net Weight Butter Paper (OGR)</option>
                        <option value="500 Gram Net Weight Butter Paper">500 Gram Butter Paper (MRP ₹375)</option>
                        <option value="25 Meter Guaranteed Butter Paper">25 Meter Guaranteed Butter Paper</option>
                        <option value="9 Metres Guaranteed Butter Paper">9 Metres Butter Paper with Cutter</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#5C534B] mb-1">
                      Estimated Initial Quantity / Monthly Requirement
                    </label>
                    <input
                      type="text"
                      name="estimatedQuantity"
                      value={formData.estimatedQuantity}
                      onChange={handleChange}
                      placeholder="e.g. 25 Master Cartons / 500 Rolls monthly"
                      className="w-full px-3.5 py-2.5 bg-[#FBF8F3] border border-[#DFD6C7] rounded-xl text-sm text-[#2D2724] focus:ring-2 focus:ring-[#A47551] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#5C534B] mb-1">
                      Requirement Details / Questions
                    </label>
                    <textarea
                      name="message"
                      rows="3"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Share details about your business, required delivery timeline, or questions on carton packaging..."
                      className="w-full px-3.5 py-2.5 bg-[#FBF8F3] border border-[#DFD6C7] rounded-xl text-sm text-[#2D2724] focus:ring-2 focus:ring-[#A47551] focus:outline-none resize-none"
                    ></textarea>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-3.5 bg-[#3D352E] hover:bg-[#2B2522] text-[#FFFDF9] font-bold text-sm rounded-xl shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      {submitting ? 'Submitting Enquiry...' : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Submit Commercial Quotation Request</span>
                        </>
                      )}
                    </button>
                  </div>

                </form>
              )}

            </div>
          </div>

        </div>
      </section>

      {/* B2B Wholesaler FAQs */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <span className="text-xs font-bold text-[#8C6040] uppercase tracking-wider">
            Commercial Buyer Guide
          </span>
          <h2 className="font-editorial text-3xl font-bold text-[#2B2522] mt-1">
            Frequently Asked Wholesale Questions
          </h2>
        </div>

        <div className="space-y-4">
          <div className="bg-[#FFFDF9] rounded-2xl p-6 border border-[#DFD6C7]">
            <h3 className="font-bold text-[#2D2724] text-sm mb-1">What is the Minimum Order Quantity (MOQ) for factory dispatch?</h3>
            <p className="text-xs text-[#675E55] leading-relaxed">
              Standard factory dispatches are executed in master cartons (e.g. 25, 36, 48, 49, 72, or 100 units per carton depending on product format). For sample trials, mixed product cartons can be arranged. Contact our sales desk for custom logistics.
            </p>
          </div>

          <div className="bg-[#FFFDF9] rounded-2xl p-6 border border-[#DFD6C7]">
            <h3 className="font-bold text-[#2D2724] text-sm mb-1">How do you guarantee full metric length without shortage?</h3>
            <p className="text-xs text-[#675E55] leading-relaxed">
              We make the finished rolls at our Gwalior factory and check each roll for its stated length before packing.
            </p>
          </div>

          <div className="bg-[#FFFDF9] rounded-2xl p-6 border border-[#DFD6C7]">
            <h3 className="font-bold text-[#2D2724] text-sm mb-1">Can we apply for exclusive city or regional distributorship?</h3>
            <p className="text-xs text-[#675E55] leading-relaxed">
              Yes. We partner with established food packaging wholesalers and HORECA suppliers. Exclusive distribution arrangements are granted subject to minimum monthly off-take volumes and territory availability.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}
