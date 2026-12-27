import React from 'react';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton({ 
  productName = '', 
  variantName = '', 
  customMessage = '', 
  phoneNumber = '919977330952',
  className = '',
  size = 'md',
  showIcon = true,
  buttonText = 'Enquire on WhatsApp'
}) {
  const cleanPhone = phoneNumber.replace(/[^0-9]/g, '');

  let messageText = customMessage;
  if (!messageText) {
    if (productName && variantName) {
      messageText = `Hello Wrap Expert team, I am interested in a wholesale/bulk B2B enquiry for *${productName}* (${variantName}). Please share commercial pricing and bulk supply terms.`;
    } else if (productName) {
      messageText = `Hello Wrap Expert team, I am interested in a bulk quotation for *${productName}*. Please share specifications and wholesale rates.`;
    } else {
      messageText = `Hello Wrap Expert team, I would like to inquire about your food packaging products for our business. Please connect with me.`;
    }
  }

  const encodedUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(messageText)}`;

  const sizeClasses = {
    sm: 'px-3 py-1.5 text-xs gap-1.5',
    md: 'px-4 py-2 text-sm gap-2',
    lg: 'px-6 py-3 text-base gap-2.5 font-semibold'
  };

  return (
    <a
      href={encodedUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center font-medium rounded-xl transition-all duration-200 bg-[#4E614D] hover:bg-[#3D4D3C] text-[#FFFDF9] shadow-sm hover:shadow active:scale-95 ${sizeClasses[size] || sizeClasses.md} ${className}`}
      title="Chat directly on WhatsApp"
    >
      {showIcon && <MessageCircle className={size === 'sm' ? 'w-3.5 h-3.5' : size === 'lg' ? 'w-5 h-5' : 'w-4 h-4'} />}
      <span>{buttonText}</span>
    </a>
  );
}
