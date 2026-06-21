import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, Trash2, Plus, Minus, ArrowRight, ShieldCheck, Sparkles, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Product, Lang, Currency } from '../types';
import { CURRENCY_SYMBOLS, EXCHANGE_RATES } from '../data';

// Define the cart structure locally
export interface CartItem {
  product: Product;
  quantity: number;
}

interface MyCartScreenProps {
  cartItems: CartItem[];
  lang: Lang;
  currency: Currency;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onLogAction: (action: string, detailsEn: string, detailsAr: string, status?: 'success' | 'warning' | 'info' | 'error') => void;
  onRegisterConversion: (storeName: string, savingsUSD: number) => void;
  onContinueShopping: () => void;
}

export default function MyCartScreen({
  cartItems,
  lang,
  currency,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onLogAction,
  onRegisterConversion,
  onContinueShopping
}: MyCartScreenProps) {
  const isRtl = lang === 'ar';
  const symbol = CURRENCY_SYMBOLS[currency][lang];
  const rate = EXCHANGE_RATES[currency];

  const [checkoutSuccess, setCheckoutSuccess] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);

  // Math summary values
  const productsSubtotalUSD = cartItems.reduce((acc, item) => {
    // Determine cheapest available base price for subtotal reference
    const cheapestPriceUSD = Math.min(...item.product.platforms.map(p => p.basePriceUSD));
    return acc + cheapestPriceUSD * item.quantity;
  }, 0);

  // Calculate potential savings for summary banner
  const productsPotentialSavingsUSD = cartItems.reduce((acc, item) => {
    const basePrices = item.product.platforms.map(p => p.basePriceUSD);
    const savings = Math.max(...basePrices) - Math.min(...basePrices);
    return acc + savings * item.quantity;
  }, 0);

  // Setup standard synthetic variables for presentation
  const discountMultiplier = promoApplied ? 0.90 : 1.0;
  const deliveryCostUSD = cartItems.length > 0 ? 12 : 0;
  const vatRate = 0.15; // 15% standard index VAT

  const finalSubtotalUSD = productsSubtotalUSD * discountMultiplier;
  const vatAmountUSD = finalSubtotalUSD * vatRate;
  const totalCostUSD = finalSubtotalUSD + deliveryCostUSD + vatAmountUSD;

  // Convert values to localized strings
  const formattedSubtotal = (finalSubtotalUSD * rate).toLocaleString(undefined, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const formattedDelivery = (deliveryCostUSD * rate).toLocaleString(undefined, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const formattedVat = (vatAmountUSD * rate).toLocaleString(undefined, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const formattedTotal = (totalCostUSD * rate).toLocaleString(undefined, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const formattedSavings = (productsPotentialSavingsUSD * rate).toLocaleString(undefined, { minimumFractionDigits: 1, maximumFractionDigits: 1 });

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'SMARTSHOP10' || promoCode.trim().toUpperCase() === 'SAVE10') {
      setPromoApplied(true);
      onLogAction(
        'PROMO_APPLIED',
        'Coupon code SMARTSHOP10 applied successfully. 10% discount subtracted from subtotal.',
        'تم تطبيق قسيمة الخصم SMARTSHOP10 بنجاح. تم خصم ١٠٪ من المجموع الفرعي.',
        'success'
      );
    } else {
      onLogAction(
        'PROMO_ERROR',
        `Attempted invalid coupon code: "${promoCode}"`,
        `تمت محاولة إدخال كود كوبون غير صالح: "${promoCode}"`,
        'error'
      );
    }
  };

  const handleCheckout = () => {
    onLogAction(
      'CHECKOUT_INIT',
      `Simulated checkout triggered for ${cartItems.length} items. Absolute total sum: ${symbol}${formattedTotal}`,
      `تمت محاكاة عملية الدفع الآمنة لـ ${cartItems.length} منتجات. الإجمالي المطلق: ${formattedTotal} ${symbol}`,
      'success'
    );
    // register conversion clicks for products in the cart
    cartItems.forEach(item => {
      onRegisterConversion(item.product.platforms[0].storeName, 15);
    });

    setCheckoutSuccess(true);
    setTimeout(() => {
      onClearCart();
      setCheckoutSuccess(false);
    }, 4000);
  };

  if (checkoutSuccess) {
    return (
      <div className="flex flex-col items-center justify-center p-8 sm:p-12 text-center bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-2xl max-w-lg mx-auto shadow-sm space-y-4" id="checkout-success-banner">
        <CheckCircle2 className="w-16 h-16 text-emerald-500 animate-bounce" />
        <h2 className="text-xl sm:text-2xl font-black text-navy dark:text-slate-100 uppercase tracking-tight">
          {isRtl ? 'تمت عملية الشراء بنجاح!' : 'Checkout Completed Safely!'}
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-sm">
          {isRtl 
            ? 'شكراً لك على ثقتك بـ IY. لقد تمت معالجة طلبك المقارن مع المبيعات الخارجية ومزامنته بسلام.' 
            : 'Thank you for choosing IY. Your comparative orders have been processed, and external sync tracking keys were stored safely.'}
        </p>
        <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-xl text-left border border-slate-100 dark:border-slate-800 w-full text-xs font-mono space-y-1">
          <div className="text-slate-400 font-bold uppercase text-[9px] mb-2">{isRtl ? 'تفاصيل الإيصال المرجعي' : 'REFERENCE RECEIPT DETAILS'}</div>
          <div>{isRtl ? 'المجموع المستقطع:' : 'Paid amount:'} {isRtl ? `${formattedTotal} ${symbol}` : `${symbol}${formattedTotal}`}</div>
          <div>{isRtl ? 'رقم التتبع الموحد:' : 'Tracking aggregate ID:'} SS-{Math.floor(Math.random() * 900000 + 100000)}</div>
          <div>{isRtl ? 'التوفير التقديري الكلي:' : 'Total comparative savings:'} {isRtl ? `${formattedSavings} ${symbol}` : `${symbol}${formattedSavings}`}</div>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center text-slate-400 max-w-md mx-auto space-y-4" id="cart-empty-state">
        <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center text-slate-300 dark:text-slate-800">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <div className="space-y-1">
          <h4 className="font-extrabold text-slate-800 dark:text-slate-250 text-sm uppercase">
            {isRtl ? 'سلة التسوق فارغة في IY' : 'Your IY Cart is Empty'}
          </h4>
          <p className="text-xs leading-relaxed">
            {isRtl 
              ? 'لم تقم بإضافة أي مقارنات أسعار لشرائهم بعد تتبعهم بذكاء. تصفح المعروض المتاح واكتشف العروض!' 
              : 'You haven\'t added any items to your custom cart yet. Browse verified comparisons and save big directly on partner outlets!'}
          </p>
        </div>
        <button
          onClick={onContinueShopping}
          className="px-4 py-2 text-xs font-black text-white bg-brand hover:bg-brand-hover rounded-xl shadow transition-colors cursor-pointer uppercase"
        >
          {isRtl ? 'اكتشف المنتجات الآن' : 'Start Shopping'}
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="cart-main-container">
      
      {/* Items list card grid */}
      <div className="lg:col-span-8 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
          <h2 className="text-base sm:text-lg font-black text-navy dark:text-slate-100 uppercase tracking-wide flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-brand" />
            <span>{isRtl ? 'العناصر المختارة في السلة' : 'My Selection Index'}</span>
          </h2>
          <button
            onClick={onClearCart}
            className="text-xs font-bold text-red-500 hover:text-red-600 transition-colors flex items-center gap-1 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>{isRtl ? 'فرغ السلة' : 'Clear all'}</span>
          </button>
        </div>

        <div className="space-y-3">
          {cartItems.map((item) => {
            const cheapestUSD = Math.min(...item.product.platforms.map(p => p.basePriceUSD));
            const basePrices = item.product.platforms.map(p => p.basePriceUSD);
            const highestUSD = Math.max(...basePrices);
            const savingsUSD = highestUSD - cheapestUSD;

            const finalPriceFormatted = (cheapestUSD * rate).toFixed(0);
            const lineTotalFormatted = (cheapestUSD * item.quantity * rate).toLocaleString(undefined, { maximumFractionDigits: 1 });
            const lineSavingsFormatted = (savingsUSD * item.quantity * rate).toLocaleString(undefined, { maximumFractionDigits: 1 });

            return (
              <div
                key={item.product.id}
                className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-2xl border border-sky-100 dark:border-sky-900/30 bg-sky-50/70 dark:bg-[#0e2240]/40 shadow-sm hover:scale-[1.01] transition-transform"
                id={`cart-item-${item.product.id}`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0 border border-slate-100 dark:border-slate-800">
                    <img src={item.product.image} alt={item.product.titleEn} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div className="space-y-0.5">
                    <h4 className="text-xs sm:text-sm font-black text-slate-950 dark:text-slate-100 hover:text-brand cursor-pointer">
                      {isRtl ? item.product.titleAr : item.product.titleEn}
                    </h4>
                    <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold text-slate-400">
                      <span>{isRtl ? 'سعر المقارنة الأرخص:' : 'Best unit rate:'} {isRtl ? `${finalPriceFormatted} ${symbol}` : `${symbol}${finalPriceFormatted}`}</span>
                      {savingsUSD > 0 && (
                        <span className="text-red-500">({isRtl ? 'توفير' : 'Saves'} {isRtl ? `${(savingsUSD * rate).toFixed(0)} ${symbol}` : `${symbol}${(savingsUSD * rate).toFixed(0)}`})</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Quantity and Line costs */}
                <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto">
                  
                  {/* Plus/Minus counter */}
                  <div className="flex items-center border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden h-8">
                    <button
                      onClick={() => onUpdateQuantity(item.product.id, -1)}
                      className="p-1 px-2.5 hover:bg-slate-105 active:bg-slate-100 dark:hover:bg-slate-850 text-slate-500 h-full cursor-pointer"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="px-3 text-xs font-black text-slate-800 dark:text-slate-200 font-mono">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => onUpdateQuantity(item.product.id, 1)}
                      className="p-1 px-2.5 hover:bg-slate-105 active:bg-slate-100 dark:hover:bg-slate-850 text-slate-500 h-full cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>

                  {/* Pricing and delete trigger */}
                  <div className="flex items-center gap-4">
                    <div className="text-right font-mono">
                      <div className="text-xs font-black text-brand">
                        {isRtl ? `${lineTotalFormatted} ${symbol}` : `${symbol}${lineTotalFormatted}`}
                      </div>
                      {savingsUSD > 0 && (
                        <div className="text-[9.5px] text-red-500 font-bold leading-none">
                          -{isRtl ? `${lineSavingsFormatted} ${symbol}` : `${symbol}${lineSavingsFormatted}`}
                        </div>
                      )}
                    </div>

                    <button
                      onClick={() => onRemoveItem(item.product.id)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-500/10 transition-all cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right column: Order subtotal summary */}
      <div className="lg:col-span-4 space-y-4">
        <div className="bg-sky-50/90 dark:bg-[#0e2240]/30 border border-sky-150 dark:border-sky-900/40 p-5 rounded-2xl shadow-sm space-y-4">
          <h3 className="font-extrabold text-navy dark:text-slate-100 text-xs tracking-widest uppercase border-b border-slate-100 dark:border-slate-850 pb-3">
            {isRtl ? 'ملخص ومراجعة الحساب الموحد' : 'ORDER DETAILS SUMMARY'}
          </h3>

          <div className="space-y-2.5 text-xs text-slate-500 dark:text-slate-400 font-semibold font-mono">
            <div className="flex justify-between">
              <span>{isRtl ? 'المجموع الأساسي:' : 'Base Comparative Subtotal:'}</span>
              <span className="text-slate-950 dark:text-slate-100 font-bold">{isRtl ? `${formattedSubtotal} ${symbol}` : `${symbol}${formattedSubtotal}`}</span>
            </div>
            <div className="flex justify-between">
              <span>{isRtl ? 'تكلفة الشحن لشركائنا:' : 'Verified Affiliate Shipping:'}</span>
              <span className="text-slate-950 dark:text-slate-100 font-bold">{isRtl ? `${formattedDelivery} ${symbol}` : `${symbol}${formattedDelivery}`}</span>
            </div>
            <div className="flex justify-between">
              <span>{isRtl ? 'ضريبة القيمة المضافة المقدرة (١٥٪):' : 'Est. VAT Sales tax (15%):'}</span>
              <span className="text-slate-950 dark:text-slate-100 font-bold">{isRtl ? `${formattedVat} ${symbol}` : `${symbol}${formattedVat}`}</span>
            </div>

            {promoApplied && (
              <div className="flex justify-between text-emerald-500 font-black">
                <span>{isRtl ? 'خصم الكوبون العشري (١٠٪):' : 'Coupon code discount (10%):'}</span>
                <span>-{isRtl ? `${((productsSubtotalUSD * 0.1) * rate).toFixed(1)} ${symbol}` : `${symbol}${((productsSubtotalUSD * 0.1) * rate).toFixed(1)}`}</span>
              </div>
            )}

            <div className="border-t border-slate-100 dark:border-slate-800 pt-3 flex justify-between text-base font-black text-brand">
              <span className="uppercase text-slate-800 dark:text-slate-300">{isRtl ? 'الإجمالي الشامل:' : 'ESTIMATED TOTAL:'}</span>
              <span>{isRtl ? `${formattedTotal} ${symbol}` : `${symbol}${formattedTotal}`}</span>
            </div>
          </div>

          {/* Promo code entry bar */}
          <div className="pt-2">
            <label className="text-[10px] font-bold text-slate-400 block uppercase mb-1">{isRtl ? 'لديك كود خصم؟' : 'Have a Promo coupon?'}</label>
            <div className="flex gap-1.5">
              <input
                type="text"
                placeholder="SMARTSHOP10"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                disabled={promoApplied}
                className="flex-1 px-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-brand focus:ring-1 focus:ring-brand font-mono"
              />
              <button
                onClick={handleApplyPromo}
                disabled={promoApplied}
                className="px-3 bg-slate-900 dark:bg-slate-800 text-white hover:bg-brand rounded-xl font-bold text-xs disabled:opacity-50 cursor-pointer"
              >
                {promoApplied ? (isRtl ? 'طبق' : 'Applied') : (isRtl ? 'تطبيق' : 'Apply')}
              </button>
            </div>
          </div>

          {/* Large Secure checkout button */}
          <button
            onClick={handleCheckout}
            className="w-full py-3 bg-brand hover:bg-brand-hover text-white rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm shadow-brand/20 cursor-pointer border border-gold/30"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>{isRtl ? 'دفع آمن للشركاء' : 'Secure Checkout via Partners'}</span>
          </button>
        </div>

        {/* Total savings metric alert */}
        {productsPotentialSavingsUSD > 0 && (
          <div className="bg-emerald-500/10 border border-emerald-500/20 p-4 rounded-xl text-xs text-emerald-600 dark:text-emerald-400 flex items-start gap-2">
            <Sparkles className="w-4 h-4 shrink-0 mt-0.5" />
            <div>
              <span className="font-extrabold uppercase block">{isRtl ? 'مكافأة التوفير لذكاء المقارنة!' : 'SMART AGGREGATOR REVENUE BONUS!'}</span>
              <p className="font-semibold leading-relaxed">
                {isRtl 
                  ? `بشرائك باستخدام IY، قمت بتوفير ما يعادل ${formattedSavings} ${symbol} بالمقارنة مع أغلى العروض الخارجية المتاحة!` 
                  : `By utilizing IY verification index, you saved a total of ${symbol}${formattedSavings} compared to checking maximum retail outlets manually!`}
              </p>
            </div>
          </div>
        )}
      </div>

    </div>
  );
}
