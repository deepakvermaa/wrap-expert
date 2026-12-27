import React, { useState } from 'react';
import { X, Send, CheckCircle2, AlertCircle, Building2, Phone, Mail, MapPin, Package } from 'lucide-react';
import api from '../services/api';

export default function QuoteModal({ isOpen, onClose, product = null, variant = null, settings = null }) {
  const [formData, setFormData] = useState({
    customerName: '',
    businessName: '',
    phone: '',
    email: '',
    cityState: '',
    estimatedQuantity: '',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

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
      await api.post('/enquiries', {
        ...formData,
        productName: product ? product.name : 'General Catalogue Enquiry',
        variantName: variant ? variant.variantName : ''
      });
      setSubmitted(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit inquiry. Please try again or WhatsApp us directly.');
    } finally {
      setSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setError('');
    setFormData({
      customerName: '',
      businessName: '',
      phone: '',
      email: '',
      cityState: '',
      estimatedQuantity: '',
      message: ''
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2C2623]/65 backdrop-blur-xs">
      <div className="relative w-full max-w-xl bg-[#FFFDF9] rounded-2xl shadow-2xl border border-[#E3DBD0] overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header - Deep Espresso & Kraft Clay */}
        <div className="bg-[#2C2623] text-[#FBF8F3] p-6 relative border-b border-[#403732]">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#8C6040] via-[#CFA788] to-[#8C6040]" />
          <button
            onClick={resetAndClose}
            className="absolute top-5 right-5 text-[#BEB3A7] hover:text-[#FFFDF9] p-1 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2 text-[#CFA788] text-xs font-semibold tracking-wider uppercase mb-1">
            <Package className="w-4 h-4" /> B2B Factory Direct Quotation
          </div>
          <h2 className="font-editorial text-2xl font-bold">Request Bulk Pricing</h2>
          {product && (
            <p className="text-xs text-[#D2C8BD] mt-1 line-clamp-1">
              Inquiring for: <span className="font-semibold text-[#FFFDF9]">{product.name}</span> {variant ? `(${variant.variantName})` : ''}
            </p>
          )}
        </div>

        {/* Content */}
        <div className="p-6">
          {submitted ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-14 h-14 bg-[#EDF1EC] text-[#4E614D] border border-[#D7DFD5] rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-[#2D2724]">Enquiry Received Successfully!</h3>
              <p className="text-sm text-[#675E55] max-w-md mx-auto">
                Thank you for your bulk inquiry. Our wholesale sales desk from <strong>VS Expert Manufacturers</strong> will review your requirements and share commercial quotation via phone / WhatsApp shortly.
              </p>
              <div className="pt-3">
                <button
                  onClick={resetAndClose}
                  className="px-6 py-2.5 bg-[#3D352E] text-[#FFFDF9] rounded-xl text-sm font-semibold hover:bg-[#2B2522] transition-colors"
                >
                  Close Window
                </button>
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
                  <label className="block text-xs font-semibold text-[#5C534B] mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="customerName"
                    required
                    value={formData.customerName}
                    onChange={handleChange}
                    placeholder="e.g. Rajesh Sharma"
                    className="w-full px-3 py-2 bg-[#FBF8F3] border border-[#DFD6C7] rounded-xl text-sm text-[#2D2724] focus:ring-2 focus:ring-[#A47551] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#5C534B] mb-1">
                    Business / Hotel / Company Name
                  </label>
                  <div className="relative">
                    <Building2 className="w-4 h-4 text-[#9A8F83] absolute left-3 top-2.5" />
                    <input
                      type="text"
                      name="businessName"
                      value={formData.businessName}
                      onChange={handleChange}
                      placeholder="e.g. Royal Caterers &amp; Banquet"
                      className="w-full pl-9 pr-3 py-2 bg-[#FBF8F3] border border-[#DFD6C7] rounded-xl text-sm text-[#2D2724] focus:ring-2 focus:ring-[#A47551] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#5C534B] mb-1">
                    Phone / Mobile Number *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-[#9A8F83] absolute left-3 top-2.5" />
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. 9876543210"
                      className="w-full pl-9 pr-3 py-2 bg-[#FBF8F3] border border-[#DFD6C7] rounded-xl text-sm text-[#2D2724] focus:ring-2 focus:ring-[#A47551] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#5C534B] mb-1">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#9A8F83] absolute left-3 top-2.5" />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. purchase@company.com"
                      className="w-full pl-9 pr-3 py-2 bg-[#FBF8F3] border border-[#DFD6C7] rounded-xl text-sm text-[#2D2724] focus:ring-2 focus:ring-[#A47551] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#5C534B] mb-1">
                    City / State
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-[#9A8F83] absolute left-3 top-2.5" />
                    <input
                      type="text"
                      name="cityState"
                      value={formData.cityState}
                      onChange={handleChange}
                      placeholder="e.g. Indore, MP / Delhi"
                      className="w-full pl-9 pr-3 py-2 bg-[#FBF8F3] border border-[#DFD6C7] rounded-xl text-sm text-[#2D2724] focus:ring-2 focus:ring-[#A47551] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#5C534B] mb-1">
                    Estimated Monthly Quantity
                  </label>
                  <input
                    type="text"
                    name="estimatedQuantity"
                    value={formData.estimatedQuantity}
                    onChange={handleChange}
                    placeholder="e.g. 50 Cartons / 200 Rolls"
                    className="w-full px-3 py-2 bg-[#FBF8F3] border border-[#DFD6C7] rounded-xl text-sm text-[#2D2724] focus:ring-2 focus:ring-[#A47551] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#5C534B] mb-1">
                  Specific Requirements / Questions
                </label>
                <textarea
                  name="message"
                  rows="3"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your specific roll length, micron preferences, or delivery schedule..."
                  className="w-full px-3 py-2 bg-[#FBF8F3] border border-[#DFD6C7] rounded-xl text-sm text-[#2D2724] focus:ring-2 focus:ring-[#A47551] focus:outline-none resize-none"
                ></textarea>
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="px-4 py-2 border border-[#DFD6C7] rounded-xl text-sm text-[#675E55] hover:bg-[#F3EDE2] transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#3D352E] hover:bg-[#2B2522] text-[#FFFDF9] rounded-xl text-sm font-semibold shadow-sm transition-all disabled:opacity-50"
                >
                  {submitting ? 'Submitting...' : (
                    <>
                      <Send className="w-4 h-4" /> Submit B2B Enquiry
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
