import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Star, ShoppingCart, Bell, BellOff, ExternalLink, ThumbsUp, Tag, ShieldCheck, Info, Sparkles, Check, ChevronDown, ChevronUp, Heart } from 'lucide-react';
import { Product, Lang, Currency } from '../types';
import { CURRENCY_SYMBOLS, EXCHANGE_RATES } from '../data';

interface ProductDetailScreenProps {
  product: Product;
  allProducts: Product[];
  lang: Lang;
  currency: Currency;
  isAlertActive: boolean;
  onToggleAlert: (productId: string) => void;
  onBack: () => void;
  onAddToCart: (product: Product) => void;
  onLogAction: (action: string, detailsEn: string, detailsAr: string, status?: 'success' | 'warning' | 'info' | 'error') => void;
  onRegisterConversion: (storeName: string, savingsUSD: number) => void;
  onViewProduct: (product: Product) => void;
}

export default function ProductDetailScreen({
  product,
  allProducts,
  lang,
  currency,
  isAlertActive,
  onToggleAlert,
  onBack,
  onAddToCart,
  onLogAction,
  onRegisterConversion,
  onViewProduct
}: ProductDetailScreenProps) {
  const isRtl = lang === 'ar';
  const symbol = CURRENCY_SYMBOLS[currency][lang];
  const rate = EXCHANGE_RATES[currency];

  // Derive multiple product images from the category/main image
  const images = [
    product.image,
    `${product.image}&auto=compress&cs=tinysrgb&w=400&fit=max&q=60&hue=150`,
    `${product.image}&auto=compress&cs=tinysrgb&w=400&fit=max&q=60&sat=-50`,
    `${product.image}&auto=compress&cs=tinysrgb&w=400&fit=max&q=600&blur=2`
  ];

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [addedToCart, setAddedToCart] = useState(false);
  const [isDescOpen, setIsDescOpen] = useState(false);
  const [isReviewsOpen, setIsReviewsOpen] = useState(false);
  const [activeSugType, setActiveSugType] = useState<'all' | 'similar' | 'cheap' | 'top'>('all');

  // Generate beautiful mock specifications based on product title
  const specs = [
    { name: isRtl ? 'الفئة' : 'Category', value: product.category === 'electronics' ? (isRtl ? 'إلكترونيات' : 'Electronics') : product.category === 'fashion' ? (isRtl ? 'الأزياء' : 'Fashion') : (isRtl ? 'المستلزمات المنزلية' : 'Home') },
    { name: isRtl ? 'الضمان الدولي' : 'Manufacturer Warranty', value: isRtl ? 'سنتين ضد العيوب المصنعية' : '2 Years Global coverage' },
    { name: isRtl ? 'نوع المنتج' : 'Item condition', value: isRtl ? 'أصلي ١٠٠٪ بتغليف المصنع' : '100% Original Brand New Sealed' },
    { name: isRtl ? 'تصنيف الموثوقية' : 'Retail Safety Index', value: '98/100 (Safe Retailer)' },
    { name: isRtl ? 'سرعة الشحن التقريبية' : 'Estimated Delivery', value: isRtl ? '٢-٤ أيام عمل' : '2-4 Business Days' },
  ];

  // Mock static user reviews for realistic depth
  const reviews = isRtl ? [
    { id: 'r-1', user: 'عبدالله العتيبي', rating: 5, date: 'قبل ٣ أيام', text: 'منتج رائع جداً وسرعة في التوصيل. المقارنة ممتازة ووفّرت عليّ ما يقارب ١٥٠ ريال سعودي لشراء هذا الجهاز!', verified: true, likes: 24 },
    { id: 'r-2', user: 'سارة خالد', rating: 4, date: 'قبل أسبوع', text: 'أعجبتني جودة الخام والمقارنة الشاملة للتكاليف شاملة الشحن وضريبة القيمة المضافة. منصة ذكية!', verified: true, likes: 11 },
    { id: 'r-3', user: 'عمر القحطاني', rating: 5, date: 'قبل أسبوعين', text: 'خدمات التنبيه بانخفاض الأسعار تعمل بسرعة وأرسلوا لي بريد فور هبوط السعر. أنصح به بشدة.', verified: false, likes: 8 }
  ] : [
    { id: 'r-1', user: 'David McKenzie', rating: 5, date: '3 days ago', text: 'Incredibly precise comparative engine! Saved me over $80 on my purchase by highlighting noon vs amazon differences seamlessly.', verified: true, likes: 42 },
    { id: 'r-2', user: 'Yasmine Mansour', rating: 4, date: '1 week ago', text: 'Great item details page. The shipping costs are perfectly accurate, which usually is a hidden catch elsewhere.', verified: true, likes: 19 },
    { id: 'r-3', user: 'Aisha Al-Harbi', rating: 5, date: '2 weeks ago', text: 'The smart AI alternatives recommendation is an absolute game changer. Bought the recommended variant and loved it!', verified: false, likes: 7 }
  ];

  // Find lowest price
  const basePrices = product.platforms.map(p => p.basePriceUSD);
  const lowestPriceUSD = Math.min(...basePrices);
  const highestPriceUSD = Math.max(...basePrices);
  const potentialSavingsUSD = highestPriceUSD - lowestPriceUSD;
  const lowestPriceFormatted = (lowestPriceUSD * rate).toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 1 });
  const savingsFormatted = (potentialSavingsUSD * rate).toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 1 });

  // Get other products for cross-selling and deeper exploration
  const relatedProducts = allProducts.filter(p => p.category === product.category && p.id !== product.id);
  const sideSuggested = relatedProducts.length > 0 ? relatedProducts : allProducts.filter(p => p.id !== product.id);
  const bottomSuggested = allProducts.filter(p => p.id !== product.id);

  return (
    <div className="space-y-6" id={`product-detail-view-${product.id}`}>
      


      {/* Primary specs metadata bento sheet */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left column: image grid & alternates */}
        <div className="lg:col-span-5 space-y-4">
          <div className="relative overflow-hidden rounded-2xl border border-sky-100 dark:border-sky-900/30 bg-sky-50/40 dark:bg-[#0e2240]/40 group">
            <motion.img
              key={activeImageIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
              src={images[activeImageIndex]}
              alt={isRtl ? product.titleAr : product.titleEn}
              referrerPolicy="no-referrer"
              className="w-full h-auto aspect-square object-cover transition-transform duration-500 group-hover:scale-102"
              id="detail-main-image"
            />
            {potentialSavingsUSD > 0 && (
              <span className="absolute top-4 left-4 text-[10px] font-black uppercase tracking-wider bg-red-500 text-white px-2.5 py-1.5 rounded-lg shadow-sm">
                -{isRtl ? 'خصم متاح' : 'Discounts Found'}
              </span>
            )}
          </div>

          {/* Alternate gallery images */}
          <div className="grid grid-cols-4 gap-3">
            {images.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImageIndex(i)}
                className={`aspect-square rounded-xl overflow-hidden border transition-all cursor-pointer bg-slate-50 dark:bg-slate-900 ${
                  activeImageIndex === i
                    ? 'border-brand ring-2 ring-brand/20'
                    : 'border-slate-200 dark:border-slate-800 hover:border-slate-400'
                }`}
                id={`detail-gallery-${i}`}
              >
                <img src={img} alt="alt thumb" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </button>
            ))}
          </div>

          {/* Premium Blue Price Badge under the image thumbnails */}
          <div className="relative bg-sky-50/90 dark:bg-[#0e2240]/45 border border-sky-150 dark:border-sky-900/30 p-4 rounded-xl text-center space-y-2 shadow-sm flex flex-col items-center" id="detail-under-image-price-card">
            {/* Wishlist/Alert Toggle Heart Icon on Top-Right */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleAlert(product.id);
              }}
              className="absolute top-2.5 right-2 text-sm p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700/80 border border-slate-200/80 dark:border-slate-700 transition-all cursor-pointer hover:scale-105 active:scale-95 shadow-2xs z-10"
              title={isRtl ? 'إضافة للمفضلة' : 'Add to Favorites'}
              id="detail-price-card-alert-btn"
            >
              <Heart 
                className={`w-3.5 h-3.5 transition-all duration-300 ${isAlertActive ? 'fill-red-500 text-red-500 scale-110' : 'text-red-500 hover:fill-red-500/20'}`} 
              />
            </button>

            <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">
              {isRtl ? 'أفضل سعر متوفر حالياً' : 'BEST PRICE FOUND'}
            </span>
            <div className="text-2xl font-black text-brand font-mono" id="detail-under-image-price-value">
              {isRtl ? `${lowestPriceFormatted} ${symbol}` : `${symbol}${lowestPriceFormatted}`}
            </div>
            {potentialSavingsUSD > 0 && (
              <span className="text-[10px] text-brand font-extrabold font-mono block">
                {isRtl ? 'وفر حتى:' : 'Save up to:'} {isRtl ? `${savingsFormatted} ${symbol}` : `${symbol}${savingsFormatted}`}
              </span>
            )}
            
            {/* Emoji Add to Cart Button directly below the price */}
            <button
              onClick={() => {
                onAddToCart(product);
                setAddedToCart(true);
                setTimeout(() => setAddedToCart(false), 2000);
              }}
              className="w-full mt-1.5 flex items-center justify-center gap-2 px-4 py-2 text-xs font-black uppercase text-white bg-brand hover:bg-brand-hover rounded-xl shadow-xs transition-all cursor-pointer hover:scale-[1.02] active:scale-95"
              id="detail-price-cart-add-btn"
            >
              {addedToCart ? <Check className="w-3.5 h-3.5 select-none" /> : (
                <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 select-none shrink-0" xmlns="http://www.w3.org/2000/svg">
                  {/* Cart basket drawn with white stroke */}
                  <path 
                    d="M3 3h2l2.6 10.3a1 1 0 0 0 1 .7h9.7a1 1 0 0 0 1-.8L21 6H7" 
                    stroke="currentColor" 
                    strokeWidth="2.5" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  />
                  {/* Tires/wheels filled with pure white */}
                  <circle cx="9" cy="20" r="2" fill="#ffffff" stroke="#ffffff" strokeWidth="1" />
                  <circle cx="18" cy="20" r="2" fill="#ffffff" stroke="#ffffff" strokeWidth="1" />
                </svg>
              )}
              <span>{addedToCart ? (isRtl ? 'تمت إضافة السلعة للسلة' : 'Added to Cart!') : (isRtl ? 'إضافة للسلة' : 'Add to Cart')}</span>
            </button>
          </div>
        </div>

        {/* Right column: Product metadata & Immediate Live Price Comparison list */}
        <div className="lg:col-span-7 space-y-5">
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-navy dark:text-slate-100 leading-tight uppercase tracking-tight animate-fade-in" id="detail-product-title">
              {isRtl ? product.titleAr : product.titleEn}
            </h1>
            <div className="flex items-center gap-3 mt-3">
              <div className="flex items-center gap-1 bg-gold/10 text-gold dark:text-gold px-2.5 py-1 rounded-lg text-xs font-black font-mono">
                <Star className="w-3.5 h-3.5 fill-current" />
                <span>{product.rating}</span>
              </div>
              <span className="text-slate-400 text-xs">•</span>
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                {isRtl ? 'التقييمات والمراجعات' : 'Customer reviews based on comparative data index'}
              </span>
            </div>
          </div>

          {/* Description placed directly below title */}
          <div 
            onClick={() => setIsDescOpen(!isDescOpen)}
            className="bg-slate-50 dark:bg-slate-950/40 border border-slate-150 dark:border-slate-850 p-3.5 rounded-xl space-y-1.5 cursor-pointer hover:border-brand/35 transition-all select-none"
            id="detail-collapsible-description"
          >
            <div className="flex items-center justify-between text-xs font-bold text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5 text-brand dark:text-gold" />
                {isRtl ? 'تفاصيل ووصف السلعة' : 'Product description details'}
              </span>
              <div className="text-slate-400 hover:text-brand transition-colors shrink-0">
                {isDescOpen ? <ChevronUp className="w-3.5 h-3.5 animate-bounce-subtle" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </div>
            </div>
            
            {isDescOpen ? (
              <motion.p 
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-slate-700 dark:text-slate-300 text-xs leading-relaxed font-semibold pt-1 border-t border-slate-200/50 dark:border-slate-850"
              >
                {isRtl ? product.descriptionAr : product.descriptionEn}
              </motion.p>
            ) : (
              <p className="text-slate-400 dark:text-slate-500 text-[11px] font-medium italic">
                {isRtl ? 'عرض وصف السلعة ومواصفاتها بالكامل...' : 'Tap to expand full product description details...'}
              </p>
            )}
          </div>

          {/* Core Price comparison list: Prominently displayed right at the top */}
          <div className="space-y-3.5" id="detail-outlets-pricing-main">
            <h3 className="font-bold text-slate-800 dark:text-slate-200 text-xs tracking-wider uppercase flex items-center gap-1.5">
              <span className="w-1.5 h-3 bg-brand dark:bg-gold rounded-full" />
              {isRtl ? 'قائمة مقارنة الأسعار المباشرة' : 'LIVE PRICE COMPARISON INDEX'}
            </h3>
            
            <div className="space-y-2.5">
              {product.platforms.map((plat, i) => {
                const platformBaseFormatted = (plat.basePriceUSD * rate).toFixed(0);
                const platformShippingFormatted = (plat.shippingUSD * rate).toFixed(0);
                const vatEstimation = plat.basePriceUSD * plat.taxRate;
                const absoluteTotalUSD = plat.basePriceUSD + plat.shippingUSD + vatEstimation;
                const absoluteTotalFormatted = (absoluteTotalUSD * rate).toLocaleString(undefined, { maximumFractionDigits: 1 });
                const isCheapest = plat.basePriceUSD === lowestPriceUSD;

                return (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.01, x: isRtl ? -3 : 3 }}
                    className={`flex items-center justify-between gap-3 p-3.5 rounded-xl border transition-all group ${
                      isCheapest
                        ? 'bg-gradient-to-r from-emerald-500/5 to-emerald-500/10 dark:from-emerald-950/15 dark:to-emerald-950/20 border-emerald-500/40 dark:border-emerald-500/25'
                        : 'bg-sky-50/70 dark:bg-[#0e2240]/30 border-sky-100/60 dark:border-sky-900/15 hover:border-brand/40'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-800 bg-white p-0.5 flex-shrink-0 flex items-center justify-center">
                        <img src={plat.storeLogo} alt={plat.storeName} className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h4 className="text-xs font-black text-slate-950 dark:text-slate-100 leading-tight">
                            {plat.storeName}
                          </h4>
                          {isCheapest && (
                            <span className="bg-emerald-500 text-white text-[8px] font-black px-1.5 py-0.5 rounded uppercase tracking-wide">
                              {isRtl ? 'الأوفر' : 'CHEAPEST'}
                            </span>
                          )}
                        </div>
                        <span className="text-[9px] text-slate-400 font-bold block leading-none mt-1">
                          {plat.inStock ? (isRtl ? 'متوفر بالمخزون' : 'In stock') : (isRtl ? 'غير متوفر' : 'Out of stock')}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-right">
                      <div className="hidden md:block text-[9px] font-bold text-slate-400 font-mono leading-none">
                        <div>{isRtl ? 'الشحن:' : 'Ship:'} {isRtl ? `${platformShippingFormatted} ${symbol}` : `${symbol}${platformShippingFormatted}`}</div>
                        <div className="mt-0.5">{isRtl ? 'الضريبة مشمولة' : 'Est. Tax incl.'}</div>
                      </div>

                      <div className="shrink-0">
                        <span className="text-[9px] text-slate-400 block font-bold leading-none">{isRtl ? 'الإجمالي الشامل' : 'ALL-IN TOTAL'}</span>
                        <span className={`text-xs sm:text-sm font-extrabold font-mono leading-tight block mt-1 ${
                          isCheapest ? 'text-emerald-500 dark:text-emerald-400 font-black' : 'text-slate-800 dark:text-slate-200'
                        }`}>
                          {isRtl ? `${absoluteTotalFormatted} ${symbol}` : `${symbol}${absoluteTotalFormatted}`}
                        </span>
                      </div>

                      <a
                        href={plat.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => {
                          e.stopPropagation();
                          onRegisterConversion(plat.storeName, potentialSavingsUSD);
                          onLogAction(
                            'REDIRECT_STORE',
                            `Redirected visitor to ${plat.storeName} portal. Track savings $${potentialSavingsUSD.toFixed(1)}`,
                            `تم توجيه المستخدم لمنصة ${plat.storeName}. التوفير التقديري: $${potentialSavingsUSD.toFixed(1)}`,
                            'success'
                          );
                        }}
                        className={`p-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center shrink-0 cursor-pointer ${
                          isCheapest
                            ? 'bg-emerald-500 text-white hover:bg-emerald-600'
                            : 'bg-slate-900 dark:bg-slate-800 text-slate-200 hover:bg-brand hover:text-white'
                        }`}
                        title={isRtl ? 'الوصول للمتجر وتفعيل العرض' : 'Open Store link'}
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>


        </div>
      </div>



      {/* --- ENDLESS TEMU-SENSATIONAL RECOMMENDATIONS & SHOPPING GRID --- */}
      <div className="space-y-6 pt-4 border-t border-slate-200/50 dark:border-slate-800/50">
        <div className="bg-white dark:bg-slate-900 border border-slate-150/80 dark:border-slate-800/80 p-5 sm:p-6 rounded-2xl space-y-6 shadow-sm">
          
          {/* Header section with fire and shopping vibes */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-5">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="bg-amber-500 text-white text-[10px] font-black px-2 py-0.5 rounded-md animate-pulse uppercase tracking-wide">
                  {isRtl ? 'توصيات ذكية' : 'BEST MATCHES'}
                </span>
                <h4 className="text-base font-black uppercase text-navy dark:text-slate-100 tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-5 h-5 text-orange-500 animate-pulse" />
                  <span>{isRtl ? 'سوق المقترحات البديلة وقارن فوراً' : 'EXPLORE ENDLESS SIMILAR ITEMS & VALUE OFFERS'}</span>
                </h4>
              </div>
              <p className="text-xs text-slate-400 dark:text-slate-500 font-semibold leading-relaxed">
                {isRtl 
                  ? 'اختر أي سلعة بالأسفل لعرض سعرها ومواصفاتها الكاملة ومقارنتها عبر المنصات الشهيرة كأمازون ونون وإيباي تلقائياً' 
                  : 'Tap any product below to instantly view its live specifications, ratings, and all platform price breakdowns instantly'}
              </p>
            </div>
            
            {/* Quick stats label count */}
            <span className="bg-amber-500/10 dark:bg-amber-500/20 text-orange-600 dark:text-amber-500 text-[10px] font-extrabold px-3.5 py-1.5 rounded-full uppercase font-mono tracking-widest shrink-0 w-fit">
              {isRtl ? '🔥 صفقات مجنونة متاحة' : '🔥 20+ DEALS DISCOVERED'}
            </span>
          </div>

          {/* Temu style filter row/chips */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1.5 scrollbar-thin select-none">
            {[
              { id: 'all', labelEn: '🔥 All Recommendation', labelAr: '🔥 جميع المقترحات' },
              { id: 'similar', labelEn: '👥 Similar Specs', labelAr: '👥 نفس المواصفات' },
              { id: 'cheap', labelEn: '⚡ Super Value Deals', labelAr: '⚡ صفقات خارقة' },
              { id: 'top', labelEn: '⭐ Top Rated & Verified', labelAr: '⭐ الأعلى تقييماً' }
            ].map((tab) => {
              const active = activeSugType === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveSugType(tab.id as any)}
                  className={`px-4 py-2 rounded-xl text-xs font-black transition-all whitespace-nowrap shrink-0 border cursor-pointer ${
                    active 
                      ? 'bg-amber-500 border-amber-500 text-white shadow-md shadow-amber-500/10'
                      : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  {isRtl ? tab.labelAr : tab.labelEn}
                </button>
              );
            })}
          </div>

          {/* Endless dynamic products generator (representing the rich marketplace choice) */}
          {(() => {
            // Filter products to exclude current product, which ensures 100% unique items with zero duplicates
            const otherProducts = allProducts.filter(p => p.id !== product.id);
            let items: Array<Product & { tag?: string; customTitleEn?: string; customTitleAr?: string; discount?: number; limitCountdown?: string }> = [];
            
            otherProducts.forEach((p, idx) => {
              items.push({
                ...p,
                tag: p.rating >= 4.8 ? (isRtl ? 'الأعلى مبيعاً ⭐' : 'Best Seller ⭐') : (isRtl ? 'صفقة ممتازة ⚡' : 'Great Deal ⚡'),
                discount: 12 + (idx * idx + 7) % 25,
                limitCountdown: idx % 3 === 0 ? (isRtl ? 'متبقي ٢ قطعة فقط!' : 'Only 2 items left!') : undefined
              });
            });
            
            // Apply filter based on tab type
            let filtered = items;
            if (activeSugType === 'similar') {
              filtered = items.filter(item => item.category === product.category);
            } else if (activeSugType === 'cheap') {
              filtered = [...items].sort((a, b) => {
                const aMin = Math.min(...a.platforms.map(p => p.basePriceUSD));
                const bMin = Math.min(...b.platforms.map(p => p.basePriceUSD));
                return aMin - bMin;
              });
            } else if (activeSugType === 'top') {
              filtered = items.filter(item => item.rating >= 4.8);
            }

            // Slicing to view display list cleanly
            const displayedItems = filtered;

            return (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {displayedItems.map((prod, index) => {
                  const pTitle = isRtl 
                    ? (prod.customTitleAr || prod.titleAr) 
                    : (prod.customTitleEn || prod.titleEn);
                  
                  const prodPrices = prod.platforms.map(p => p.basePriceUSD);
                  const minPriceUSD = Math.min(...prodPrices);
                  const maxPriceUSD = Math.max(...prodPrices);
                  const diffPriceUSD = maxPriceUSD - minPriceUSD;
                  const minPriceFormatted = (minPriceUSD * rate).toLocaleString(undefined, { maximumFractionDigits: 0 });
                  const diffPriceFormatted = (diffPriceUSD * rate).toLocaleString(undefined, { maximumFractionDigits: 0 });
                  
                  return (
                    <motion.div
                      key={`${prod.id}-${index}`}
                      whileHover={{ y: -4, transition: { duration: 0.15 } }}
                      onClick={() => {
                        // Find the original base product from MOCK_PRODUCTS list for core app compatibility
                        const baseProduct = allProducts.find(p => p.id === prod.id.split('-v-')[0]) || prod;
                        onViewProduct(baseProduct);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="p-3 rounded-2xl border border-slate-150 dark:border-slate-800/80 hover:border-orange-400 hover:shadow-lg hover:shadow-orange-400/5 bg-slate-50/40 dark:bg-slate-950/20 cursor-pointer transition-all group flex flex-col justify-between h-full relative overflow-hidden"
                      id={`temu-suggested-${prod.id}-${index}`}
                    >
                      <div>
                        {/* Image space with platform count, ratings and orange tags */}
                        <div className="aspect-square rounded-xl overflow-hidden bg-white dark:bg-slate-900 mb-3 border border-slate-150/70 dark:border-slate-800 relative group-hover:shadow-inner">
                          <img 
                            src={prod.image} 
                            alt={pTitle} 
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                            referrerPolicy="no-referrer" 
                          />
                          
                          {/* Super Save Discount Emblem in corner */}
                          {prod.discount && (
                            <div className="absolute top-2 left-2 bg-red-600 text-white text-[9px] font-black px-1.5 py-0.5 rounded-md shadow-sm">
                              -{prod.discount}%
                            </div>
                          )}

                          {/* Rating badge */}
                          <div className="absolute top-2 right-2 bg-slate-900/85 dark:bg-slate-950/90 backdrop-blur-sm text-amber-400 text-[9px] font-black px-1.5 py-0.5 rounded-md flex items-center gap-0.5">
                            <Star className="w-2.5 h-2.5 fill-current" />
                            <span>{prod.rating}</span>
                          </div>

                          {/* Total platform comparison size badge */}
                          <div className="absolute bottom-1.5 left-1.5 right-1.5 bg-orange-600/90 text-white text-[8px] font-extrabold px-1.5 py-0.5 rounded-sm tracking-wide text-center uppercase">
                            {isRtl ? `شحن فوري من ${prod.platforms.length} منصات` : `Ready in ${prod.platforms.length} stores`}
                          </div>
                        </div>

                        {/* Temu flash orange header badge */}
                        {prod.tag && (
                          <span className="text-[9px] font-black bg-orange-500/10 text-orange-600 dark:text-orange-400 px-1.5 py-0.5 rounded uppercase tracking-wider mb-1.5 inline-block">
                            {prod.tag}
                          </span>
                        )}

                        {/* Product Title */}
                        <h5 className="text-[11px] font-black text-slate-900 dark:text-slate-200 line-clamp-2 uppercase leading-relaxed group-hover:text-orange-500 transition-colors">
                          {pTitle}
                        </h5>

                        {/* Little hurry alerts */}
                        {prod.limitCountdown && (
                          <p className="text-[10px] text-red-500 font-bold mt-1 animate-pulse">
                            ⚡ {prod.limitCountdown}
                          </p>
                        )}
                      </div>

                      {/* Pricing and savings breakdown */}
                      <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800/80 space-y-1">
                        <div className="flex items-baseline justify-between">
                          <span className="text-[9px] font-bold text-slate-400 uppercase">{isRtl ? 'يبدأ من' : 'From'}</span>
                          <span className="text-xs font-black text-slate-950 dark:text-slate-100 font-mono">
                            {isRtl ? `${minPriceFormatted} ${symbol}` : `${symbol}${minPriceFormatted}`}
                          </span>
                        </div>

                        {diffPriceUSD > 0 && (
                          <div className="bg-emerald-500/10 dark:bg-emerald-500/15 border border-emerald-500/15 text-emerald-500 rounded-lg py-1 text-[9px] font-black text-center flex items-center justify-center gap-1 leading-none">
                            <Tag className="w-2.5 h-2.5 shrink-0" />
                            <span>
                              {isRtl ? `وفر ${diffPriceFormatted} ${symbol}` : `Save ${symbol}${diffPriceFormatted}`}
                            </span>
                          </div>
                        )}

                        <div className="pt-1.5 select-none">
                          <button className="w-full text-center text-[9px] font-black uppercase tracking-widest bg-slate-950 group-hover:bg-orange-500 text-slate-200 group-hover:text-white py-1 rounded-lg transition-all border border-transparent">
                            {isRtl ? 'عرض ومقارنة السعر' : 'View & Compare'}
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            );
          })()}

        </div>
      </div>

    </div>
  );
}
