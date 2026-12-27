import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck, Scissors, ArrowRight, MessageCircle } from 'lucide-react';

export default function ProductCard({ product, onOpenQuoteModal, whatsappNumber = '919977330952' }) {
  const navigate = useNavigate();
  const primaryImage = product.primaryImageUrl || (product.images && product.images[0]?.imageUrl) || '/products/foil-1kg-gross/foil-1kg-gross-1.png';
  const primaryVariant = product.variants && product.variants.length > 0 ? product.variants[0] : null;

  const isFoil = product.categorySlug === 'aluminium-foil';

  const cleanPhone = whatsappNumber.replace(/[^0-9]/g, '');
  const waMessage = `Hello Wrap Expert, I am interested in a wholesale B2B quote for *${product.name}* (${primaryVariant ? primaryVariant.variantName : 'Standard Pack'}). Please provide bulk pricing and delivery details.`;
  const waUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(waMessage)}`;

  return (
    <div 
      onClick={() => navigate(`/products/${product.slug}`)}
      className="group bg-[#FFFDF9] rounded-2xl border border-[#DFD6C7] shadow-xs hover:shadow-xl hover:shadow-[#3D352E]/8 transition-all duration-300 flex flex-col overflow-hidden hover:-translate-y-1 cursor-pointer"
    >
      
      {/* Product Image Frame with Soft Ambient Backdrop (Eliminates Empty Sidebars) */}
      <div className="relative aspect-4/3 bg-[#F3EDE2] overflow-hidden border-b border-[#E8E0D4] flex items-center justify-center p-2.5">
        <img
          src={primaryImage}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-35 pointer-events-none select-none"
        />
        <img
          src={primaryImage}
          alt={product.name}
          className="relative z-10 max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-500 rounded-xl shadow-xs"
          loading="lazy"
        />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 z-20 flex flex-wrap gap-1.5">
          {product.foodGrade && (
            <span className="inline-flex items-center gap-1 bg-[#FFFDF9]/95 backdrop-blur-xs text-[#4E614D] text-[11px] font-bold px-2.5 py-0.5 rounded-full shadow-xs border border-[#D7DFD5]">
              <ShieldCheck className="w-3 h-3 text-[#4E614D]" /> Food Grade
            </span>
          )}
          {product.hasMetalCutter && (
            <span className="inline-flex items-center gap-1 bg-[#FFFDF9]/95 backdrop-blur-xs text-[#8C6040] text-[11px] font-bold px-2.5 py-0.5 rounded-full shadow-xs border border-[#E4D6C5]">
              <Scissors className="w-3 h-3 text-[#8C6040]" /> Metal Cutter
            </span>
          )}
        </div>

        {/* Category Pill Tag */}
        <div className="absolute bottom-3 right-3 z-20">
          <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md shadow-xs ${
            isFoil 
              ? 'bg-[#3D352E] text-[#FFFDF9]' 
              : 'bg-[#3D473C] text-[#FFFDF9]'
          }`}>
            {product.categoryName || (isFoil ? 'Aluminium Foil' : 'Butter Paper')}
          </span>
        </div>
      </div>

      {/* Body Details */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-base font-bold text-[#2D2724] group-hover:text-[#8C6040] transition-colors line-clamp-1">
            <Link to={`/products/${product.slug}`}>
              {product.name}
            </Link>
          </h3>
          <p className="text-xs text-[#675E55] mt-1 line-clamp-2">
            {product.shortTagline || product.description}
          </p>

          {/* Genuine Spec Tags */}
          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {primaryVariant?.rollWidth && (
              <span className="text-[11px] bg-[#F3EDE2] text-[#5C534B] border border-[#E2D9CB] px-2 py-0.5 rounded font-medium">
                Width: {primaryVariant.rollWidth}
              </span>
            )}
            {primaryVariant?.thicknessMicrons && (
              <span className="text-[11px] bg-[#F3EDE2] text-[#5C534B] border border-[#E2D9CB] px-2 py-0.5 rounded font-medium">
                {primaryVariant.thicknessMicrons}
              </span>
            )}
            {primaryVariant?.grossWeight && (
              <span className="text-[11px] bg-[#F3ECE3] text-[#8C6040] border border-[#E4D6C5] px-2 py-0.5 rounded font-semibold">
                {primaryVariant.grossWeight}
              </span>
            )}
            {primaryVariant?.netWeight && (
              <span className="text-[11px] bg-[#EDF1EC] text-[#4E614D] border border-[#D7DFD5] px-2 py-0.5 rounded font-semibold">
                {primaryVariant.netWeight}
              </span>
            )}
            {primaryVariant?.rollLength && !primaryVariant?.grossWeight && (
              <span className="text-[11px] bg-[#F3ECE3] text-[#8C6040] border border-[#E4D6C5] px-2 py-0.5 rounded font-semibold">
                {primaryVariant.rollLength}
              </span>
            )}
            {primaryVariant?.boxPetiRolls && (
              <span className="text-[11px] bg-[#F3EDE2] text-[#2D2724] border border-[#D8CBB8] px-2 py-0.5 rounded font-semibold">
                1 Box / Peti: {primaryVariant.boxPetiRolls}
              </span>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-5 pt-4 border-t border-[#EFE8DC] flex items-center gap-2">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-[#4E614D] hover:bg-[#3D4D3C] text-[#FFFDF9] text-xs font-semibold shadow-xs transition-colors cursor-pointer"
            title="Instant WhatsApp Enquiry"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>WhatsApp</span>
          </a>

          <span
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/products/${product.slug}`);
            }}
            className="inline-flex items-center justify-center gap-1 py-2 px-3.5 rounded-xl bg-[#F3EDE2] hover:bg-[#EAE1D3] border border-[#DFD6C7] text-[#2D2724] text-xs font-semibold transition-colors cursor-pointer"
          >
            <span>Details</span>
            <ArrowRight className="w-3 h-3" />
          </span>
        </div>

      </div>

    </div>
  );
}
