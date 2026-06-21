import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Send, Mic, Bot, Check, ShoppingCart, Star, CornerDownLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product, Lang, Currency } from '../types';
import { MOCK_PRODUCTS, CURRENCY_SYMBOLS, EXCHANGE_RATES } from '../data';

interface AssistantScreenProps {
  lang: Lang;
  currency: Currency;
  onAddToCart: (product: Product) => void;
  onLogAction: (action: string, en: string, ar: string, status?: 'success' | 'warning' | 'info' | 'error') => void;
}

interface Message {
  id: string;
  sender: 'user' | 'bot';
  textEn: string;
  textAr: string;
  matchedProducts?: Product[];
}

export default function AssistantScreen({
  lang,
  currency,
  onAddToCart,
  onLogAction
}: AssistantScreenProps) {
  const isRtl = lang === 'ar';
  const currencySymbol = CURRENCY_SYMBOLS[currency][lang];
  const rate = EXCHANGE_RATES[currency];

  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'bot',
      textEn: 'Hi there! I am your smart shopping companion 🛍️ Tell me what you want to buy, and I will find you the best deals instantly!',
      textAr: 'أهلاً بك! أنا مساعدك الذكي للتسوق 🛍️ اكتب اسم أي منتج، وسأجد لك أرخص الصفقات الفورية وأفضل الأسعار لتوفر المال!'
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [addedProductNotification, setAddedProductNotification] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const suggestedPrompts = [
    { en: 'Cheapest iPhone 15 deals', ar: 'أرخص عروض الآيفون 15' },
    { en: 'Sony noise cancelling headphones', ar: 'سماعة سوني مع إلغاء ضوضاء' },
    { en: 'Compare espresso machine deals', ar: 'مقارنة أسعار ماكينة الإسبريسو' },
    { en: 'Smart clothing and fashion bargains', ar: 'ملابس وأزياء بأسعار توفيرية' }
  ];

  const handleSend = (textToSend: string) => {
    if (!textToSend.trim()) return;

    // Add user message
    const userMsg: Message = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      textEn: textToSend,
      textAr: textToSend
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    onLogAction(
      'ASSISTANT_PROMPT',
      `Sent prompt to shopping advisor: "${textToSend}"`,
      `تم إرسال استعلام لمساعد التسوق الذكي: "${textToSend}"`,
      'info'
    );

    // AI matching logic from original global index
    setTimeout(() => {
      const q = textToSend.toLowerCase();
      let matched: Product[] = [];
      let respEn = "";
      let respAr = "";

      if (q.includes('iphone') || q.includes('ايفون') || q.includes('آيفون') || q.includes('موبايل') || q.includes('هاتف')) {
        matched = MOCK_PRODUCTS.filter(p => p.id === 'p1');
        respAr = "سعر iPhone 15 Pro الجديد (تقييم 4.9) هو الأوفر والأقل بتكلفة إجمالية على تيمو (Temu)، بينما تمنحك أمازون (Amazon) أعلى جودة شحن وحماية أصلية بالكامل كخيار متميز. إليك بطاقة المقارنة الفورية:";
        respEn = "iPhone 15 Pro (4.9 Rating) is most cost-effective with additional discounts on Temu, while Amazon offers the premium shipping speed and official standard warranty. Here is the direct card:";
      } else if (q.includes('sony') || q.includes('سوني') || q.includes('سماعه') || q.includes('سماعة') || q.includes('headphone')) {
        matched = MOCK_PRODUCTS.filter(p => p.id === 'p2');
        respAr = "سماعات Sony WH-1000XM5 اللاسلكية ذات علامة الـ 5 نجوم (تقييم 4.8) متوفرة بأرخص قيمة على تيمو (Temu)، ولكن في أمازون (Amazon) تجد المنتج بأعلى جودة تصنيع وضمان رسمي معتمد. إليك التفاصيل:";
        respEn = "Sony WH-1000XM5 wireless headphones (4.8 Rating) are at the cheapest price on Temu, while Amazon delivers maximum quality control and official manufacturer warranty. Here are details:";
      } else if (q.includes('espresso') || q.includes('اسبريسو') || q.includes('قهوة') || q.includes('ماكينة') || q.includes('coffee') || q.includes('breville')) {
        matched = MOCK_PRODUCTS.filter(p => p.id === 'p3');
        respAr = "ماكينة Breville Barista لقهوة الإسبريسو الفاخرة (تقييم 4.7) تأتي بأقل التكاليف عبر إيباي (eBay)، وتأتي بأعلى جودة تغليف وضمان كامل شامل عبر أمازون (Amazon). إليك المقارنة المباشرة:";
        respEn = "Breville Barista Espresso Machine (4.7 Rating) is cheapest on eBay, while Amazon secures the maximum quality and warranty support. Here is the instant price contrast:";
      } else if (q.includes('أزياء') || q.includes('ملابس') || q.includes('fashion') || q.includes('jacket') || q.includes('أرخص') || q.includes('cheap')) {
        matched = MOCK_PRODUCTS.filter(p => p.id === 'p4' || p.id === 'p5');
        respAr = "بالنسبة للملابس والأزياء، السترات الرياضية المقاومة للماء (تقييم 4.6) متوفرة بأقل الأسعار على تيمو (Temu)، لكن أمازون (Amazon) تتفوق بجودة الأنسجة والخامات الأصلية الفاخرة. إليك العروض:";
        respEn = "For clothing & fashion, the Waterproof Trail Jacket (4.6 Rating) has the lowest price on Temu, but Amazon wins in fabric durability and premium materials. Here are the options:";
      } else {
        // Fallback random pair of products
        matched = [MOCK_PRODUCTS[Math.floor(Math.random() * MOCK_PRODUCTS.length)]];
        respAr = `الخيار الأفضل متوفر بأقل الأسعار على منصة تيمو (Temu) وعلي إكسبريس، بينما تأتي أمازون (Amazon) بأعلى جودة للخدمة والشحن المتكامل والضمان السريع. إليك المقارنة المباشرة:`;
        respEn = `The absolute lowest price for this item is currently on Temu, while Amazon is the best choice for fast premium delivery and local warranty. Here is the product comparison:`;
      }

      if (matched.length === 0) {
        matched = [MOCK_PRODUCTS[0]];
        respAr = "إليك المنتج الذكي الموصى به اليوم، الأرخص في تيمو مع جودة وضمان متكامل لدى أمازون:";
        respEn = "Here is today's recommended choice, cheapest on Temu, with guaranteed premium service and warranty on Amazon:";
      }

      const botMsg: Message = {
        id: `msg-${Date.now()}-bot`,
        sender: 'bot',
        textEn: respEn,
        textAr: respAr,
        matchedProducts: matched
      };

      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 1200);
  };

  const handleQuickAdd = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product);
    setAddedProductNotification(product.id);
    setTimeout(() => setAddedProductNotification(null), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto flex flex-col h-[calc(100vh-170px)] sm:h-[calc(100vh-190px)] min-h-[450px] sm:min-h-[580px] bg-sky-50/60 dark:bg-[#0c203b]/40 rounded-2xl border border-sky-100 dark:border-sky-900/30 shadow-xl overflow-hidden" id="assistant-screen-container">
      {/* Advisor Header - Centered and elegant layout */}
      <div className="p-4 sm:p-5 flex items-center justify-between bg-transparent flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#0284C7]/10 flex items-center justify-center border border-[#0284C7]/15">
            <Bot className="w-5.5 h-5.5 text-[#0284C7]" />
          </div>
          <div>
            <h2 className="text-sm sm:text-base font-extrabold text-[#0284C7] tracking-tight">
              {isRtl ? 'مساعدك الذكي للتسوق' : 'Smart Shopping Assistant'}
            </h2>
            <p className="text-[10px] sm:text-xs text-slate-500 font-medium">
              {isRtl ? 'قارن الأسعار فوراً واعثر على أوفر الصفقات' : 'Instant price comparisons and money-saving deals'}
            </p>
          </div>
        </div>
      </div>

      {/* Messages Stream Grid */}
      <div className="flex-grow p-4 sm:p-5 overflow-y-auto space-y-4 bg-transparent flex flex-col scrollbar-thin">
        {messages.map((msg) => {
          const isBot = msg.sender === 'bot';
          return (
            <div
              key={msg.id}
              className={`flex ${isBot ? 'justify-start' : 'justify-end'} items-end gap-2.5`}
            >
              {isBot && (
                <div className="w-7 h-7 rounded-full bg-[#0284C7]/10 flex items-center justify-center text-[#0284C7] shrink-0 text-xs border border-[#0284C7]/10">
                  <Bot className="w-3.5 h-3.5" />
                </div>
              )}

              <div className="max-w-[85%] sm:max-w-[70%] space-y-3">
                <div
                  className={`px-4 py-3 text-xs sm:text-[13.5px] leading-relaxed shadow-xs ${
                    isBot
                      ? 'bg-slate-50 text-slate-800 border border-slate-100'
                      : 'bg-[#0284C7] text-white font-medium'
                  }`}
                  style={{
                    borderRadius: isBot 
                      ? (isRtl ? '20px 20px 20px 4px' : '20px 20px 4px 20px') 
                      : (isRtl ? '20px 20px 4px 20px' : '20px 20px 20px 4px')
                  }}
                >
                  <p className="leading-relaxed">
                    {isRtl ? msg.textAr : msg.textEn}
                  </p>
                </div>

                {/* Render Matched Products within stream output if exists */}
                {isBot && msg.matchedProducts && msg.matchedProducts.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
                    {msg.matchedProducts.map((p) => {
                      const title = isRtl ? p.titleAr : p.titleEn;
                      // Calculate cheapest base price from Platforms
                      const cheapestUSD = Math.min(...p.platforms.map(pl => pl.basePriceUSD));
                      const convertedPrice = (cheapestUSD * rate).toFixed(0);
                      const isAdded = addedProductNotification === p.id;

                      return (
                        <div
                          key={p.id}
                          className="p-3.5 rounded-xl bg-sky-50/80 dark:bg-[#0e2240]/40 border border-sky-100/60 dark:border-sky-900/20 hover:border-[#0284C7]/40 transition-all flex flex-col justify-between gap-3 shadow-xs"
                        >
                          <div className="flex gap-2.5">
                            <img
                              src={p.image}
                              alt={title}
                              className="w-12 h-12 rounded-lg object-cover border border-slate-100 flex-shrink-0"
                            />
                            <div className="min-w-0">
                              <h4 className="text-xs font-bold text-slate-800 truncate border-0">
                                {title}
                              </h4>
                              <div className="flex items-center gap-1 mt-1 text-[10px]">
                                <Star className="w-3 h-3 text-[#0284C7] fill-[#0284C7]" />
                                <span className="text-[#0284C7] font-bold">{p.rating}</span>
                                <span className="text-slate-400">({p.category})</span>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center justify-between pt-2.5 border-t border-slate-100">
                            <div>
                              <span className="text-[9px] text-slate-400 block">
                                {isRtl ? 'تبدأ من' : 'Compare from'}
                              </span>
                              <span className="text-xs font-black text-slate-800">
                                {isRtl ? `${convertedPrice} ${currencySymbol}` : `${currencySymbol}${convertedPrice}`}
                              </span>
                            </div>

                            <button
                              onClick={(e) => handleQuickAdd(p, e)}
                              className={`px-3 py-1.5 rounded-lg text-[10.5px] font-bold flex items-center gap-1 transition-all ${
                                isAdded
                                  ? 'bg-emerald-600 text-white'
                                  : 'bg-[#0284C7] hover:bg-[#0369A1] text-white active:scale-95'
                              }`}
                            >
                              {isAdded ? (
                                <>
                                  <Check className="w-3 h-3 text-white" />
                                  <span>{isRtl ? 'تمت الإضافة' : 'Added'}</span>
                                </>
                              ) : (
                                <>
                                  <ShoppingCart className="w-3 h-3" />
                                  <span>{isRtl ? 'إضافة للسلة' : 'Add to Cart'}</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {!isBot && (
                <div className="w-7 h-7 rounded-full bg-[#0284C7] flex items-center justify-center text-white font-bold shrink-0 text-[10.5px] shadow-xs">
                  U
                </div>
              )}
            </div>
          );
        })}

        {isTyping && (
          <div className="flex justify-start items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-white border border-slate-100 flex items-center justify-center text-[#0284C7] shadow-xs">
              <Bot className="w-3.5 h-3.5" />
            </div>
            <div className="bg-white border border-slate-100 px-4 py-2.5 rounded-2xl rounded-bl-none text-xs text-slate-400 font-medium shadow-xs">
              <div className="flex gap-1.5 items-center justify-center h-4 py-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7] animate-bounce" style={{ animationDelay: '0s' }} />
                <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7] animate-bounce" style={{ animationDelay: '0.15s' }} />
                <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7] animate-bounce" style={{ animationDelay: '0.3s' }} />
              </div>
            </div>
          </div>
        )}

        {/* Suggested Quick Prompt Chips - frameless, inside the scrollable message conversation area */}
        <div className="pt-2 flex flex-col gap-2 shrink-0 border-0" id="assistant-inner-suggestions">
          <span className="text-[10px] text-slate-400 font-bold px-1 self-start flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-[#0284C7]" />
            {isRtl ? 'اقتراحات ذكية للمتابعة الفورية:' : 'Smart suggestions to ask right away:'}
          </span>
          <div className="flex flex-wrap gap-1.5 px-1">
            {suggestedPrompts.map((p, i) => (
              <button
                key={i}
                onClick={() => handleSend(isRtl ? p.ar : p.en)}
                className="px-3 py-1 rounded-full bg-sky-100/60 hover:bg-[#0284C7] text-[#0284C7] hover:text-white text-[11px] font-semibold border border-sky-200/30 hover:border-[#0284C7] dark:bg-sky-950/25 dark:border-sky-900/15 transition-all duration-250 cursor-pointer shadow-xs whitespace-nowrap active:scale-95"
              >
                {isRtl ? p.ar : p.en}
              </button>
            ))}
          </div>
        </div>

        {/* Padding spacer */}
        <div ref={messagesEndRef} className="h-2 shrink-0" />
      </div>

      {/* Input Overlay - Clean bottom bar with circular action button changing on type */}
      <div className="p-3 bg-transparent rounded-b-2xl flex-shrink-0 flex justify-center" id="assistant-floating-input-wrap">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend(input);
          }}
          className="flex items-center gap-2 w-full max-w-xl bg-slate-50 border border-slate-100 p-1.5 pl-3 pr-1.5 rounded-2xl shadow-xs"
        >
          <input
            type="text"
            className="flex-grow px-3 py-2 bg-transparent border-0 text-slate-800 placeholder-slate-400 focus:outline-none transition-all text-xs sm:text-[13px] font-medium"
            placeholder={isRtl ? 'اسأل المساعد الذكي عن أي منتج...' : 'Ask about any product or brand...'}
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />

          <button
            type={input.trim() ? "submit" : "button"}
            disabled={!input.trim()}
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 shrink-0 ${
              input.trim()
                ? 'bg-[#0284C7] hover:bg-[#0369A1] text-white shadow-md cursor-pointer active:scale-95'
                : 'bg-slate-200/60 text-slate-400 cursor-not-allowed opacity-80'
            }`}
            title={isRtl ? 'إرسال' : 'Send'}
          >
            <Send className="w-4 h-4 text-white" />
          </button>
        </form>
      </div>
    </div>
  );
}
