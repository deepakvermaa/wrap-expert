import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Layers, Scroll, Package, Scissors } from 'lucide-react';
import api, { readCache, writeCache, fetchWithRetry } from '../services/api';
import { CATALOG_PRODUCTS, CATALOG_CATEGORIES } from '../data/catalogSnapshot';
import ProductCard from '../components/ProductCard';
import QuoteModal from '../components/QuoteModal';

export default function Products({ settings }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentCategory = searchParams.get('category') || 'all';
  const cacheKey = `products_${currentCategory}`;

  const getFallbackProducts = (catSlug) => {
    const cached = readCache(`products_${catSlug}`);
    if (cached && cached.length > 0) return cached;
    if (catSlug === 'all') return CATALOG_PRODUCTS;
    return CATALOG_PRODUCTS.filter((p) => p.categorySlug === catSlug);
  };

  const [products, setProducts] = useState(() => getFallbackProducts(currentCategory));
  const [categories, setCategories] = useState(() => readCache('categories') || CATALOG_CATEGORIES);
  const [loading, setLoading] = useState(false);
  const [slowWake, setSlowWake] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [selectedProductForQuote, setSelectedProductForQuote] = useState(null);
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);

  const whatsapp = settings?.whatsappNumber || '919977330952';

  useEffect(() => {
    let active = true;
    const instantList = getFallbackProducts(currentCategory);
    setProducts(instantList);
    setLoading(false);
    setSlowWake(false);

    const slowTimer = setTimeout(() => {
      if (active) setSlowWake(true);
    }, 3000);

    Promise.all([
      fetchWithRetry(`/products${currentCategory !== 'all' ? `?category=${currentCategory}` : ''}`, 2, 2500),
      fetchWithRetry('/categories', 2, 2500)
    ])
      .then(([prodData, catData]) => {
        if (!active) return;
        setProducts(prodData);
        setCategories(catData);
        writeCache(cacheKey, prodData);
        writeCache('categories', catData);
      })
      .catch((err) => console.error('Failed to load products:', err))
      .finally(() => {
        clearTimeout(slowTimer);
        if (active) setLoading(false);
      });

    return () => {
      active = false;
      clearTimeout(slowTimer);
    };
  }, [currentCategory, cacheKey]);

  const handleCategoryChange = (slug) => {
    if (slug === 'all') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', slug);
    }
    setSearchParams(searchParams);
  };

  const filteredProducts = products.filter((prod) => {
    const matchesSearch = prod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (prod.shortTagline && prod.shortTagline.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (prod.materialType && prod.materialType.toLowerCase().includes(searchQuery.toLowerCase()));

    if (!matchesSearch) return false;

    if (selectedFilter === 'metal-cutter') {
      return prod.hasMetalCutter;
    }
    if (selectedFilter === 'food-grade') {
      return prod.foodGrade;
    }
    if (selectedFilter === 'heavy-duty') {
      return prod.name.toLowerCase().includes('heavy') || prod.name.toLowerCase().includes('1 kg');
    }

    return true;
  });

  const openQuoteModal = (product = null) => {
    setSelectedProductForQuote(product);
    setIsQuoteModalOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Page Header - Warm Linen & Oat Sand Packaging Banner */}
      <div className="bg-gradient-to-b from-[#F3EDE2] via-[#FFFDF9] to-[#F5EFE5] rounded-3xl p-8 sm:p-12 border border-[#E3DBD0] shadow-xs relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#DFD6C7] via-[#A47551] to-[#DFD6C7]" />
        <div className="max-w-3xl">
          <span className="inline-block text-[11px] sm:text-xs font-bold text-[#8C6040] uppercase tracking-wider sm:tracking-widest bg-[#F3ECE3] px-3.5 py-1 rounded-full border border-[#E4D6C5]">
            Commercial Packaging Catalogue
          </span>
          <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-[#2B2522] mt-3">
            Wrap Expert® Product Catalogue
          </h1>
          <p className="text-[#675E55] text-sm sm:text-base mt-2 leading-relaxed">
            Manufactured with strict zero-shortage metric standards by <strong>VS Expert Manufacturers</strong>. Browse our full range of food-grade aluminium foils and OGR-coated butter papers.
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-[#FFFDF9] rounded-2xl p-4 sm:p-6 border border-[#E3DBD0] shadow-xs space-y-4">
        
        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-2 pb-1">
          <button
            onClick={() => handleCategoryChange('all')}
            className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${
              currentCategory === 'all'
                ? 'bg-[#3D352E] text-[#FFFDF9] shadow-xs'
                : 'bg-[#F3EDE2] text-[#5C534B] hover:bg-[#EAE1D3]'
            }`}
          >
            All Products{currentCategory === 'all' ? ` (${products.length})` : ''}
          </button>

          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryChange(cat.slug)}
              className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all flex items-center gap-1.5 sm:gap-2 ${
                currentCategory === cat.slug
                  ? 'bg-[#3D352E] text-[#FFFDF9] shadow-xs'
                  : 'bg-[#F3EDE2] text-[#5C534B] hover:bg-[#EAE1D3]'
              }`}
            >
              {cat.slug === 'aluminium-foil' ? <Layers className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> : <Scroll className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
              <span>{cat.name}</span>
            </button>
          ))}
        </div>

        {/* Search & Feature Filter Row */}
        <div className="flex flex-col sm:flex-row gap-4 pt-2 border-t border-[#EFE8DC]">
          
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#9A8F83] absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search product, length, gauge..."
              className="w-full pl-10 pr-4 py-2.5 bg-[#FBF8F3] border border-[#DFD6C7] rounded-xl text-sm text-[#2D2724] focus:outline-none focus:ring-2 focus:ring-[#A47551] focus:bg-[#FFFDF9]"
            />
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => setSelectedFilter(selectedFilter === 'metal-cutter' ? 'all' : 'metal-cutter')}
              className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors border ${
                selectedFilter === 'metal-cutter'
                  ? 'bg-[#F3ECE3] border-[#D9C3AC] text-[#8C6040]'
                  : 'bg-[#FBF8F3] border-[#DFD6C7] text-[#675E55] hover:bg-[#F3EDE2]'
              }`}
            >
              <Scissors className="w-3.5 h-3.5" />
              <span>Built-in Cutter</span>
            </button>

            <button
              onClick={() => setSelectedFilter(selectedFilter === 'heavy-duty' ? 'all' : 'heavy-duty')}
              className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors border ${
                selectedFilter === 'heavy-duty'
                  ? 'bg-[#EDF1EC] border-[#C6D5C4] text-[#4E614D]'
                  : 'bg-[#FBF8F3] border-[#DFD6C7] text-[#675E55] hover:bg-[#F3EDE2]'
              }`}
            >
              <Package className="w-3.5 h-3.5" />
              <span>Commercial / Heavy Duty</span>
            </button>
          </div>

        </div>

      </div>

      {/* Product Grid */}
      {loading ? (
        <div className="bg-[#FFFDF9] rounded-3xl border border-[#DFD6C7] py-16 px-6 text-center space-y-3 shadow-xs">
          <div className="w-9 h-9 mx-auto rounded-full border-3 border-[#DFD6C7] border-t-[#8C6040] animate-spin" />
          <p className="text-sm font-bold text-[#2D2724]">Loading Wrap Expert® products…</p>
          <p className="text-xs text-[#7D7369] max-w-md mx-auto">
            {slowWake
              ? 'Our cloud server is waking up from standby — all 11 products will appear in just a few seconds.'
              : 'Fetching latest verified products and 1 Box / Peti packing details.'}
          </p>
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="text-center py-16 bg-[#FFFDF9] rounded-2xl border border-[#E3DBD0] p-8 space-y-3">
          <p className="text-[#675E55] text-base">No packaging products matched your search criteria.</p>
          <button
            onClick={() => { setSearchQuery(''); setSelectedFilter('all'); handleCategoryChange('all'); }}
            className="text-sm font-semibold text-[#8C6040] hover:underline"
          >
            Clear Filters &amp; View All
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onOpenQuoteModal={openQuoteModal}
              whatsappNumber={whatsapp}
            />
          ))}
        </div>
      )}

      {/* Wholesale Master Box / Peti Packing Chart */}
      {!loading && products.length > 0 && (
        <div className="bg-[#FFFDF9] rounded-3xl p-6 sm:p-8 border border-[#DFD6C7] shadow-xs space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#EFE8DC] pb-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#8C6040]">
                Distributor Packing Reference
              </span>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#2B2522] mt-0.5">
                Master Box / Peti Packing Chart
              </h2>
            </div>
            <span className="text-xs text-[#675E55]">
              Standard factory roll count per 1 Box / Peti
            </span>
          </div>

          {/* Mobile Compact Card List (Zero Horizontal Scrolling) */}
          <div className="md:hidden space-y-2.5">
            {filteredProducts.map((prod) => {
              const v = prod.variants && prod.variants[0];
              return (
                <div
                  key={prod.id}
                  className="bg-[#FBF8F3] rounded-2xl p-3.5 border border-[#E3DBD0] flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="font-bold text-xs text-[#2D2724] leading-snug">{prod.name}</div>
                    <div className="text-[11px] text-[#675E55] mt-0.5">
                      {[v?.netWeight || v?.grossWeight || v?.rollLength, v?.rollWidth, v?.thicknessMicrons].filter(Boolean).join(' • ')}
                    </div>
                  </div>
                  {v?.boxPetiRolls && (
                    <span className="shrink-0 px-2.5 py-1.5 rounded-xl bg-[#F3ECE3] border border-[#E4D6C5] text-[#8C6040] font-bold text-[11px] text-center leading-tight">
                      <span className="block text-[9px] uppercase tracking-wider text-[#7D7369] font-semibold">1 Peti</span>
                      {v.boxPetiRolls}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Desktop & Tablet Full Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-[#F3EDE2] text-[#5C534B] border-b border-[#DFD6C7]">
                  <th className="py-3 px-4 font-bold rounded-tl-xl">Product</th>
                  <th className="py-3 px-4 font-bold">Category</th>
                  <th className="py-3 px-4 font-bold">Roll Length / Weight</th>
                  <th className="py-3 px-4 font-bold">Width &amp; Gauge</th>
                  <th className="py-3 px-4 font-bold text-[#8C6040] rounded-tr-xl">1 Box / Peti Contains</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFE8DC]">
                {filteredProducts.map((prod) => {
                  const v = prod.variants && prod.variants[0];
                  return (
                    <tr key={prod.id} className="hover:bg-[#FBF8F3] transition-colors">
                      <td className="py-3 px-4 font-bold text-[#2D2724]">{prod.name}</td>
                      <td className="py-3 px-4 text-[#675E55]">{prod.categoryName}</td>
                      <td className="py-3 px-4 text-[#2D2724]">{v?.netWeight || v?.grossWeight || v?.rollLength || 'Standard'}</td>
                      <td className="py-3 px-4 text-[#675E55]">{[v?.rollWidth, v?.thicknessMicrons].filter(Boolean).join(' • ') || '—'}</td>
                      <td className="py-3 px-4">
                        {v?.boxPetiRolls ? (
                          <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-[#F3ECE3] border border-[#E4D6C5] text-[#8C6040] font-bold text-xs">
                            {v.boxPetiRolls}
                          </span>
                        ) : (
                          <span className="text-[#8A7F74]">—</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* B2B Custom Master Carton Notice */}
      <div className="bg-[#2C2623] rounded-2xl p-6 sm:p-8 text-[#FBF8F3] flex flex-col sm:flex-row items-center justify-between gap-6 border border-[#4E433D]">
        <div>
          <h3 className="font-editorial text-2xl font-bold">Looking for Custom Master Cartons or Distributor Territory?</h3>
          <p className="text-xs text-[#D2C8BD] mt-1 max-w-xl">
            VS Expert Manufacturers supplies bulk orders with guaranteed batch consistency, custom carton markings, and prioritized freight dispatch.
          </p>
        </div>
        <button
          onClick={() => openQuoteModal(null)}
          className="px-6 py-3 bg-[#A47551] hover:bg-[#8C6040] text-[#FFFDF9] font-bold text-xs uppercase tracking-wider rounded-xl transition-all whitespace-nowrap shrink-0"
        >
          Contact Commercial Desk
        </button>
      </div>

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
