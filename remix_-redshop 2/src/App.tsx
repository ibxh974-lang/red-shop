import { useState, useEffect, useMemo, ChangeEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Mic, Volume2, Sparkles, Filter, AlertCircle, RefreshCw, Layers, Check, Globe, LayoutGrid, Laptop, Shirt, Home as HomeIcon, SlidersHorizontal, User, Smile, Gamepad2, Palette, Wrench, Moon, Sun, Settings, ArrowLeft, ArrowRight, ShoppingBag, Camera, UploadCloud, Tag, Trash2 } from 'lucide-react';

// Shared Types & Mock Data constants
import { Lang, Currency, UserRole, UserProfile, PriceAlert, ActivityLog, SyncIntegration, BackupHistoryItem, AnalyticsSummary, Product } from './types';
import { MOCK_PRODUCTS, EXCHANGE_RATES, CURRENCY_SYMBOLS, INITIAL_ACTIVITY_LOGS, INITIAL_INTEGRATIONS, DICTIONARY } from './data';

// Modular Sub-components
import ProductCard from './components/ProductCard';
import SettingsScreen from './components/SettingsScreen';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import ProductDetailScreen from './components/ProductDetailScreen';
import MyCartScreen, { CartItem } from './components/MyCartScreen';
import BottomNav from './components/BottomNav';
import AssistantScreen from './components/AssistantScreen';
import MyAccountScreen from './components/MyAccountScreen';
import PartnersScreen from './components/PartnersScreen';

const CATEGORIES_LIST = [
  { id: 'all', nameEn: 'All', nameAr: 'الكل', image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=150', icon: LayoutGrid },
  { id: 'electronics', nameEn: 'Electronics', nameAr: 'الإلكترونيات', image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&q=80&w=150', icon: Laptop },
  { id: 'fashion', nameEn: 'Fashion', nameAr: 'الأزياء والملابس', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=150', icon: Shirt },
  { id: 'home', nameEn: 'Home Goods', nameAr: 'المستلزمات المنزلية', image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=150', icon: HomeIcon },
  { id: 'men', nameEn: "Men's Essentials", nameAr: 'مستلزمات الرجال', image: 'https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&q=80&w=150', icon: User },
  { id: 'women', nameEn: "Women's Essentials", nameAr: 'مستلزمات النساء', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150', icon: Sparkles },
  { id: 'kids', nameEn: "Kids' Essentials", nameAr: 'مستلزمات الأطفال', image: 'https://images.unsplash.com/photo-1453306458620-5bbef13a5bca?auto=format&fit=crop&q=80&w=150', icon: Smile },
  { id: 'games', nameEn: 'Toys & Games', nameAr: 'الألعاب', image: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&q=80&w=150', icon: Gamepad2 },
  { id: 'decor', nameEn: 'Decor & Design', nameAr: 'الديكورات', image: 'https://images.unsplash.com/photo-1532372320978-9b4d7a92b24d?auto=format&fit=crop&q=80&w=150', icon: Palette },
  { id: 'tools', nameEn: 'Other Tools', nameAr: 'أدوات أخرى', image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=150', icon: Wrench },
] as const;

export default function App() {
  // 1. Core State Handlers (Loaded with robust client-side localStorage fallback for live preview continuity)
  const [lang, setLang] = useState<Lang>(() => {
    // Automatic Browser Language detection
    const saved = localStorage.getItem('smartshop_lang');
    if (saved === 'ar' || saved === 'en') return saved;
    try {
      const browserLang = navigator.language || (navigator as any).userLanguage || '';
      return browserLang.toLowerCase().startsWith('ar') ? 'ar' : 'en';
    } catch {
      return 'en';
    }
  });

  const [activeCountryCode, setActiveCountryCode] = useState<string>(() => {
    const saved = localStorage.getItem('smartshop_country');
    return saved || 'SA'; // Default to Saudi Arabia for retail-centric SAR/AED testing
  });

  const [currency, setCurrency] = useState<Currency>(() => {
    const saved = localStorage.getItem('smartshop_currency');
    return (saved as Currency) || 'SAR';
  });

  const [activeRole, setActiveRole] = useState<UserRole>(() => {
    const saved = localStorage.getItem('smartshop_role');
    return (saved as UserRole) || 'admin'; // Default to Administrator status to show operations dashboard by default
  });

  const [activeTab, setActiveTab] = useState<string>('shopping');
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('smartshop_cart');
    if (saved) {
      try { return JSON.parse(saved); } catch {}
    }
    return [];
  });
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('smartshop_dark');
    return saved === 'true';
  });

  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('smartshop_profile');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed && (parsed.name === 'ibxh974' || parsed.name === 'المستخدم')) {
          parsed.name = 'إبراهيم الخلوصي';
          parsed.email = 'user@example.com';
        }
        return parsed;
      } catch {}
    }
    return { name: 'إبراهيم الخلوصي', email: 'user@example.com' };
  });

  const [priceAlerts, setPriceAlerts] = useState<PriceAlert[]>(() => {
    const saved = localStorage.getItem('smartshop_alerts');
    if (saved) {
      try { return JSON.parse(saved); } catch {}
    }
    return [
      {
        id: 'alert-initial-1',
        productId: 'p1',
        productTitleEn: 'Apple iPhone 15 Pro Max (256GB, Titanium)',
        productTitleAr: 'أبل آيفون 15 برو ماكس (256 جيجابايت، تيتانيوم)',
        targetPriceUSD: 1100,
        currentPriceUSD: 1149,
        currency: 'SAR',
        createdAt: '2026-06-17 19:15',
      }
    ];
  });

  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>(() => {
    const saved = localStorage.getItem('smartshop_logs');
    if (saved) {
      try { return JSON.parse(saved); } catch {}
    }
    return INITIAL_ACTIVITY_LOGS as ActivityLog[];
  });

  const [analytics, setAnalytics] = useState<AnalyticsSummary>(() => {
    const saved = localStorage.getItem('smartshop_analytics');
    if (saved) {
      try { return JSON.parse(saved); } catch {}
    }
    return {
      totalClicks: 214,
      estimatedSavingsUSD: 4120,
      alertsCreated: 1,
      backupsExecuted: 3,
      byCategory: {
        electronics: 114,
        fashion: 68,
        home: 32,
      },
      byStore: {
        Amazon: 89,
        'Noon Middle East': 72,
        'eBay Global': 41,
        'Temu Global': 12,
      }
    };
  });

  const [integrations, setIntegrations] = useState<SyncIntegration[]>(() => {
    const saved = localStorage.getItem('smartshop_integrations');
    if (saved) {
      try { return JSON.parse(saved); } catch {}
    }
    return INITIAL_INTEGRATIONS;
  });

  const [backupsHistory, setBackupsHistory] = useState<BackupHistoryItem[]>(() => {
    const saved = localStorage.getItem('smartshop_backups');
    if (saved) {
      try { return JSON.parse(saved); } catch {}
    }
    return [
      { id: 'b-1', timestamp: '2026-06-17 04:00', fileName: 'smartshop_cloud_archive_20260617.bin', size: '286.4 KB', status: 'success' },
      { id: 'b-2', timestamp: '2026-06-16 16:00', fileName: 'smartshop_cloud_archive_20260516.bin', size: '284.1 KB', status: 'success' },
      { id: 'b-3', timestamp: '2026-06-16 04:00', fileName: 'smartshop_cloud_archive_20260416.bin', size: '283.8 KB', status: 'success' }
    ];
  });

  // 2. Interactive Search & Categories Stage states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'electronics' | 'fashion' | 'home' | 'men' | 'women' | 'kids' | 'games' | 'decor' | 'tools'>('all');
  const [voiceListening, setVoiceListening] = useState(false);
  const [voiceMatchedText, setVoiceMatchedText] = useState('');
  const [visualSearchActive, setVisualSearchActive] = useState(false);
  const [scanningState, setScanningState] = useState<'idle' | 'uploading' | 'scanning' | 'success' | 'error'>('idle');
  const [scannedImage, setScannedImage] = useState<string | null>(null);
  const [scannedMatchResult, setScannedMatchResult] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [settingsActiveOpt, setSettingsActiveOpt] = useState<'profile' | 'support' | 'favorites' | 'privacy' | 'admin' | 'logout' | 'complaints' | null>(null);

  const dict = DICTIONARY[lang];
  const isRtl = lang === 'ar';

  useEffect(() => {
    if (activeTab === 'favorites') {
      setSettingsActiveOpt('favorites');
    } else if (activeTab !== 'account') {
      setSettingsActiveOpt(null);
    }
  }, [activeTab]);

  // 3. Document RTL layout/Attributes and Dark Mode trigger
  useEffect(() => {
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    localStorage.setItem('smartshop_lang', lang);
  }, [lang, isRtl]);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('smartshop_dark', String(darkMode));
  }, [darkMode]);

  // Sync state values to localStorage for persistency
  useEffect(() => {
    localStorage.setItem('smartshop_country', activeCountryCode);
    localStorage.setItem('smartshop_currency', currency);
  }, [activeCountryCode, currency]);

  useEffect(() => {
    localStorage.setItem('smartshop_role', activeRole);
  }, [activeRole]);

  useEffect(() => {
    localStorage.setItem('smartshop_profile', JSON.stringify(userProfile));
  }, [userProfile]);

  useEffect(() => {
    localStorage.setItem('smartshop_alerts', JSON.stringify(priceAlerts));
    setAnalytics(prev => ({ ...prev, alertsCreated: priceAlerts.length }));
  }, [priceAlerts]);

  useEffect(() => {
    localStorage.setItem('smartshop_logs', JSON.stringify(activityLogs));
  }, [activityLogs]);

  useEffect(() => {
    localStorage.setItem('smartshop_analytics', JSON.stringify(analytics));
  }, [analytics]);

  useEffect(() => {
    localStorage.setItem('smartshop_integrations', JSON.stringify(integrations));
  }, [integrations]);

  useEffect(() => {
    localStorage.setItem('smartshop_backups', JSON.stringify(backupsHistory));
    setAnalytics(prev => ({ ...prev, backupsExecuted: backupsHistory.length }));
  }, [backupsHistory]);

  useEffect(() => {
    localStorage.setItem('smartshop_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const handleAddToCart = (product: Product) => {
    setCartItems(prev => {
      const existingIndex = prev.findIndex(item => item.product.id === product.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += 1;
        return updated;
      }
      return [...prev, { product, quantity: 1 }];
    });
    logAction(
      'CART_ADD',
      `Added "${product.titleEn}" to comparative shopping cart.`,
      `تم إضافة "${product.titleAr}" لسلة الشراء للمطابقة والتحقق.`,
      'success'
    );
  };

  const handleUpdateCartQuantity = (productId: string, delta: number) => {
    setCartItems(prev => {
      return prev.map(item => {
        if (item.product.id === productId) {
          const nextQty = Math.max(1, item.quantity + delta);
          return { ...item, quantity: nextQty };
        }
        return item;
      });
    });
  };

  const handleRemoveCartItem = (productId: string) => {
    setCartItems(prev => prev.filter(item => item.product.id !== productId));
    logAction(
      'CART_REMOVE',
      `Removed product ID ${productId} from selection index.`,
      `تم حذف المنتج ذو الرقم التوجيهي ${productId} من سلة الشراء المقارِنة.`,
      'warning'
    );
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  // 4. Activity Logger engine helpers
  const logAction = (action: string, detailsEn: string, detailsAr: string, status: 'success' | 'warning' | 'info' | 'error' = 'info') => {
    const timestamp = new Date().toISOString().replace('T', ' ').substring(0, 19);
    const newLog: ActivityLog = {
      id: `log-${timestamp}-${Math.floor(Math.random() * 1000)}`,
      timestamp,
      userEmail: userProfile.email,
      role: activeRole,
      action,
      detailsEn,
      detailsAr,
      status,
    };
    setActivityLogs(prev => [newLog, ...prev]);
  };

  // 5. Product list filtering computed rules
  const filteredProducts = useMemo(() => {
    return MOCK_PRODUCTS.filter((product) => {
      // Category filter match
      if (selectedCategory !== 'all' && product.category !== selectedCategory) return false;

      // Query lookup match across multilingual fields
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchesEn = product.titleEn.toLowerCase().includes(query) || product.descriptionEn.toLowerCase().includes(query);
        const matchesAr = product.titleAr.toLowerCase().includes(query) || product.descriptionAr.toLowerCase().includes(query);
        if (!matchesEn && !matchesAr) return false;
      }

      return true;
    });
  }, [selectedCategory, searchQuery]);

  // 6. Simulated Audio Capture and speech matched lookup triggers
  const triggerVoiceInput = () => {
    setVoiceListening(true);
    setVoiceMatchedText('');
    
    logAction(
      'VOICE_TRIGGER',
      'Voice input simulated capturing stream activated. Listening to microphone...',
      'تم تنشيط رصد البيانات الصوتية ومحاكاة دفق الميكروفون المباشر...',
      'info'
    );

    setTimeout(() => {
      // Randomly suggest realistic keywords
      const voiceSearches = [
        { en: 'Sony Headphones', ar: 'سوني WH-1000XM5' },
        { en: 'iPhone 15', ar: 'ايفون 15' },
        { en: 'Espresso', ar: 'إسبريسو' },
        { en: 'Nike Air', ar: 'حذاء نايكي' },
        { en: 'HEPA HEPA HEPA', ar: 'منقي هواء' }
      ];
      const selected = voiceSearches[Math.floor(Math.random() * voiceSearches.length)];
      const searchWord = isRtl ? selected.ar : selected.en;
      
      setVoiceMatchedText(searchWord);
      
      setTimeout(() => {
        setSearchQuery(searchWord);
        setVoiceListening(false);
        logAction(
          'VOICE_SEARCH',
          `Automated Speech capture completed. Word match result: "${searchWord}"`,
          `كتملت محاكاة الالتقاط البشري للصوت العابر. نتيجة المطابقة: "${searchWord}"`,
          'success'
        );
      }, 800);
    }, 1800);
  };

  // 6.5 Visual Search Scanning & matching logic
  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const resultUrl = reader.result as string;
        setScannedImage(resultUrl);
        // Find matching keywords
        const keyword = isRtl ? 'ايفون' : 'iPhone';
        triggerVisualSearchScan(keyword, resultUrl);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerVisualSearchScan = (matchedText: string, customImage?: string) => {
    setScanningState('uploading');
    setScannedMatchResult(matchedText);
    if (customImage) {
      setScannedImage(customImage);
    }
    
    // Simulate uploading stage
    setTimeout(() => {
      setScanningState('scanning');
      
      // Simulate scanning stage
      setTimeout(() => {
        setScanningState('success');
        logAction(
          'VISUAL_SEARCH',
          `Visual search scan completed. Detected label match: "${matchedText}"`,
          `اكتمل البحث المرئي الذكي. النتيجة المطابقة: "${matchedText}"`,
          'success'
        );
      }, 2000);
    }, 1000);
  };

  // 7. Interactive toggles: Add/Remove price drop alarms
  const handleTogglePriceAlert = (productId: string) => {
    const targetProduct = MOCK_PRODUCTS.find(p => p.id === productId);
    if (!targetProduct) return;

    const existingIndex = priceAlerts.findIndex(a => a.productId === productId);
    if (existingIndex > -1) {
      // Delete existing alert
      const updated = [...priceAlerts];
      updated.splice(existingIndex, 1);
      setPriceAlerts(updated);
      logAction(
        'PRICE_ALERT_DEL',
        `Unsubscribed click alert drop monitor trigger for "${targetProduct.titleEn}"`,
        `تم إلغاء الاشتراك في تتبع انخفاض سعر منتج "${targetProduct.titleAr}"`,
        'warning'
      );
    } else {
      // Calculate cheapest value
      const cheapestUSD = Math.min(...targetProduct.platforms.map(p => p.basePriceUSD));
      const targetAlertPrice = Math.round(cheapestUSD * 0.95); // Alert targets 5% drop below current cheapest price
      
      const newAlert: PriceAlert = {
        id: `alert-${productId}-${new Date().getTime()}`,
        productId,
        productTitleEn: targetProduct.titleEn,
        productTitleAr: targetProduct.titleAr,
        targetPriceUSD: targetAlertPrice,
        currentPriceUSD: cheapestUSD,
        currency: currency,
        createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      };
      
      setPriceAlerts(prev => [...prev, newAlert]);
      logAction(
        'PRICE_ALERT_ADD',
        `Subscribed to 5% price reduction alert for "${targetProduct.titleEn}". Target alert threshold set to $${targetAlertPrice}`,
        `تم تفعيل جرس الاشتراك لتنبيه انخفاض سعر "${targetProduct.titleAr}" بنسبة 5٪. السعر المستهدف: $${targetAlertPrice}`,
        'success'
      );
    }
  };

  // 8. Integration controllers callbacks
  const handleToggleIntegration = (id: string) => {
    setIntegrations(prev => prev.map(int => {
      if (int.id === id) {
        const nextStatus = int.status === 'connected' ? 'disconnected' : 'connected';
        return {
          ...int,
          status: nextStatus,
          lastSync: nextStatus === 'connected' ? new Date().toISOString().replace('T', ' ').substring(0, 16) : int.lastSync
        };
      }
      return int;
    }));
  };

  const handleSyncIntegration = (id: string) => {
    setIntegrations(prev => prev.map(int => {
      if (int.id === id) {
        logAction(
          'API_SYNC_TRIGGER',
          `Forced real-time data synchronization for external service: ${int.name}`,
          `تم إرسال حزم البيانات الخصوصية ومزامنة الخدمة مجمعاً لـ: ${int.name}`,
          'success'
        );
        return {
          ...int,
          lastSync: new Date().toISOString().replace('T', ' ').substring(0, 16),
          syncCount: int.syncCount + Math.floor(Math.random() * 25) + 5
        };
      }
      return int;
    }));
  };

  // 9. Automated Backups simulation records trigger
  const handleTriggerBackup = () => {
    const timestamp = new Date().toISOString().replace('T', ' ').substring(0, 16);
    const id = `b-${backupsHistory.length + 1}`;
    const formattedDate = timestamp.replace(/[- :]/g, '');
    const fileName = `smartshop_cloud_archive_${formattedDate}.bin`;
    const size = `${(Math.random() * 80 + 280).toFixed(1)} KB`;

    const newBackup: BackupHistoryItem = {
      id,
      timestamp,
      fileName,
      size,
      status: 'success'
    };

    setBackupsHistory(prev => [newBackup, ...prev]);
  };

  // 10. Register affiliate retail platform click conversion events
  const handleRegisterConversion = (storeName: string, savingsUSD: number) => {
    setAnalytics(prev => {
      // update click count on the selected store
      const updatedStoreCount = { ...prev.byStore };
      updatedStoreCount[storeName] = (updatedStoreCount[storeName] || 0) + 1;

      return {
        ...prev,
        totalClicks: prev.totalClicks + 1,
        estimatedSavingsUSD: prev.estimatedSavingsUSD + Math.max(savingsUSD, 10),
        byStore: updatedStoreCount
      };
    });
  };

  return (
    <div className={`min-h-screen pb-24 transition-colors duration-300 ${darkMode ? 'dark bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`} id="applet-main-container">
      
      {/* Premium Top Navigation Brand Header - border and background color frame removed as requested */}
      <header className="sticky top-0 z-40 transition-all" dir="ltr">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Back button or Profile button (now on the Left) */}
          <div className="flex items-center gap-3">
            {activeTab === 'account' && settingsActiveOpt !== null ? (
              <button
                onClick={() => setSettingsActiveOpt(null)}
                className="text-2xl transition-all cursor-pointer hover:scale-110 active:scale-90 bg-transparent border-0 p-1 text-slate-800 dark:text-slate-100"
                title={isRtl ? 'رجوع' : 'Back'}
              >
                {isRtl ? '→' : '←'}
              </button>
            ) : activeTab !== 'shopping' ? (
              <button
                onClick={() => {
                  setActiveTab('shopping');
                  setSettingsActiveOpt(null);
                }}
                className="text-2xl transition-all cursor-pointer hover:scale-110 active:scale-90 bg-transparent border-0 p-1 text-slate-800 dark:text-slate-100"
                title={isRtl ? 'الرجوع للرئيسية' : 'Back to Home'}
              >
                {isRtl ? '→' : '←'}
              </button>
            ) : (
              /* Beautiful user profile shortcut */
              <button
                onClick={() => {
                  setActiveTab('account');
                  setSettingsActiveOpt('profile');
                }}
                className="flex items-center gap-2 hover:opacity-95 transition-all cursor-pointer group p-1 sm:p-1.5 rounded-xl border border-slate-200/40 dark:border-slate-800/60 bg-white/40 dark:bg-[#0c152b]/40 backdrop-blur-md shadow-xs"
                title={isRtl ? 'الملف الشخصي' : 'Profile'}
                id="top-header-profile-btn"
              >
                <img 
                  src={userProfile.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?top[]=hijab&hatColor=262626&clothingColor=262626&backgroundColor=ffd5e5&mouth[]=smile&eyes[]=happy&seed=Sarah'} 
                  alt="Profile Avatar" 
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover ring-2 ring-brand/20 dark:ring-gold/30"
                  referrerPolicy="no-referrer"
                />
                <span className="hidden sm:inline-block text-xs font-black text-slate-700 dark:text-slate-300 px-1 group-hover:text-brand dark:group-hover:text-gold transition-colors">
                  {isRtl ? 'الملف الشخصي' : 'Profile'}
                </span>
              </button>
            )}
          </div>

          {/* Settings Button (now on the Right) */}
          {activeTab !== 'assistant' ? (
            <button
              onClick={() => setActiveTab('account')}
              className="text-slate-700 dark:text-slate-300 transition-all cursor-pointer hover:scale-110 active:scale-125 p-2 bg-transparent border-0 rounded-full hover:bg-transparent dark:hover:bg-transparent"
              title={isRtl ? 'الإعدادات والملف الشخصي' : 'Settings & Profile'}
              id="top-header-settings-btn"
            >
              <Settings className="w-5 h-5 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 transition-colors" />
            </button>
          ) : (
            <div className="w-9 h-9" />
          )}

        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-6 sm:pt-4 sm:pb-8">
        <AnimatePresence mode="wait">
          
          {/* Dashboard Route Container */}
          {activeTab === 'shopping' && (
            <motion.div
              key="shopping"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
              id="tab-shopping-view"
            >
              {/* Luxurious Search and Filter Station */}
              <div className="space-y-4" id="modern-search-panel">
                {/* 1. Elegant minimalist Search Bar Row (at the top with search & voice command) */}
                <div className="bg-[#f0f9ff]/95 dark:bg-[#0c203b]/95 backdrop-blur-md border border-sky-150/50 dark:border-sky-900/35 p-2 rounded-xl shadow-sm flex flex-col sm:flex-row items-center gap-2 max-w-xl mx-auto w-full" id="main-top-search-bar">
                  <div className="relative w-full flex-grow flex items-center">
                    <Search className="absolute right-3 w-4 h-4 text-red-600 dark:text-red-500" />
                    <input
                      type="text"
                      className="w-full py-2 pl-20 pr-10 rounded-lg bg-slate-50 dark:bg-slate-950/65 border border-slate-200 dark:border-slate-800 text-xs focus:outline-none focus:ring-2 focus:ring-brand font-medium text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 transition-all shadow-inner"
                      placeholder={dict.searchPlaceholder}
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      id="search-query-bar"
                    />
                    
                    {/* Action buttons (Microphone & Camera) on the left inside the bar */}
                    <div className="absolute left-3 flex items-center gap-1.5" id="search-action-buttons">
                      {/* Microphone action */}
                      <button
                        onClick={triggerVoiceInput}
                        className="p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-brand dark:hover:text-gold transition-all flex items-center justify-center cursor-pointer"
                        title={dict.voicePrompt}
                        id="voice-mic-launcher"
                      >
                        <Mic className={`w-4 h-4 ${voiceListening ? 'animate-bounce text-brand dark:text-gold' : 'text-slate-400 dark:text-slate-500'}`} />
                      </button>

                      {/* Visual Search button */}
                      <button
                        onClick={() => {
                          setVisualSearchActive(true);
                          setScanningState('idle');
                          setScannedImage(null);
                          setScannedMatchResult(null);
                        }}
                        className="p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-brand dark:hover:text-gold transition-all flex items-center justify-center cursor-pointer"
                        title={isRtl ? 'البحث المرئي عن المنتجات' : 'Visual Product Search'}
                        id="visual-search-launcher"
                      >
                        <Camera className="w-4 h-4 text-slate-400 dark:text-slate-500 hover:text-brand dark:hover:text-gold" />
                      </button>
                    </div>
                  </div>

                  {searchQuery !== '' && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="w-full sm:w-auto px-4 py-2 text-[11px] bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-750 text-slate-600 dark:text-slate-350 rounded-lg font-bold cursor-pointer transition-all active:scale-95 whitespace-nowrap"
                    >
                      {isRtl ? 'إعادة تعيين' : 'Clear Search'}
                    </button>
                  )}
                </div>

                {/* 2. Under the bar: Categories represented as miniature cards with image and name */}
                <div className="bg-sky-50/60 dark:bg-[#0e2240]/30 border border-sky-100/40 dark:border-sky-900/15 p-5 rounded-2xl shadow-xs" id="miniature-categories-explorer">

                  <div className="flex gap-4 md:gap-6 overflow-x-auto pb-2 scrollbar-none justify-start md:justify-center">
                    {CATEGORIES_LIST.map((catItem) => {
                      const isActive = selectedCategory === catItem.id;
                      const IconElement = catItem.icon;
                      const categoryName = isRtl ? catItem.nameAr : catItem.nameEn;
                      
                      return (
                        <button
                          key={catItem.id}
                          onClick={() => {
                            setSelectedCategory(catItem.id);
                            logAction(
                              'CATEGORY_FILTER',
                              `Filtered shopping catalog by category: "${catItem.id}"`,
                              `تم تصفية العروض المتاحة للفئة: "${categoryName}"`,
                              'info'
                            );
                          }}
                          className="flex flex-col items-center gap-2 group focus:outline-none cursor-pointer flex-shrink-0"
                          id={`category-filter-btn-${catItem.id}`}
                        >
                          {/* Circle Photo */}
                          <div className={`relative w-14 h-14 sm:w-16 sm:h-16 rounded-full flex-shrink-0 transition-all duration-300 ${
                            isActive 
                              ? 'ring-4 ring-brand ring-offset-2 dark:ring-gold dark:ring-offset-slate-950 scale-105 shadow-md shadow-brand/20' 
                              : 'hover:scale-105 border border-slate-200 dark:border-slate-800/80'
                          } overflow-hidden`}>
                            <img 
                              src={catItem.image} 
                              alt={categoryName}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            {/* Dark shadow overlay */}
                            <div className={`absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-900/10 to-transparent transition-opacity ${
                              isActive ? 'opacity-40' : 'opacity-30 group-hover:opacity-20'
                            }`} />
                            
                            {/* Round mini icon badge floating */}
                            <div className={`absolute bottom-0 right-0 w-5 h-5 rounded-full ${
                              isActive ? 'bg-brand text-white' : 'bg-slate-900/80 text-slate-300'
                            } flex items-center justify-center shadow-xs border border-white/20`}>
                              <IconElement className="w-2.5 h-2.5" />
                            </div>
                          </div>
                          
                          {/* Label name */}
                          <span className={`text-[10px] sm:text-xs font-bold transition-all duration-200 ${
                            isActive 
                              ? 'text-brand dark:text-gold font-extrabold scale-102 underline decoration-2 underline-offset-4' 
                              : 'text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-slate-100'
                          }`}>
                            {categoryName}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Dynamic Products Grid mapping layout */}
              {filteredProducts.length === 0 ? (
                <div className="py-20 text-center text-slate-400 max-w-sm mx-auto" id="no-products-fall">
                  <AlertCircle className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                  <h4 className="font-extrabold text-slate-800 dark:text-slate-250 text-sm uppercase">
                    {isRtl ? 'لا توجد مقارنات متاحة' : 'No retail matches compiled'}
                  </h4>
                  <p className="text-xs leading-relaxed mt-1">
                    {isRtl ? 'لا يمكننا العثور على أي منتج يطابق عبارة البحث الحالية. يرجى تجربة كلمات أخرى أو استخدام أيقونة الميكروفون المساعد.' : 'We couldn\'t discover comparisons for this query in our verified indexes. Try terms like "iPhone", "Soni", "Espresso", "Chair", "HEPA".'}
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6" id="shopping-catalog-grid">
                  {filteredProducts.map((p) => (
                    <ProductCard
                      key={p.id}
                      product={p}
                      lang={lang}
                      currency={currency}
                      isAlertActive={priceAlerts.some(alert => alert.productId === p.id)}
                      onToggleAlert={handleTogglePriceAlert}
                      onViewDetails={(prod) => {
                        setSelectedProduct(prod);
                        setActiveTab('product-detail');
                        logAction(
                          'VIEW_PRODUCT',
                          `Navigated to detailed product page for "${prod.titleEn}"`,
                          `تم فتح صفحة تفاصيل منتج "${prod.titleAr}" المخصصة للمقارنة السعرية.`,
                          'info'
                        );
                      }}
                      onAddToCart={handleAddToCart}
                    />
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* AI Shopping Assistant Route */}
          {activeTab === 'assistant' && (
            <motion.div
              key="assistant"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              id="tab-assistant-view"
            >
              <AssistantScreen
                lang={lang}
                currency={currency}
                onAddToCart={handleAddToCart}
                onLogAction={logAction}
              />
            </motion.div>
          )}

          {/* Affiliates & Global Marketing Partners (الشراكات والمنصات العالمية) */}
          {activeTab === 'partners' && (
            <motion.div
              key="partners"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              id="tab-partners-view"
            >
              <PartnersScreen lang={lang} />
            </motion.div>
          )}

          {/* Consolidated My Account (حسابي) Route */}
          {(activeTab === 'account' || activeTab === 'favorites') && (
            <motion.div
              key="account"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              id="tab-account-view"
            >
              <MyAccountScreen
                lang={lang}
                currency={currency}
                countryCode={activeCountryCode}
                profile={userProfile}
                priceAlerts={priceAlerts}
                darkMode={darkMode}
                onToggleDarkMode={() => setDarkMode(!darkMode)}
                onUpdateProfile={setUserProfile}
                onUpdateLang={setLang}
                onUpdateCountryDetail={(code, curr) => {
                  setActiveCountryCode(code);
                  setCurrency(curr);
                }}
                onDeleteAlert={(alertId) => {
                  setPriceAlerts(prev => prev.filter(a => a.id !== alertId));
                }}
                onLogAction={logAction}

                // admin props
                activeRole={activeRole}
                onChangeRole={setActiveRole}
                activityLogs={activityLogs}
                onClearLogs={() => setActivityLogs([])}
                analytics={analytics}
                integrations={integrations}
                onToggleIntegration={handleToggleIntegration}
                onSyncIntegration={handleSyncIntegration}
                backupsHistory={backupsHistory}
                onTriggerBackup={handleTriggerBackup}
                initialActiveOpt={activeTab === 'favorites' ? 'favorites' : null}
                activeOpt={settingsActiveOpt}
                setActiveOpt={setSettingsActiveOpt}
              />
            </motion.div>
          )}

          {/* Product Detail Page View Route */}
          {activeTab === 'product-detail' && selectedProduct && (
            <motion.div
              key="product-detail"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.15 }}
              id="tab-detail-view"
            >
              <ProductDetailScreen
                product={selectedProduct}
                allProducts={MOCK_PRODUCTS}
                lang={lang}
                currency={currency}
                isAlertActive={priceAlerts.some(alert => alert.productId === selectedProduct.id)}
                onToggleAlert={handleTogglePriceAlert}
                onBack={() => {
                  setActiveTab('shopping');
                  setSelectedProduct(null);
                }}
                onAddToCart={handleAddToCart}
                onLogAction={logAction}
                onRegisterConversion={handleRegisterConversion}
                onViewProduct={(prod) => {
                  setSelectedProduct(prod);
                  logAction(
                    'VIEW_PRODUCT',
                    `Navigated to detailed product page for "${prod.titleEn}"`,
                    `تم فتح صفحة تفاصيل منتج "${prod.titleAr}" المخصصة للمقارنة السعرية.`,
                    'info'
                  );
                }}
              />
            </motion.div>
          )}

          {/* My Cart View Route */}
          {activeTab === 'cart' && (
            <motion.div
              key="cart"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              id="tab-cart-view"
            >
              <MyCartScreen
                cartItems={cartItems}
                lang={lang}
                currency={currency}
                onUpdateQuantity={handleUpdateCartQuantity}
                onRemoveItem={handleRemoveCartItem}
                onClearCart={handleClearCart}
                onLogAction={logAction}
                onRegisterConversion={handleRegisterConversion}
                onContinueShopping={() => setActiveTab('shopping')}
              />
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Dynamic elegant bottom navigation bar */}
      <BottomNav
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        lang={lang}
        cartCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)}
        alertsCount={priceAlerts.length}
        activeRole={activeRole}
      />

      {/* Pulsing Capture Overlay for Micro Listening */}
      <AnimatePresence>
        {voiceListening && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/90 z-50 flex flex-col items-center justify-center p-8 text-center"
            id="voice-mic-listening-dialog"
          >
            <div className="flex items-center justify-center gap-1.5 h-16 mb-6">
              <span className="w-2.5 h-6 rounded-full bg-teal-400 animate-bounce" style={{ animationDelay: '0s' }} />
              <span className="w-2.5 h-10 rounded-full bg-teal-400 animate-bounce" style={{ animationDelay: '0.15s' }} />
              <span className="w-2.5 h-16 rounded-full bg-teal-500 animate-bounce" style={{ animationDelay: '0.3s' }} />
              <span className="w-2.5 h-8 rounded-full bg-teal-400 animate-bounce" style={{ animationDelay: '0.45s' }} />
              <span className="w-2.5 h-5 rounded-full bg-teal-300 animate-bounce" style={{ animationDelay: '0.6s' }} />
            </div>

            <Volume2 className="w-12 h-12 text-teal-400 animate-pulse mb-4" />
            <h3 className="text-xl font-extrabold text-white uppercase tracking-wider mb-2">
              {isRtl ? 'جاري الاستماع لصوتك...' : 'Listening... Speech Parsing active'}
            </h3>
            <p className="text-xs text-slate-400 max-w-sm leading-relaxed mb-6">
              {dict.voicePrompt}
            </p>

            <AnimatePresence>
              {voiceMatchedText && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-teal-500/10 border border-teal-500/30 px-5 py-3 rounded-2xl flex items-center gap-2 max-w-xs mx-auto text-teal-300 text-sm font-bold font-mono shadow animate-pulse"
                >
                  <Sparkles className="w-4 h-4 text-yellow-300" />
                  <span>{isRtl ? 'تم الرصد:' : 'Matched:'} "{voiceMatchedText}"</span>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Visual Search Modal */}
      <AnimatePresence>
        {visualSearchActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4"
            id="visual-search-modal"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col relative"
            >
              {/* Header */}
              <div className="p-5 border-b border-slate-200/50 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <h3 className="text-base font-black text-slate-800 dark:text-slate-200 flex items-center gap-2">
                    <Camera className="w-5 h-5 text-brand dark:text-gold" />
                    <span>{isRtl ? 'البحث المرئي عن المنتجات' : 'Visual Product Search'}</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {isRtl ? 'ابحث عن أي منتج بمجرد رفع صورته أو تصفح النماذج' : 'Search for any product by uploading its image or choosing a sample'}
                  </p>
                </div>
                <button
                  onClick={() => setVisualSearchActive(false)}
                  className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer transition-colors"
                >
                  ✕
                </button>
              </div>

              {/* Body */}
              <div className="p-6 overflow-y-auto max-h-[70vh]">
                {scanningState === 'idle' && (
                  <div className="space-y-6">
                    {/* Drag & Drop simulated box */}
                    <label 
                      className="border-2 border-dashed border-slate-200 dark:border-slate-800 hover:border-brand dark:hover:border-gold p-8 rounded-2xl flex flex-col items-center justify-center gap-3 cursor-pointer group bg-slate-50/50 dark:bg-slate-950/20 hover:bg-white dark:hover:bg-slate-950/40 transition-all text-center"
                      id="visual-search-upload-dropzone"
                    >
                      <input 
                        type="file" 
                        accept="image/*" 
                        onChange={handleFileUpload} 
                        className="hidden" 
                      />
                      <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 dark:text-slate-400 group-hover:text-brand dark:group-hover:text-gold transition-colors duration-200 shadow-xs">
                        <UploadCloud className="w-6 h-6 animate-pulse" />
                      </div>
                      <div>
                        <p className="text-xs font-black text-slate-700 dark:text-slate-350">
                          {isRtl ? 'اسحب صورتك هنا، أو اضغط للتصفح' : 'Drag & drop image here, or browse files'}
                        </p>
                        <p className="text-[10px] text-slate-400 mt-1">
                          {isRtl ? 'يدعم الصور من نوع JPG, PNG, WebP' : 'Supports JPG, PNG, WebP image formats'}
                        </p>
                      </div>
                    </label>

                    {/* Or select samples */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-black text-slate-700 dark:text-slate-400 uppercase tracking-wider">
                        {isRtl ? 'أو جرب البحث بأحد النماذج الذكية:' : 'Or test with an AI product sample:'}
                      </h4>
                      
                      <div className="grid grid-cols-3 gap-3">
                        {[
                          { 
                            id: 'p1', 
                            labelAr: 'ايفون', 
                            labelEn: 'iPhone', 
                            img: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&q=80&w=180' 
                          },
                          { 
                            id: 'p2', 
                            labelAr: 'سماعات سوني', 
                            labelEn: 'Sony', 
                            img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=180' 
                          },
                          { 
                            id: 'p3', 
                            labelAr: 'شاشة سامسونج', 
                            labelEn: 'Samsung Odyssey', 
                            img: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=180' 
                          }
                        ].map((sample) => (
                          <button
                            key={sample.id}
                            onClick={() => triggerVisualSearchScan(isRtl ? sample.labelAr : sample.labelEn, sample.img)}
                            className="group flex flex-col bg-slate-50 dark:bg-slate-950/40 p-2 rounded-xl border border-slate-200/60 dark:border-slate-800/60 hover:border-brand dark:hover:border-gold transition-all text-center cursor-pointer overflow-hidden shadow-xs hover:shadow-md"
                          >
                            <div className="w-full h-16 rounded-lg overflow-hidden bg-slate-100 dark:bg-slate-950 relative mb-2">
                              <img 
                                src={sample.img} 
                                alt={sample.labelEn} 
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                referrerPolicy="no-referrer"
                              />
                            </div>
                            <span className="text-[10px] font-bold text-slate-600 dark:text-slate-400 group-hover:text-brand dark:group-hover:text-gold line-clamp-1 transition-colors">
                              {isRtl ? sample.labelAr : sample.labelEn}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {scanningState === 'uploading' && (
                  <div className="flex flex-col items-center justify-center py-10 space-y-4">
                    <RefreshCw className="w-8 h-8 text-brand dark:text-gold animate-spin" />
                    <div className="text-center space-y-1">
                      <p className="text-xs font-black text-slate-700 dark:text-slate-350">
                        {isRtl ? 'جاري رفع وتجهيز الصورة...' : 'Uploading and preparing image...'}
                      </p>
                      <p className="text-[10px] text-slate-400">
                        {isRtl ? 'تطبيق الذكاء الاصطناعي ومعالجة القياسات...' : 'Applying AI presets and calculating vectors...'}
                      </p>
                    </div>
                  </div>
                )}

                {scanningState === 'scanning' && (
                  <div className="space-y-6">
                    <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-900/10 flex items-center justify-center">
                      {scannedImage && (
                        <img 
                          src={scannedImage} 
                          alt="Scanning Source" 
                          className="w-full h-full object-cover filter brightness-90"
                          referrerPolicy="no-referrer"
                        />
                      )}
                      
                      {/* Scanning Laser Beam */}
                      <motion.div 
                        animate={{ 
                          top: ['0%', '100%', '0%'] 
                        }}
                        transition={{ 
                          duration: 2.2, 
                          repeat: Infinity, 
                          ease: 'easeInOut' 
                        }}
                        className="absolute left-0 right-0 h-1 bg-emerald-500/80 shadow-[0_0_15px_#10b981] z-10"
                      />

                      {/* Cool Bounding Box simulation */}
                      <div className="absolute top-1/4 left-1/4 right-1/4 bottom-1/4 border-2 border-emerald-400/80 rounded-xl bg-emerald-500/5 z-20 flex flex-col justify-between p-2 animate-pulse">
                        <div className="flex justify-between">
                          <span className="w-3 h-3 border-t-2 border-l-2 border-emerald-400 -mt-2 -ml-2" />
                          <span className="w-3 h-3 border-t-2 border-r-2 border-emerald-400 -mt-2 -mr-2" />
                        </div>
                        <div className="text-center">
                          <span className="inline-block bg-emerald-500 text-white text-[8px] font-mono px-1.5 py-0.5 rounded-sm shadow-xs uppercase tracking-wider">
                            {isRtl ? 'تم تحديد الكائن: 98% ثقة' : 'Object Detected: 98% Conf'}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="w-3 h-3 border-b-2 border-l-2 border-emerald-400 -mb-2 -ml-2" />
                          <span className="w-3 h-3 border-b-2 border-r-2 border-emerald-400 -mb-2 -mr-2" />
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-slate-50 dark:bg-slate-950/40 p-4 rounded-xl border border-slate-200/50 dark:border-slate-800">
                      <p className="text-[10px] text-slate-400 text-center uppercase tracking-wider font-mono animate-pulse">
                        [ {isRtl ? 'جاري تحليل معالم الموديل واستخلاص موجهات الألوان والملامح' : 'Extracting visual signatures and comparative vectors'} ]
                      </p>
                    </div>
                  </div>
                )}

                {scanningState === 'success' && (
                  <div className="space-y-6">
                    <div className="flex items-center gap-4 bg-slate-50 dark:bg-slate-950/40 p-4 rounded-2xl border border-slate-200/60 dark:border-slate-800/60">
                      {scannedImage && (
                        <div className="w-20 h-20 rounded-xl overflow-hidden bg-slate-100 flex-shrink-0 relative border border-slate-200 dark:border-slate-800 border-solid">
                          <img 
                            src={scannedImage} 
                            alt="Scanned product" 
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      )}
                      
                      <div className="space-y-2">
                        <div className="inline-flex items-center gap-1.5 bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 px-2.5 py-0.5 rounded-md text-[10px] font-black">
                          <Sparkles className="w-3 h-3 text-emerald-500" />
                          <span>{isRtl ? 'تمت المطابقة بنجاح' : 'High Confidence Match'}</span>
                        </div>
                        <h4 className="text-xs font-black text-slate-800 dark:text-slate-200">
                          {isRtl ? `تم التعرف على منتجات: ${scannedMatchResult}` : `Detected keyword: "${scannedMatchResult}"`}
                        </h4>
                        <p className="text-[10px] text-slate-400">
                          {isRtl ? 'منتجاتنا مطابقة تماماً للمواصفات وقمنا بمقارنة الأسعار من عدة متاجر' : 'We found matching products in the comparative catalog.'}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <button
                        onClick={() => {
                          if (scannedMatchResult) {
                            setSearchQuery(scannedMatchResult);
                          }
                          setVisualSearchActive(false);
                        }}
                        className="flex-1 py-3 bg-brand dark:bg-gold hover:opacity-90 text-white dark:text-slate-950 rounded-xl font-bold text-xs cursor-pointer transition-all active:scale-95 text-center shadow-md flex items-center justify-center gap-1.5 border-none"
                      >
                        <Tag className="w-4 h-4" />
                        <span>{isRtl ? 'تطبيق البحث وعرض المنتجات' : 'Apply Search & Show Products'}</span>
                      </button>
                      
                      <button
                        onClick={() => {
                          setScanningState('idle');
                          setScannedImage(null);
                          setScannedMatchResult(null);
                        }}
                        className="py-3 px-4 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-755 text-slate-600 dark:text-slate-350 rounded-xl font-bold text-xs cursor-pointer transition-all active:scale-95 text-center border-none"
                      >
                        {isRtl ? 'إعادة' : 'Retry'}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
