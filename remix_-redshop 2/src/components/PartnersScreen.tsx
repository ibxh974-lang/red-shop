import React, { useState } from 'react';
import { ShieldCheck, ArrowUpRight, CheckCircle, Flame, DollarSign, Award, ThumbsUp, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { Lang } from '../types';

interface PartnersScreenProps {
  lang: Lang;
}

interface Platform {
  id: string;
  name: string;
  nameAr: string;
  logoUrl: string;
  specialtyEn: string;
  specialtyAr: string;
  rating: number;
  badgeEn: string;
  badgeAr: string;
  statusAr: string;
  statusEn: string;
  perksEn: string[];
  perksAr: string[];
  linkUrl: string;
}

export default function PartnersScreen({ lang }: PartnersScreenProps) {
  const isRtl = lang === 'ar';

  const platforms: Platform[] = [
    {
      id: 'amazon',
      name: 'Amazon',
      nameAr: 'أمازون العالمية',
      logoUrl: 'https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?auto=format&fit=crop&q=80&w=150',
      specialtyEn: 'Premium Quality & Authentic Warranties',
      specialtyAr: 'أعلى مستوى جودة مع الضمانات والموثوقية المطلقة',
      rating: 4.9,
      badgeEn: 'Official Partner',
      badgeAr: 'شريك استراتيجي معتمد',
      statusEn: 'Deep-Linked & Fully Active',
      statusAr: 'مربوط بالكامل - فحص فوري نشط',
      perksEn: ['100% Original Products', 'Super-fast Global Shipping', 'Secure Return Policy'],
      perksAr: ['منتجات أصلية 100%', 'شحن سريع ومضمون دولياً ومحلياً', 'سياسة إرجاع مرنة وسهلة'],
      linkUrl: 'https://amazon.com'
    },
    {
      id: 'temu',
      name: 'Temu',
      nameAr: 'تيمو الاستهلاكية',
      logoUrl: 'https://images.unsplash.com/photo-1472851294608-062f824d296e?auto=format&fit=crop&q=80&w=150',
      specialtyEn: 'Direct Factory Bargains & Ultra-low Prices',
      specialtyAr: 'التوفير الفائق والشراء المباشر من المصنع مباشرة',
      rating: 4.7,
      badgeEn: 'Discount Giant',
      badgeAr: 'عملاق التخفيضات الكبرى',
      statusEn: 'Bargain-Index Active',
      statusAr: 'مؤشر الصفقات الرخيصة نشط',
      perksEn: ['Absolute Lowest Prices', 'Free Worldwide Shipping Specials', 'Cozy Bundle Discounts'],
      perksAr: ['أرخص الأسعار العالمية بلا منافس', 'عروض شحن مجاني دورية', 'خصومات تجميعية مجزية للكميات'],
      linkUrl: 'https://temu.com'
    },
    {
      id: 'aliexpress',
      name: 'AliExpress',
      nameAr: 'علي إكسبريس',
      logoUrl: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&q=80&w=150',
      specialtyEn: 'Factory-direct Wholesaling & Coupon Code integration',
      specialtyAr: 'التوريد المباشر ومستودعات الشحن الإقليمية السريعة',
      rating: 4.6,
      badgeEn: 'Factory Hub',
      badgeAr: 'الحاضنة الصناعية الكبرى',
      statusEn: 'Coupon Matcher active',
      statusAr: 'مربوط بمطابق الكوبونات الذكي',
      perksEn: ['Direct Wholesales Costs', 'Frequent Super Deals Coins', 'Localized GCC Hub Delivery'],
      perksAr: ['أسعار تجارة جملة مباشرة', 'استرداد نقدي لقطع كوينز دورية', 'مستودعات إقليمية لشحن أسرع للخليج'],
      linkUrl: 'https://aliexpress.com'
    },
    {
      id: 'noon',
      name: 'Noon',
      nameAr: 'نون الإقليمية',
      logoUrl: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&q=80&w=150',
      specialtyEn: 'GCC Dedicated Hub & Same-Day local deliveries',
      specialtyAr: 'توصيل محلي فائق السرعة مخصص للشرق الأوسط والخليج',
      rating: 4.8,
      badgeEn: 'Regional Star',
      badgeAr: 'شريك الخليج الأول السريع',
      statusEn: 'Express Shipping Tracked',
      statusAr: 'مربوط لتتبع الشحن السريع نون إكسبريس',
      perksEn: ['Local Warehouses Availability', 'Easy installments support', 'Secure Cash on Delivery'],
      perksAr: ['توفر فوري بالمستودعات المحلية', 'تقسيط سهل عبر تابي وتمارا', 'الدفع عند الاستلام متاح وآمن'],
      linkUrl: 'https://noon.com'
    },
    {
      id: 'ebay',
      name: 'eBay',
      nameAr: 'إيباي العالمية',
      logoUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=150',
      specialtyEn: 'Refurbished Tech & Verified Vintage Collectibles',
      specialtyAr: 'الإلكترونيات المجددة الموثوقة والمنتجات النادرة الفريدة',
      rating: 4.5,
      badgeEn: 'Vintage & Tech Giant',
      badgeAr: 'عملاق المجدد والمستعمل النظيف',
      statusEn: 'Auction Index Connected',
      statusAr: 'مربوط بمؤشر المزادات الفوري',
      perksEn: ['Certified Refurbished Guarantees', 'Unique Vintage Goods', 'Protected Buyer Programs'],
      perksAr: ['أجهزة مجددة مع الضمان المتكامل', 'قطع تراثية ونادرة لن تجدها بغيره', 'برنامج حماية وجدية المشترين المالي'],
      linkUrl: 'https://ebay.com'
    },
    {
      id: 'shein',
      name: 'Shein',
      nameAr: 'شي إن الشهيرة',
      logoUrl: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=150',
      specialtyEn: 'Trendy Affordable Fashion & Lifestyle Essentials',
      specialtyAr: 'أحدث صيحات الموضة العالمية والأزياء بأفضل تكلفة',
      rating: 4.6,
      badgeEn: 'Fashion Leader',
      badgeAr: 'رائد الأزياء السريعة الشاب',
      statusEn: 'Fashion Index Fully Active',
      statusAr: 'مؤشر الأزياء وتنسيق الملابس active',
      perksEn: ['Thousands of Daily Styles', 'Unmatchable Clothing Coupons', 'Free local returns'],
      perksAr: ['آلاف التصاميم المتجددة يومياً', 'كوبونات لا تنتهي ومستمرة للألبسة', 'دعم الاستبدال والإرجاع المحلي مجاناً'],
      linkUrl: 'https://shein.com'
    },
    {
      id: 'shopify',
      name: 'Shopify Boutiques',
      nameAr: 'متاجر شوبيفاي الفريدة',
      logoUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=150',
      specialtyEn: 'Independent Creators & Luxury Boutique Brands',
      specialtyAr: 'المصممين المستقلين وأفخم وأحدث المتاجر الخاصة الواعدة',
      rating: 4.7,
      badgeEn: 'Independent Hub',
      badgeAr: 'المتاجر المستقلة الراقية',
      statusEn: 'Boutique Directory Connected',
      statusAr: 'مربوط بدليل البوتيكات الخاص الفخم',
      perksEn: ['Unique hand-crafted collections', 'Direct supporting of creators', 'Customized secure gateways'],
      perksAr: ['مجموعات مبتكرة يدويّة فريدة', 'دعم مباشر لمصممي العلامات الناشئة', 'قنوات دفع مخصصة ومشفرة بالكامل'],
      linkUrl: 'https://shopify.com'
    },
    {
      id: 'walmart',
      name: 'Walmart',
      nameAr: 'وول مارت العالمية',
      logoUrl: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=150',
      specialtyEn: 'Massive Retail Inventories & Daily rollbacks',
      specialtyAr: 'مخزون استهلاكي دولي هائل بأقوى عروض تخفيض محلية ودولية',
      rating: 4.8,
      badgeEn: 'Retail Legend',
      badgeAr: 'أسطورة التجزئة اليومية',
      statusEn: 'Supercenter Feed Active',
      statusAr: 'مربوط ببث المخزون الشامل المباشر',
      perksEn: ['Instant price rollbacks matcher', 'Overwhelming inventory variants', 'Certified household values'],
      perksAr: ['مطابق تلقائي للأسعار المخفضة اليومية', 'ملايين السلع المتوفرة بالمستودع عالي الجودة', 'خيارات متميزة للأجهزة المنزلية'],
      linkUrl: 'https://walmart.com'
    }
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8 px-4 py-2" id="partners-screen-container">
      {/* Intro Hero Section */}
      <div className="p-6 sm:p-8 rounded-3xl border border-gold/25 bg-gradient-to-r from-slate-950 via-[#0c152b] to-slate-950/90 text-center relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 p-8 opacity-5">
          <ShieldCheck className="w-64 h-64 text-gold" />
        </div>
        
        <div className="relative z-10 max-w-2xl mx-auto space-y-3">
          <span className="px-3 py-1 rounded-full bg-gold/10 text-gold text-xs font-black uppercase tracking-widest border border-gold/35 inline-block">
            {isRtl ? 'اتحاد منصات التسويق العالمية' : 'Global Shopping Affiliates Coalition'}
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            {isRtl ? 'الشركاء والمنصات العالمية المعتمدة' : 'Official Partners & Market Intel'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-medium">
            {isRtl 
              ? 'يرتبط تطبيق IY تلقائياً وبشكل مباشر بأكبر محركات البحث والتسويق العالمية ليقارن الأسعار، ويجلب لك العروض من المصدر فوراً لنوفر عليك عناء المقارنة!' 
              : 'IY engine integrates live index-feeds across key standard retailers. We fetch, clean, compare and deliver transparent discount benchmarks directly for you.'}
          </p>
        </div>
      </div>

      {/* Grid of Partners */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="partners-platforms-grid">
        {platforms.map((p) => {
          const specialty = isRtl ? p.specialtyAr : p.specialtyEn;
          const badge = isRtl ? p.badgeAr : p.badgeEn;
          const status = isRtl ? p.statusAr : p.statusEn;
          const perks = isRtl ? p.perksAr : p.perksEn;

          return (
            <motion.div
              whileHover={{ y: -4, scale: 1.01 }}
              transition={{ duration: 0.2 }}
              key={p.id}
              className="p-6 rounded-2xl border border-gold/15 hover:border-gold/35 bg-[#0c152b]/55 backdrop-blur-xl flex flex-col justify-between gap-5 shadow-lg group relative overflow-hidden"
            >
              {/* Top Row with Image Brand and Rating */}
              <div className="flex gap-4 items-start">
                <img
                  src={p.logoUrl}
                  alt={p.name}
                  className="w-16 h-16 rounded-xl object-cover border border-gold/20 shadow-md filter contrast-125 hover:rotate-2 transition-transform shrink-0"
                />
                <div className="space-y-1 min-w-0 flex-grow">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-base sm:text-lg font-black text-white group-hover:text-gold transition-colors truncate">
                      {isRtl ? p.nameAr : p.name}
                    </h3>
                    <span className="px-2 py-0.5 rounded-md bg-gold/10 text-gold border border-gold/25 font-black text-[9px] uppercase whitespace-nowrap">
                      {badge}
                    </span>
                  </div>
                  
                  <p className="text-xs text-slate-350 font-medium leading-normal line-clamp-2">
                    {specialty}
                  </p>
                </div>
              </div>

              {/* Perks Specs bullet elements */}
              <div className="space-y-2 border-t border-gold/10 pt-4 flex-grow">
                <span className="text-[10px] text-slate-400 font-bold block tracking-wider uppercase">
                  {isRtl ? 'الميزات التوفيرية الرئيسية:' : 'Primary Value Pillars:'}
                </span>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {perks.map((perk, idx) => (
                    <div 
                      key={idx}
                      className="p-2 rounded-lg bg-slate-900/40 border border-gold/5 flex flex-col justify-between text-center min-h-[55px]"
                    >
                      <div className="flex justify-center mb-1">
                        {idx === 0 ? (
                          <DollarSign className="w-3.5 h-3.5 text-gold shrink-0" />
                        ) : idx === 1 ? (
                          <Flame className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                        ) : (
                          <Award className="w-3.5 h-3.5 text-[#DEBA7E] shrink-0" />
                        )}
                      </div>
                      <span className="text-[9.5px] sm:text-[10.5px] font-bold text-slate-250 leading-tight block">
                        {perk}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Status Indicators & Live Actions */}
              <div className="pt-3 border-t border-gold/10 flex items-center justify-between gap-2.5 flex-wrap">
                <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-bold">
                  <CheckCircle className="w-4 h-4 text-emerald-500 fill-emerald-500/10 shrink-0" />
                  <span className="text-[10.5px]">{status}</span>
                </div>

                <a
                  href={p.linkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-1.5 rounded-lg bg-gold hover:bg-gold-hover text-slate-950 text-[10.5px] font-black flex items-center gap-1 transition-all shadow active:scale-95 cursor-pointer ml-auto"
                >
                  <span>{isRtl ? 'زيارة المنصة' : 'Browse Platform'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Frequently Asked Affiliation Disclosures */}
      <div className="p-6 rounded-2xl border border-gold/10 bg-slate-950/30 space-y-4">
        <h4 className="text-sm font-extrabold text-gold flex items-center gap-2">
          <HelpCircle className="w-4.5 h-4.5" />
          {isRtl ? 'كيف نضمن لك دقة مقارنة الأسعار والروابط وبحوث المساعد؟' : 'How does the coalition comparison engine work?'}
        </h4>
        <p className="text-[11px] sm:text-xs text-slate-400 leading-relaxed font-semibold">
          {isRtl 
            ? 'يقوم المساعد الذكي بفحص المتاح على تلك المنصات لتحديد أرخص عرض ممكن فور قيامك بالاستعلام. تتميز أمازون بتأمين أعلى المعايير القياسية والضمانات الرسمية المعتمدة بينما تتخصص تيمو وعلي إكسبريس في اختصار الوسطاء وتخفيض الأسعار القصوى لتقليص مدفوعاتك!' 
            : 'All connected interfaces synchronize platform catalogs immediately. We process warranties, shipping costs, and country-specific added tax VAT parameters to evaluate real final price points.'}
        </p>
      </div>
    </div>
  );
}
