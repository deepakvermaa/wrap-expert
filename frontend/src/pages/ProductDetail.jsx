import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  Scissors, 
  CheckCircle2, 
  Phone, 
  MessageCircle, 
  ArrowLeft, 
  Package, 
  Flame, 
  Leaf, 
  Award,
  AlertTriangle,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import api, { readCache, writeCache, fetchWithRetry } from '../services/api';
import { CATALOG_PRODUCTS } from '../data/catalogSnapshot';
import QuoteModal from '../components/QuoteModal';
import ProductCard from '../components/ProductCard';

const getInstantProduct = (slug) => {
  const cachedDetail = readCache(`product_${slug}`);
  if (cachedDetail) return cachedDetail;
  const cachedAll = readCache('products_all');
  if (cachedAll && cachedAll.length > 0) {
    const found = cachedAll.find((p) => p.slug === slug);
    if (found) return found;
  }
  return CATALOG_PRODUCTS.find((p) => p.slug === slug) || null;
};

const getInstantRelated = (prod) => {
  if (!prod?.categorySlug) return [];
  const list = readCache('products_all') || CATALOG_PRODUCTS;
  return list.filter((p) => p.categorySlug === prod.categorySlug && p.id !== prod.id).slice(0, 3);
};

export default function ProductDetail({ settings }) {
  const { slug } = useParams();
  const initialProd = getInstantProduct(slug);
  const [product, setProduct] = useState(initialProd);
  const [relatedProducts, setRelatedProducts] = useState(() => getInstantRelated(initialProd));
  const [selectedImage, setSelectedImage] = useState(() =>
    initialProd?.images?.[0]?.imageUrl || initialProd?.primaryImageUrl || null
  );
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState(() => initialProd?.variants?.[0] || null);
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [loading, setLoading] = useState(!initialProd);
  const [interactionTick, setInteractionTick] = useState(0);
  const touchStartX = useRef(null);

  const phone = settings?.phoneNumber || '+91 99773 30952';
  const whatsapp = settings?.whatsappNumber || '919977330952';
  const cleanPhone = phone.replace(/[^0-9+]/g, '');

  const images = product?.images || [];

  const goToImage = useCallback((idx) => {
    if (!images.length) return;
    const normalized = (idx + images.length) % images.length;
    setSelectedImageIndex(normalized);
    setSelectedImage(images[normalized].imageUrl);
    setInteractionTick((t) => t + 1); // Reset 5-second auto-slide timer on manual action
  }, [images]);

  const handleNextImage = useCallback(() => goToImage(selectedImageIndex + 1), [goToImage, selectedImageIndex]);
  const handlePrevImage = useCallback(() => goToImage(selectedImageIndex - 1), [goToImage, selectedImageIndex]);

  // Auto-slide every 5 seconds if nobody interacts
  useEffect(() => {
    if (images.length <= 1) return;
    const timer = setInterval(() => {
      setSelectedImageIndex((prev) => {
        const nextIdx = (prev + 1) % images.length;
        setSelectedImage(images[nextIdx].imageUrl);
        return nextIdx;
      });
    }, 5000);
    return () => clearInterval(timer);
  }, [images, interactionTick]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || images.length <= 1) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 45) {
      if (delta < 0) handleNextImage();
      else handlePrevImage();
    }
    touchStartX.current = null;
  };

  useEffect(() => {
    let active = true;
    const instant = getInstantProduct(slug);
    if (instant) {
      setProduct(instant);
      setSelectedImage(instant.images?.[0]?.imageUrl || instant.primaryImageUrl || null);
      setSelectedImageIndex(0);
      setSelectedVariant(instant.variants?.[0] || null);
      setRelatedProducts(getInstantRelated(instant));
      setLoading(false);
    } else {
      setLoading(true);
    }

    fetchWithRetry(`/products/${slug}`, 2, 2500)
      .then((prod) => {
        if (!active) return;
        setProduct(prod);
        writeCache(`product_${slug}`, prod);
        if (prod.images && prod.images.length > 0) {
          setSelectedImage(prod.images[0].imageUrl);
          setSelectedImageIndex(0);
        } else if (prod.primaryImageUrl) {
          setSelectedImage(prod.primaryImageUrl);
          setSelectedImageIndex(0);
        }

        if (prod.variants && prod.variants.length > 0) {
          setSelectedVariant(prod.variants[0]);
        }

        if (prod.categorySlug) {
          fetchWithRetry(`/products?category=${prod.categorySlug}`, 1, 2000)
            .then((rel) => {
              if (!active) return;
              setRelatedProducts(rel.filter((p) => p.id !== prod.id).slice(0, 3));
            })
            .catch(() => {});
        }
      })
      .catch((err) => console.error('Error fetching product details:', err))
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 animate-pulse space-y-6">
        <div className="h-6 w-32 bg-[#EAE1D3] rounded"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="h-96 bg-[#EAE1D3] rounded-2xl"></div>
          <div className="space-y-4">
            <div className="h-8 bg-[#EAE1D3] rounded w-3/4"></div>
            <div className="h-4 bg-[#EAE1D3] rounded w-1/2"></div>
            <div className="h-24 bg-[#EAE1D3] rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold text-[#2D2724]">Product Not Found</h2>
        <p className="text-[#675E55] text-sm">The requested product could not be found or is currently unavailable.</p>
        <Link to="/products" className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#3D352E] text-[#FFFDF9] rounded-xl text-sm font-semibold">
          <ArrowLeft className="w-4 h-4" /> Return to Catalogue
        </Link>
      </div>
    );
  }

  const isFoil = product.categorySlug === 'aluminium-foil';

  const waCleanPhone = whatsapp.replace(/[^0-9]/g, '');
  const waText = `Hello Wrap Expert team, I am interested in a commercial wholesale quotation for *${product.name}* (Variant: ${selectedVariant ? selectedVariant.variantName : 'Standard'}). Please provide bulk pricing, minimum order quantities, and dispatch timelines.`;
  const waUrl = `https://wa.me/${waCleanPhone}?text=${encodeURIComponent(waText)}`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* Breadcrumb Navigation */}
      <nav className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#7D7369]">
        <Link to="/" className="hover:text-[#8C6040] whitespace-nowrap">Home</Link>
        <span>/</span>
        <Link to="/products" className="hover:text-[#8C6040] whitespace-nowrap">Products</Link>
        <span>/</span>
        <Link to={`/products?category=${product.categorySlug}`} className="hover:text-[#8C6040] whitespace-nowrap">
          {product.categoryName}
        </Link>
        <span>/</span>
        <span className="text-[#2D2724] font-semibold truncate max-w-[200px] sm:max-w-xs">{product.name}</span>
      </nav>

      {/* Main Product Showcase Section */}
      <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-8 lg:gap-10 items-start">
        
        {/* Left Column: Adaptive Tight Image Gallery (Zero White Sidebars & Zero Dead Gap) */}
        <div className="w-full lg:w-auto lg:max-w-[460px] space-y-4 flex flex-col items-center lg:items-start">
          
          {/* Top Feature Badges (Placed Cleanly Above Image Frame) */}
          <div className="flex flex-wrap items-center gap-2 w-full justify-center lg:justify-start">
            <span className="inline-flex items-center gap-1.5 bg-[#FFFDF9] text-[#8C6040] border border-[#E4D6C5] text-xs font-bold px-3 py-1 rounded-full shadow-xs">
              <Award className="w-3.5 h-3.5" /> Verified Manufacturer
            </span>
            {product.hasMetalCutter && (
              <span className="inline-flex items-center gap-1.5 bg-[#3D352E] text-[#FFFDF9] text-xs font-bold px-3 py-1 rounded-full shadow-xs">
                <Scissors className="w-3.5 h-3.5" /> Built-in Metal Cutter
              </span>
            )}
          </div>

          {/* Active Featured Image - Shrinks Tightly + Prev/Next Buttons + Swipe + 30s Auto-Slide */}
          <div className="w-fit max-w-full bg-[#F3EDE2] rounded-3xl p-2.5 sm:p-3 border border-[#DFD6C7] shadow-md">
            <div
              className="relative bg-[#FFFFFF] rounded-2xl overflow-hidden border border-[#EAE1D3] flex items-center justify-center select-none touch-pan-y"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <img
                src={selectedImage}
                alt={product.name}
                className="max-h-[420px] sm:max-h-[520px] w-auto h-auto max-w-full object-contain block"
              />

              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrevImage}
                    aria-label="Previous image"
                    className="absolute left-2.5 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#FFFDF9]/90 hover:bg-[#FFFDF9] text-[#2D2724] border border-[#DFD6C7] shadow-md flex items-center justify-center transition-all active:scale-95 cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>

                  <button
                    type="button"
                    onClick={handleNextImage}
                    aria-label="Next image"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#FFFDF9]/90 hover:bg-[#FFFDF9] text-[#2D2724] border border-[#DFD6C7] shadow-md flex items-center justify-center transition-all active:scale-95 cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>

                  <div className="absolute bottom-2.5 right-2.5 bg-[#2D2724]/80 backdrop-blur-xs text-[#FFFDF9] text-[11px] font-bold px-2.5 py-1 rounded-full shadow-xs">
                    {selectedImageIndex + 1} / {images.length}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Thumbnail Strip */}
          {product.images && product.images.length > 1 && (
            <div className="flex items-center gap-2.5 sm:gap-3 overflow-x-auto pb-2 w-full max-w-[460px] scrollbar-none">
              {product.images.map((img, idx) => (
                <button
                  key={img.id}
                  onClick={() => goToImage(idx)}
                  className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-[#FFFDF9] border-2 overflow-hidden shrink-0 transition-all p-1 ${
                    selectedImageIndex === idx
                      ? 'border-[#8C6040] shadow-md scale-105'
                      : 'border-[#E2D9CB] hover:border-[#B8AA96] opacity-75 hover:opacity-100'
                  }`}
                >
                  <img
                    src={img.imageUrl}
                    alt={img.altText || product.name}
                    className="w-full h-full object-contain"
                  />
                </button>
              ))}
            </div>
          )}

        </div>

        {/* Right Column: Product Specs & Ordering */}
        <div className="min-w-0 space-y-6">
          
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#8C6040] bg-[#F3ECE3] px-2.5 py-0.5 rounded border border-[#E4D6C5]">
                {product.categoryName}
              </span>
              {product.foodGrade && (
                <span className="text-xs font-bold text-[#4E614D] bg-[#EDF1EC] px-2.5 py-0.5 rounded border border-[#D7DFD5] flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> Food Safety Certified
                </span>
              )}
            </div>

            <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#2B2522] tracking-tight">
              {product.name}
            </h1>

            <p className="text-sm font-medium text-[#7D7267] mt-1">
              {product.shortTagline}
            </p>
          </div>

          {/* Description */}
          <p className="text-[#5C534B] text-sm leading-relaxed border-t border-[#E8E0D4] pt-4">
            {product.description}
          </p>

          {/* Variant Selector */}
          {product.variants && product.variants.length > 0 && (
            <div className="space-y-3 bg-[#F3EDE2] p-4 rounded-2xl border border-[#DFD6C7]">
              <label className="block text-xs font-bold text-[#5C534B] uppercase tracking-wider">
                Select Available Roll Size / Variant
              </label>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => setSelectedVariant(v)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all border ${
                      selectedVariant?.id === v.id
                        ? 'bg-[#3D352E] text-[#FFFDF9] border-[#3D352E] shadow-xs'
                        : 'bg-[#FFFDF9] text-[#4D443C] border-[#DFD6C7] hover:border-[#A47551]'
                    }`}
                  >
                    {v.variantName}
                  </button>
                ))}
              </div>

              {/* Active Variant Specs Glance */}
              {selectedVariant && (
                <div className="mt-3 pt-3 border-t border-[#DFD6C7] grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                  {selectedVariant.rollLength && (
                    <div className="bg-[#FFFDF9] p-2.5 rounded-xl border border-[#E4DDD1]">
                      <span className="text-[#8A7F74] text-[10px] block">Length</span>
                      <strong className="text-[#2D2724]">{selectedVariant.rollLength}</strong>
                    </div>
                  )}
                  {selectedVariant.rollWidth && (
                    <div className="bg-[#FFFDF9] p-2.5 rounded-xl border border-[#E4DDD1]">
                      <span className="text-[#8A7F74] text-[10px] block">Width</span>
                      <strong className="text-[#2D2724]">{selectedVariant.rollWidth}</strong>
                    </div>
                  )}
                  {selectedVariant.thicknessMicrons && (
                    <div className="bg-[#FFFDF9] p-2.5 rounded-xl border border-[#E4DDD1]">
                      <span className="text-[#8A7F74] text-[10px] block">Thickness</span>
                      <strong className="text-[#2D2724]">{selectedVariant.thicknessMicrons}</strong>
                    </div>
                  )}
                  {selectedVariant.netWeight && (
                    <div className="bg-[#FFFDF9] p-2.5 rounded-xl border border-[#D7DFD5]">
                      <span className="text-[#8A7F74] text-[10px] block">Net Weight</span>
                      <strong className="text-[#4E614D]">{selectedVariant.netWeight}</strong>
                    </div>
                  )}
                  {selectedVariant.grossWeight && (
                    <div className="bg-[#FFFDF9] p-2.5 rounded-xl border border-[#E4D6C5]">
                      <span className="text-[#8A7F74] text-[10px] block">Gross Weight</span>
                      <strong className="text-[#8C6040]">{selectedVariant.grossWeight}</strong>
                    </div>
                  )}
                  {selectedVariant.boxPetiRolls && (
                    <div className="bg-[#FFFDF9] p-2.5 rounded-xl border border-[#E4D6C5]">
                      <span className="text-[#8A7F74] text-[10px] block">1 Box / Peti Contains</span>
                      <strong className="text-[#8C6040]">{selectedVariant.boxPetiRolls}</strong>
                    </div>
                  )}
                  {selectedVariant.sku && (
                    <div className="bg-[#FFFDF9] p-2.5 rounded-xl border border-[#E4DDD1]">
                      <span className="text-[#8A7F74] text-[10px] block">SKU Code</span>
                      <strong className="text-[#2D2724] font-mono">{selectedVariant.sku}</strong>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Direct Commercial CTAs */}
          <div className="space-y-3 pt-2">
            
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#4E614D] hover:bg-[#3D4D3C] text-[#FFFDF9] rounded-xl font-bold text-sm shadow-md transition-all active:scale-95"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Enquire on WhatsApp</span>
              </a>

              <button
                onClick={() => setIsQuoteModalOpen(true)}
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#3D352E] hover:bg-[#2B2522] text-[#FFFDF9] rounded-xl font-bold text-sm shadow-md transition-all active:scale-95"
              >
                <Package className="w-5 h-5" />
                <span>Request B2B Quote</span>
              </button>
            </div>

            <div className="flex items-center justify-between text-xs text-[#7D7369] px-1 pt-1">
              <span>Direct factory wholesale pricing</span>
              <a href={`tel:${cleanPhone}`} className="inline-flex items-center gap-1 font-semibold text-[#8C6040] hover:underline">
                <Phone className="w-3.5 h-3.5" /> Call Factory: {phone}
              </a>
            </div>

          </div>

          {/* Manufacturer Quality Assurances */}
          <div className="bg-[#FFFDF9] rounded-2xl p-4 border border-[#DFD6C7] text-xs space-y-2">
            <div className="flex items-center gap-2 text-[#2D2724]">
              <CheckCircle2 className="w-4 h-4 text-[#4E614D] shrink-0" />
              <span><strong>Guaranteed Metric Length:</strong> Full length with zero shortage policy.</span>
            </div>
            <div className="flex items-center gap-2 text-[#2D2724]">
              <CheckCircle2 className="w-4 h-4 text-[#4E614D] shrink-0" />
              <span><strong>Direct Manufacturer:</strong> VS Expert Manufacturers, Gwalior (M.P.).</span>
            </div>
            <div className="flex items-center gap-2 text-[#2D2724]">
              <CheckCircle2 className="w-4 h-4 text-[#4E614D] shrink-0" />
              <span><strong>Bulk Logistics:</strong> Stretch-wrapped master cartons dispatched across India.</span>
            </div>
          </div>

        </div>

      </div>

      {/* Technical Specifications Table */}
      <div className="bg-[#FFFDF9] rounded-3xl p-6 sm:p-8 border border-[#DFD6C7] shadow-xs space-y-6">
        <h2 className="font-editorial text-2xl font-bold text-[#2B2522] border-b border-[#EFE8DC] pb-3">
          Technical Specifications &amp; Commercial Data
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <tbody>
              <tr className="border-b border-[#EFE8DC]">
                <th className="py-3 px-4 bg-[#F3EDE2] font-semibold text-[#5C534B] w-1/3">Brand &amp; Legal Entity</th>
                <td className="py-3 px-4 text-[#2D2724]">Wrap Expert® (Manufactured by VS Expert Manufacturers)</td>
              </tr>
              <tr className="border-b border-[#EFE8DC]">
                <th className="py-3 px-4 bg-[#F3EDE2] font-semibold text-[#5C534B]">Material Standard</th>
                <td className="py-3 px-4 text-[#2D2724]">{product.materialType || '100% Food Grade Material'}</td>
              </tr>
              <tr className="border-b border-[#EFE8DC]">
                <th className="py-3 px-4 bg-[#F3EDE2] font-semibold text-[#5C534B]">Hygiene Grade</th>
                <td className="py-3 px-4 text-[#2D2724]">{product.gradeType || 'Extra Hygiene Food Grade'}</td>
              </tr>
              <tr className="border-b border-[#EFE8DC]">
                <th className="py-3 px-4 bg-[#F3EDE2] font-semibold text-[#5C534B]">Cutter Feature</th>
                <td className="py-3 px-4 text-[#2D2724]">
                  {product.hasMetalCutter ? 'Built-in High Carbon Metal Cutter Inside Box' : 'Standard Easy Dispenser Box'}
                </td>
              </tr>
              {selectedVariant?.rollWidth && (
                <tr className="border-b border-[#EFE8DC]">
                  <th className="py-3 px-4 bg-[#F3EDE2] font-semibold text-[#5C534B]">Nominal Roll Width</th>
                  <td className="py-3 px-4 text-[#2D2724]">{selectedVariant.rollWidth}</td>
                </tr>
              )}
              {selectedVariant?.thicknessMicrons && (
                <tr className="border-b border-[#EFE8DC]">
                  <th className="py-3 px-4 bg-[#F3EDE2] font-semibold text-[#5C534B]">Calibrated Thickness</th>
                  <td className="py-3 px-4 text-[#2D2724]">{selectedVariant.thicknessMicrons}</td>
                </tr>
              )}
              {selectedVariant?.rollLength && (
                <tr className="border-b border-[#EFE8DC]">
                  <th className="py-3 px-4 bg-[#F3EDE2] font-semibold text-[#5C534B]">Metric Length</th>
                  <td className="py-3 px-4 text-[#2D2724]">{selectedVariant.rollLength}</td>
                </tr>
              )}
              {selectedVariant?.netWeight && (
                <tr className="border-b border-[#EFE8DC]">
                  <th className="py-3 px-4 bg-[#F3EDE2] font-semibold text-[#5C534B]">Net Weight Guarantee</th>
                  <td className="py-3 px-4 text-[#4E614D] font-semibold">{selectedVariant.netWeight}</td>
                </tr>
              )}
              {selectedVariant?.grossWeight && (
                <tr className="border-b border-[#EFE8DC]">
                  <th className="py-3 px-4 bg-[#F3EDE2] font-semibold text-[#5C534B]">Gross Weight</th>
                  <td className="py-3 px-4 text-[#2D2724]">{selectedVariant.grossWeight}</td>
                </tr>
              )}
              {selectedVariant?.boxPetiRolls && (
                <tr className="border-b border-[#EFE8DC]">
                  <th className="py-3 px-4 bg-[#F3EDE2] font-semibold text-[#5C534B]">1 Box / Peti Contains</th>
                  <td className="py-3 px-4 text-[#8C6040] font-bold">{selectedVariant.boxPetiRolls}</td>
                </tr>
              )}
              {selectedVariant?.bulkPackagingInfo && (
                <tr>
                  <th className="py-3 px-4 bg-[#F3EDE2] font-semibold text-[#5C534B]">Wholesale Master Packing</th>
                  <td className="py-3 px-4 text-[#2D2724]">{selectedVariant.bulkPackagingInfo}</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Safety & Usage Guidelines Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {isFoil ? (
          <>
            <div className="bg-[#F3ECE3] border border-[#E4D6C5] rounded-2xl p-6 space-y-3">
              <div className="flex items-center gap-2 text-[#3D352E] font-bold text-base">
                <Flame className="w-5 h-5 text-[#8C6040]" />
                <h3>Aluminium Foil Application Guide</h3>
              </div>
              <ul className="space-y-2 text-xs text-[#5C534B]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#4E614D] shrink-0 mt-0.5" />
                  <span><strong>Oven Cooking &amp; Baking:</strong> Withstands extreme temperatures; locks in moisture and flavour.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#4E614D] shrink-0 mt-0.5" />
                  <span><strong>Buffet &amp; Warmers:</strong> Prevents crusting and preserves authentic hot food temperature.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#4E614D] shrink-0 mt-0.5" />
                  <span><strong>Deep Freezing:</strong> Prevents freezer burn on bulk marinations and raw meat cuts.</span>
                </li>
              </ul>
            </div>

            <div className="bg-[#FBF3E8] border border-[#E7D4B8] rounded-2xl p-6 space-y-3">
              <div className="flex items-center gap-2 text-[#734A22] font-bold text-base">
                <AlertTriangle className="w-5 h-5 text-[#A47551]" />
                <h3>Official Safety Notice (From Packaging)</h3>
              </div>
              <p className="text-xs text-[#5C534B] leading-relaxed">
                As clearly marked on our packaging: <strong>Aluminium foil is not safe for use in microwave ovens</strong> and can cause electrical arcing/fire. For microwave reheating and burger wrapping, please use our certified <strong>OGR Butter Paper</strong>.
              </p>
            </div>
          </>
        ) : (
          <>
            <div className="bg-[#EDF1EC] border border-[#D7DFD5] rounded-2xl p-6 space-y-3">
              <div className="flex items-center gap-2 text-[#3D473C] font-bold text-base">
                <Leaf className="w-5 h-5 text-[#4E614D]" />
                <h3>What is OGR Coating?</h3>
              </div>
              <p className="text-xs text-[#5C534B] leading-relaxed">
                <strong>OGR = Oil &amp; Grease Resistance.</strong> A special food-grade coating applied to 100% organic cellulose paper that creates an impenetrable barrier against cooking oils, butter, and gravies. Keeps wraps mess-free, crisp, and hygienic.
              </p>
            </div>

            <div className="bg-[#F3ECE3] border border-[#E4D6C5] rounded-2xl p-6 space-y-3">
              <div className="flex items-center gap-2 text-[#3D352E] font-bold text-base">
                <ShieldCheck className="w-5 h-5 text-[#8C6040]" />
                <h3>Microwave &amp; Oven Safety</h3>
              </div>
              <p className="text-xs text-[#5C534B] leading-relaxed">
                Unlike metallic foils, Wrap Expert Butter Paper is <strong>100% Microwave &amp; Oven Safe</strong>. It retains natural food moisture during heating, prevents splatters, and has non-stick properties ideal for baking and reheating rotis, paranthas, and burgers.
              </p>
            </div>
          </>
        )}

      </div>

      {/* Related Products Carousel */}
      {relatedProducts.length > 0 && (
        <div className="space-y-6 pt-6 border-t border-[#E3DBD0]">
          <div className="flex items-center justify-between">
            <h2 className="font-editorial text-2xl font-bold text-[#2B2522]">
              More Packaging In This Category
            </h2>
            <Link to={`/products?category=${product.categorySlug}`} className="text-xs font-bold text-[#8C6040] hover:underline">
              View All ({product.categoryName})
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onOpenQuoteModal={() => { setSelectedVariant(p.variants?.[0] || null); setIsQuoteModalOpen(true); }}
                whatsappNumber={whatsapp}
              />
            ))}
          </div>
        </div>
      )}

      {/* Quote Modal */}
      <QuoteModal
        isOpen={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
        product={product}
        variant={selectedVariant}
        settings={settings}
      />

    </div>
  );
}
