import React, { useState, useEffect } from 'react';
import { Home, ShoppingCart, Sparkles, User, Handshake, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Lang } from '../types';

interface BottomNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  lang: Lang;
  cartCount: number;
  alertsCount: number;
  activeRole: string;
}

export default function BottomNav({
  activeTab,
  setActiveTab,
  lang,
  cartCount,
  alertsCount,
  activeRole
}: BottomNavProps) {
  const isRtl = lang === 'ar';
  const [isMoving, setIsMoving] = useState(false);

  useEffect(() => {
    let scrollTimeout: NodeJS.Timeout;

    const handleScroll = () => {
      // Set moving state to true whenever scroll action is recorded (up or down)
      setIsMoving(true);

      // Clear previous timeout and set a new one
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        setIsMoving(false);
      }, 400); // 400ms is perfectly snappy and natural for motion feedback
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(scrollTimeout);
    };
  }, []);

  const navItems = [
    { id: 'shopping', labelEn: 'Home', labelAr: 'الرئيسية', icon: Home },
    { id: 'assistant', labelEn: 'Assistant', labelAr: 'الذكي', icon: Sparkles },
    { id: 'partners', labelEn: 'Partners', labelAr: 'الشراكات', icon: Handshake },
    { id: 'cart', labelEn: 'Cart', labelAr: 'عربة التسوق', icon: ShoppingCart, badge: cartCount },
    { id: 'account', labelEn: 'You', labelAr: 'أنت', icon: User }
  ];

  return (
    <div className="fixed bottom-6 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
      <motion.div
        animate={{
          scale: isMoving ? 0.90 : 1,
          y: isMoving ? 4 : 0,
          opacity: isMoving ? 0.88 : 0.98,
        }}
        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
        className="pointer-events-auto flex items-center justify-around h-14 w-[430px] max-w-[96vw] rounded-full border border-[rgba(212,175,55,0.45)] bg-[#0c152b]/40 backdrop-blur-xl shadow-[0_12px_45px_-5px_rgba(0,0,0,0.85)] px-3 py-1"
        id="smartshop-bottom-nav"
      >
        {navItems.map((item) => {
          const isActive = activeTab === item.id || (item.id === 'shopping' && activeTab === 'product-detail');
          const IconComponent = item.icon;
          const label = isRtl ? item.labelAr : item.labelEn;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className="relative flex flex-col items-center justify-center p-2 rounded-full cursor-pointer transition-colors animate-none"
              id={`bottom-nav-${item.id}`}
            >
              <div className="relative">
                <motion.div
                  animate={{ scale: isActive ? 1.15 : 1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <IconComponent className={`w-5 h-5 transition-colors ${isActive ? 'text-white' : 'text-gold/70'}`} style={{ stroke: '#DEBA7E' }} />
                </motion.div>
                
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="absolute -top-1.5 -right-2 bg-gold text-slate-950 font-black text-[9px] rounded-full w-4 h-4 flex items-center justify-center border border-[#0c152b]">
                    {item.badge}
                  </span>
                )}
              </div>

              {/* Keep labels always on screen, only scaling and shifting opacity slightly for a super professional look */}
              <motion.span
                animate={{
                  scale: isMoving ? 0.93 : 1,
                  opacity: isMoving ? 0.85 : 1,
                }}
                transition={{ duration: 0.15 }}
                className={`text-[9px] font-black mt-0.5 select-none ${isActive ? 'text-white' : 'text-gold/75'}`}
              >
                {label}
              </motion.span>

              {isActive && (
                <motion.span 
                  layoutId="indicator" 
                  className="absolute bottom-[-2px] w-1.5 h-1.5 rounded-full bg-gold"
                />
              )}
            </button>
          );
        })}
      </motion.div>
    </div>
  );
}
