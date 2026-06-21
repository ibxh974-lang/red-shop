import { Heart, Star, ShoppingCart } from 'lucide-react';
import { motion } from 'motion/react';
import { Product, Lang, Currency } from '../types';
import { EXCHANGE_RATES, CURRENCY_SYMBOLS, DICTIONARY } from '../data';

interface ProductCardProps {
  key?: string;
  product: Product;
  lang: Lang;
  currency: Currency;
  isAlertActive: boolean; // Maps to heart (favorite) state
  onToggleAlert: (pId: string) => void; // Favorites toggle
  onViewDetails: (product: Product) => void;
  onAddToCart?: (product: Product) => void;
}

export default function ProductCard({
  product,
  lang,
  currency,
  isAlertActive,
  onToggleAlert,
  onViewDetails,
  onAddToCart
}: ProductCardProps) {
  const isRtl = lang === 'ar';
  const dict = DICTIONARY[lang];

  // Calculate the lowest base price in USD first, then convert it to local currency
  const availablePlatforms = product.platforms.filter(p => p.inStock);
  const platformsToEval = availablePlatforms.length > 0 ? availablePlatforms : product.platforms;
  const lowestBaseUSD = Math.min(...platformsToEval.map(p => p.basePriceUSD));
  
  const exchangeRate = EXCHANGE_RATES[currency] || 1.0;
  const lowestLocalPrice = (lowestBaseUSD * exchangeRate).toFixed(0);
  const currencySymbol = CURRENCY_SYMBOLS[currency][lang];

  const title = isRtl ? product.titleAr : product.titleEn;
  const categoryText = dict[product.category as keyof typeof dict] || product.category;

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      onClick={() => onViewDetails(product)}
      className="flex flex-col w-full bg-sky-50/40 dark:bg-[#0d2342]/30 border border-sky-100/60 dark:border-sky-900/20 p-2.5 rounded-2xl shadow-xs cursor-pointer group transition-all"
      id={`product-card-${product.id}`}
    >
      {/* Product Image Frame (Borderless minimal square container) */}
      <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-sky-100/30 dark:bg-[#0f2a4f]/50 border border-sky-100/40 dark:border-sky-900/10 group-hover:border-gold/30 transition-colors flex items-center justify-center">
        <img
          src={product.image}
          alt={title}
          className="absolute inset-0 object-cover w-full h-full group-hover:scale-105 transition-transform duration-500 font-bold"
          referrerPolicy="no-referrer"
          id={`product-img-${product.id}`}
        />

      </div>

      {/* Product Details display beautifully underneath the Image (Clean white/gold typography) */}
      <div className="pt-2 px-1 flex flex-col justify-between flex-grow">
        <div className="space-y-1.5">
          {/* Title on Top - directly under the images */}
          <h3
            className="text-[12px] sm:text-xs font-semibold text-slate-200 group-hover:text-gold transition-colors leading-normal truncate block"
            id={`product-title-txt-${product.id}`}
          >
            {title}
          </h3>

          {/* Price & Cart option directly below the product name */}
          <div className="flex flex-col pt-0.5 space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-xs sm:text-sm font-extrabold text-white block" id={`product-price-${product.id}`}>
                {isRtl ? `${lowestLocalPrice} ${currencySymbol}` : `${currencySymbol}${lowestLocalPrice}`}
              </span>
              <div className="flex items-center gap-1" id={`product-rating-${product.id}`}>
                <Star className="w-3 h-3 fill-gold stroke-gold text-gold" />
                <span className="text-[10px] font-bold text-gold">
                  {product.rating}
                </span>
              </div>
            </div>

            {onAddToCart && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onAddToCart(product);
                }}
                className="w-full flex items-center justify-center gap-1.5 px-3 py-1.5 mt-1 rounded-xl bg-brand hover:bg-brand-hover text-white border border-transparent text-[11px] sm:text-xs font-bold transition-all cursor-pointer hover:scale-[1.02] active:scale-95 shadow-sm shadow-brand/10"
                title={isRtl ? 'إضافة للسلة' : 'Add to Cart'}
                id={`product-row-cart-${product.id}`}
              >
                <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 select-none shrink-0" xmlns="http://www.w3.org/2000/svg">
                  {/* Cart basket drawn with white stroke (using text-white / currentColor) */}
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
                <span>{isRtl ? 'إضافة للسلة' : 'Add to Cart'}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
