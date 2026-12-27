import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Play, Pause, Factory, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const SLIDES = [
  {
    id: 'foil-machine',
    badge: 'In-House Converting Line • Plant Machine',
    title: 'High-Speed Aluminium Foil Rewinder & Slitter',
    subtitle: 'Our in-house production machinery at the Gwalior plant. Slitting wide jumbo master coils into exact commercial rolls with precision electronic length control.',
    imageUrl: '/gallery/machine-foil-showcase.jpg',
    specs: ['Electronic Length Metering', 'Jumbo Coil Conversion', 'Active Plant Machinery']
  },
  {
    id: 'bare-foil-rolls',
    badge: 'Finished Industrial Rolls • Commercial Coils',
    badgeType: 'clay',
    title: 'Bare Aluminium Foil Rolls (Commercial & Retail Formats)',
    subtitle: 'Precision-wound cylindrical bare foil rolls without retail boxing. Available across 72m, 40m, 18m, 9m, 4m, and 1 Kg commercial formats.',
    imageUrl: '/gallery/bare-foil-rolls.jpg',
    specs: ['Zero Shortage Metric Guarantee', '11μ to 18μ Calibrated', 'Direct Factory Packaging']
  },
  {
    id: 'jumbo-coil',
    badge: 'Raw Material Inventory • Industrial Coils',
    title: 'Industrial Pure Aluminium Jumbo Mother Rolls',
    subtitle: 'High-purity food-grade aluminium mother coils used for high-tensile rewinding. Inspected for micron gauge consistency and uniform thermal retention.',
    imageUrl: '/gallery/jumbo-foil-roll.jpg',
    specs: ['Virgin Food-Grade Alloy', 'Master Coils', '11μ to 18μ Calibrated']
  },
  {
    id: 'paper-machine',
    badge: 'In-House Converting Line • Plant Machine',
    title: 'PLC-Controlled Butter Paper Rewinder & Converting Unit',
    subtitle: 'Our automated butter paper slitting line equipped with digital meter counters, converting master reels of certified OGR greaseproof wrapping paper.',
    imageUrl: '/gallery/machine-paper-showcase.jpg',
    specs: ['Digital PLC Counter', 'Clean Longitudinal Slitters', 'Active Plant Machinery']
  },
  {
    id: 'paper-rolls',
    badge: 'Finished Paper Rolls • Food Grade OGR',
    title: 'Master Jumbo Reel & Rewound Butter Paper Rolls',
    subtitle: '100% organic cellulose butter and parchment wrapping paper rolls with certified oil & grease resistance (OGR). Non-stick and microwave safe.',
    imageUrl: '/gallery/butter-paper-rolls.jpg',
    specs: ['Certified OGR Coating', 'Exact 1.000 Kg Net Packs', 'Non-Stick Food Grade']
  }
];

export default function HeroMachineShowcase() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % SLIDES.length);
    }, 4500);

    return () => clearInterval(timer);
  }, [isPlaying]);

  const currentSlide = SLIDES[currentIndex];

  const handlePrev = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % SLIDES.length);
  };

  return (
    <div 
      className="relative w-full rounded-3xl bg-[#FFFDF9] border border-[#E3DBD0] shadow-xl shadow-[#3D352E]/10 overflow-hidden group/showcase transition-all duration-300"
      onMouseEnter={() => setIsPlaying(false)}
      onMouseLeave={() => setIsPlaying(true)}
    >
      
      {/* Top Kraft Clay Hairline Accent */}
      <div className="h-1 w-full bg-gradient-to-r from-[#DFD6C7] via-[#A47551] to-[#DFD6C7]" />

      {/* Top Status & Controls Header Bar */}
      <div className="px-5 py-3.5 bg-[#F3EDE2]/90 border-b border-[#E3DBD0] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="flex h-2.5 w-2.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#6A8368] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#4E614D]"></span>
          </span>
          <span className="text-xs font-bold text-[#2D2724] tracking-wide">
            Live Manufacturing Showcase
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="text-xs font-mono font-bold text-[#675E55]">
            0{currentIndex + 1} <span className="text-[#C7BCAE]">/</span> 0{SLIDES.length}
          </span>
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-7 h-7 rounded-lg bg-[#FFFDF9] border border-[#DFD6C7] text-[#5C534B] hover:text-[#2D2724] flex items-center justify-center transition-colors shadow-xs"
            title={isPlaying ? 'Pause' : 'Play'}
            aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Visual Image Stage */}
      <div className="relative w-full aspect-16/11 bg-[#EFECE6] flex items-center justify-center overflow-hidden">
        
        <img
          key={currentSlide.id}
          src={currentSlide.imageUrl}
          alt={currentSlide.title}
          className="w-full h-full object-cover transition-opacity duration-700 animate-in fade-in"
          loading="eager"
        />

        {/* Floating Slide Badge */}
        <div className="absolute top-3.5 left-3.5 z-20 pointer-events-none">
          <div className="inline-flex items-center gap-1.5 bg-[#2C2623]/85 backdrop-blur-md text-[#FBF8F3] text-xs font-semibold px-3 py-1 rounded-full border border-white/15 shadow-md">
            <Factory className="w-3.5 h-3.5 text-[#CFA788]" />
            <span>{currentSlide.badge}</span>
          </div>
        </div>

        {/* Arrow Navigation Controls */}
        <button
          onClick={handlePrev}
          aria-label="Previous Slide"
          className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#FFFDF9]/90 hover:bg-[#FFFDF9] text-[#2D2724] backdrop-blur-sm border border-[#DFD6C7] flex items-center justify-center transition-all opacity-85 hover:opacity-100 hover:scale-105 shadow-md"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={handleNext}
          aria-label="Next Slide"
          className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#FFFDF9]/90 hover:bg-[#FFFDF9] text-[#2D2724] backdrop-blur-sm border border-[#DFD6C7] flex items-center justify-center transition-all opacity-85 hover:opacity-100 hover:scale-105 shadow-md"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

      </div>

      {/* Information Dock Card */}
      <div className="p-5 bg-[#FFFDF9] border-t border-[#E8E0D4] space-y-3">
        <div>
          <h3 className="text-base sm:text-lg font-black text-[#2D2724] tracking-tight leading-snug">
            {currentSlide.title}
          </h3>
          <p className="text-xs sm:text-sm text-[#675E55] mt-1 leading-relaxed line-clamp-2">
            {currentSlide.subtitle}
          </p>
        </div>

        {/* Real Specification Chips */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {currentSlide.specs.map((spec, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-1 text-[11px] font-semibold bg-[#F3EDE2] text-[#4D443C] px-2.5 py-1 rounded-md border border-[#E2D9CB]"
            >
              <CheckCircle2 className="w-3 h-3 text-[#8C6040] shrink-0" />
              <span>{spec}</span>
            </span>
          ))}
        </div>

        {/* Progress Dot Indicators */}
        <div className="flex items-center justify-between pt-2 border-t border-[#EFE8DC]">
          <div className="flex items-center gap-1.5">
            {SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  currentIndex === idx 
                    ? 'w-6 bg-[#8C6040]' 
                    : 'w-2 bg-[#DFD6C7] hover:bg-[#C6B9A6]'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          <Link
            to="/products"
            className="text-xs font-bold text-[#8C6040] hover:text-[#2D2724] transition-colors"
          >
            View Technical Specs →
          </Link>
        </div>

      </div>

    </div>
  );
}
