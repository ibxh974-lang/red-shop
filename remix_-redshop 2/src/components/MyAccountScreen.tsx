import React, { useState, useEffect } from 'react';
import { 
  User, 
  Settings, 
  Shield, 
  Bell, 
  Check, 
  LayoutDashboard, 
  Globe, 
  HelpCircle, 
  Heart, 
  LogOut, 
  Trash2, 
  Send, 
  Lock, 
  Coins, 
  ShieldAlert,
  Moon,
  Sun,
  Laptop,
  ChevronDown,
  ChevronUp,
  MessageSquare,
  AlertTriangle,
  Camera,
  Upload,
  Award,
  CreditCard,
  Truck,
  Tag,
  ShoppingBag,
  Sliders
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Lang, Currency, UserProfile, PriceAlert, ActivityLog, SyncIntegration, BackupHistoryItem, AnalyticsSummary } from '../types';
import AnalyticsDashboard from './AnalyticsDashboard';
import { REGIONAL_DEFAULTS, CURRENCY_SYMBOLS, EXCHANGE_RATES } from '../data';

const saudiAvatar = new URL('../assets/images/saudi_avatar_black_agal_1781964358959.jpg', import.meta.url).href;
const saudiAvatarClose = new URL('../assets/images/saudi_avatar_close_1781964235252.jpg', import.meta.url).href;
const saudiAvatarEmoji = new URL('../assets/images/saudi_avatar_emoji_1781963942006.jpg', import.meta.url).href;
const saudiManProfile = new URL('../assets/images/saudi_man_profile_1781963805397.jpg', import.meta.url).href;
const saudiWomanAvatar = new URL('../assets/images/regenerated_image_1781992323777.png', import.meta.url).href;

const COUNTRY_FLAGS: Record<string, string> = {
  SA: '🇸🇦',
  AE: '🇦🇪',
  US: '🇺🇸',
  EU: '🇪🇺',
  UK: '🇬🇧'
};

interface MyAccountScreenProps {
  lang: Lang;
  currency: Currency;
  countryCode: string;
  profile: UserProfile;
  priceAlerts: PriceAlert[];
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onUpdateProfile: (p: UserProfile) => void;
  onUpdateLang: (l: Lang) => void;
  onUpdateCountryDetail: (countryCode: string, currency: Currency) => void;
  onDeleteAlert: (alertId: string) => void;
  onLogAction: (action: string, en: string, ar: string, status?: 'success' | 'warning' | 'info' | 'error') => void;

  // Admin props
  activeRole: string;
  onChangeRole: (role: string) => void;
  activityLogs: ActivityLog[];
  onClearLogs: () => void;
  analytics: AnalyticsSummary;
  integrations: SyncIntegration[];
  onToggleIntegration: (id: string) => void;
  onSyncIntegration: (id: string) => void;
  backupsHistory: BackupHistoryItem[];
  onTriggerBackup: () => void;
  initialActiveOpt?: 'profile' | 'support' | 'favorites' | 'privacy' | 'admin' | 'logout' | 'complaints' | null;
  activeOpt: 'profile' | 'support' | 'favorites' | 'privacy' | 'admin' | 'logout' | 'complaints' | null;
  setActiveOpt: (opt: 'profile' | 'support' | 'favorites' | 'privacy' | 'admin' | 'logout' | 'complaints' | null) => void;
}

export default function MyAccountScreen({
  lang,
  currency,
  countryCode,
  profile,
  priceAlerts,
  darkMode,
  onToggleDarkMode,
  onUpdateProfile,
  onUpdateLang,
  onUpdateCountryDetail,
  onDeleteAlert,
  onLogAction,

  activeRole,
  onChangeRole,
  activityLogs,
  onClearLogs,
  analytics,
  integrations,
  onToggleIntegration,
  onSyncIntegration,
  backupsHistory,
  onTriggerBackup,
  initialActiveOpt,
  activeOpt,
  setActiveOpt
}: MyAccountScreenProps) {
  const isRtl = lang === 'ar';
  const cleanDisplayName = (profile.name === 'ibxh974' || profile.name === 'المستخدم') ? (isRtl ? 'إبراهيم الخلوصي' : 'Ibrahim Al-Khalousi') : (profile.name || (isRtl ? 'إبراهيم الخلوصي' : 'Ibrahim Al-Khalousi'));
  const cleanInitials = (profile.name === 'ibxh974' || profile.name === 'المستخدم') ? 'IK' : (profile.name ? profile.name.substring(0, 2).toUpperCase() : 'IK');
  
  // Input states for profile
  const [profileName, setProfileName] = useState((profile.name === 'ibxh974' || profile.name === 'المستخدم') ? 'إبراهيم الخلوصي' : (profile.name || ''));
  const [profileEmail, setProfileEmail] = useState(profile.email === 'ibxh974@gmail.com' ? 'user@example.com' : (profile.email || ''));
  const [profileAvatar, setProfileAvatar] = useState(profile.avatar || '');
  const [showCouponsModal, setShowCouponsModal] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [showAvatarSelector, setShowAvatarSelector] = useState(false);

  // Technical Support states
  const [supportSubject, setSupportSubject] = useState('');
  const [supportMessage, setSupportMessage] = useState('');
  const [supportSuccess, setSupportSuccess] = useState(false);
  const [supportTickets, setSupportTickets] = useState([
    { id: 'IY-9021', subjectAr: 'مقارنات الشحن لدول الخليج', subjectEn: 'Gulf shipping matrix inquiries', date: '2026-06-16', status: 'resolved' },
    { id: 'IY-9452', subjectAr: 'استفسار عن أسعار الصرف التلقائية', subjectEn: 'Automatic FX exchange inquiry', date: '2026-06-18', status: 'open' }
  ]);

  // Complaints and Suggestions state
  interface Complaint {
    id: string;
    type: 'complaint' | 'suggestion';
    subject: string;
    text: string;
    senderName: string;
    senderEmail: string;
    date: string;
    status: 'pending' | 'reviewed' | 'resolved';
    adminReply?: string;
  }

  const [complaints, setComplaints] = useState<Complaint[]>(() => {
    const saved = localStorage.getItem('smartshop_complaints');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return [
      {
        id: 'CS-4819',
        type: 'suggestion',
        subject: 'إضافة خيار الدفع عن طريق مدى بالريال السعودي',
        text: 'أقترح إضافة خيار ربط مباشر بالدفع عبر مدى لسرعة إنهاء المقارنات والشراء التلقائي.',
        senderName: 'إبراهيم الخلوصي',
        senderEmail: 'ibxh974@gmail.com',
        date: '2026-06-19',
        status: 'reviewed',
        adminReply: 'شكرًا لاقتراحك، قمنا بجدولة إضافة بوابات مدى المحمية في الإصدار القادم للتطبيق المباشر.'
      },
      {
        id: 'CS-8302',
        type: 'complaint',
        subject: 'تأخر تحديث أسعار تذاكر الشحن في واجهة المشتريات',
        text: 'يواجه النظام تأخر ثواني في جلب العروض على الشحن لشركة DHL بالمقارنة مع الموقع الرسمي.',
        senderName: 'أبو فهد العتيبي',
        senderEmail: 'test@user.com',
        date: '2026-06-20',
        status: 'pending'
      }
    ];
  });

  // Keep localStorage in sync with complaints state
  useEffect(() => {
    localStorage.setItem('smartshop_complaints', JSON.stringify(complaints));
  }, [complaints]);

  // Complaints form input states
  const [complaintType, setComplaintType] = useState<'complaint' | 'suggestion'>('suggestion');
  const [complaintSubject, setComplaintSubject] = useState('');
  const [complaintText, setComplaintText] = useState('');
  const [complaintSenderName, setComplaintSenderName] = useState(cleanDisplayName);
  const [complaintSenderEmail, setComplaintSenderEmail] = useState(profileEmail || 'ibxh974@gmail.com');
  const [complaintSuccess, setComplaintSuccess] = useState(false);

  // Admin reply states
  const [replyText, setReplyText] = useState<Record<string, string>>({});

  const handleComplaintSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!complaintSubject || !complaintText) return;

    const newComplaint: Complaint = {
      id: `CS-${Math.floor(1000 + Math.random() * 9000)}`,
      type: complaintType,
      subject: complaintSubject,
      text: complaintText,
      senderName: complaintSenderName || cleanDisplayName,
      senderEmail: complaintSenderEmail || profileEmail,
      date: new Date().toISOString().split('T')[0],
      status: 'pending'
    };

    setComplaints([newComplaint, ...complaints]);
    setComplaintSuccess(true);
    setComplaintSubject('');
    setComplaintText('');

    onLogAction(
      'SUBMIT_COMPLAINT',
      `Submitted ${complaintType}: "${complaintSubject}"`,
      `تم إرسال ${complaintType === 'complaint' ? 'شكوى' : 'اقتراح'}: "${complaintSubject}" بنجاح وتصل للإدارة الآن`,
      'success'
    );

    setTimeout(() => setComplaintSuccess(false), 3000);
  };

  const handleAdminReplySubmit = (id: string) => {
    const text = replyText[id];
    if (!text) return;

    setComplaints(prev => prev.map(item => {
      if (item.id === id) {
        return {
          ...item,
          status: 'reviewed',
          adminReply: text
        };
      }
      return item;
    }));

    setReplyText(prev => ({ ...prev, [id]: '' }));
    onLogAction(
      'ADMIN_REPLY',
      `Replied to suggestion/complaint: ${id}`,
      `تم الرد على الشكوى/الاقتراح بموجب الرقم: ${id}`,
      'success'
    );
  };

  const handleUpdateComplaintStatus = (id: string, newStatus: 'pending' | 'reviewed' | 'resolved') => {
    setComplaints(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, status: newStatus };
      }
      return item;
    }));
    onLogAction(
      'STATUS_UPDATE',
      `Updated status of ${id} to ${newStatus}`,
      `تم تحديث حالة الشكوى/الاقتراح ${id} إلى: ${newStatus === 'resolved' ? 'تم الحل' : newStatus === 'reviewed' ? 'تمت المراجعة' : 'قيد الانتظار'}`,
      'info'
    );
  };

  const handleDeleteComplaint = (id: string) => {
    setComplaints(prev => prev.filter(item => item.id !== id));
    onLogAction(
      'DELETE_COMPLAINT',
      `Deleted suggestion/complaint: ${id}`,
      `تم حذف الشكوى/الاقتراح رقم: ${id}`,
      'warning'
    );
  };

  // Privacy Options states
  const [shareData, setShareData] = useState(true);
  const [essentialCookies, setEssentialCookies] = useState(true);
  const [localMode, setLocalMode] = useState(true);
  const [privacySuccess, setPrivacySuccess] = useState(false);

  // Sync states if profile prop changes
  useEffect(() => {
    setProfileName((profile.name === 'ibxh974' || profile.name === 'المستخدم') ? (isRtl ? 'إبراهيم الخلوصي' : 'Ibrahim Al-Khalousi') : (profile.name || ''));
    setProfileEmail(profile.email === 'ibxh974@gmail.com' ? 'user@example.com' : (profile.email || ''));
    setProfileAvatar(profile.avatar || '');
  }, [profile, isRtl]);

  const avatarPresets = [
    { id: 'saudi_shimag', nameAr: 'سعودي (شماغ أحمر)', nameEn: 'Saudi (Red Shimag)', url: saudiAvatar },
    { id: 'saudi_hijab_black', nameAr: 'سعودية (افتراضية - حجاب أسود عباية)', nameEn: 'Saudi Woman (Virtual - Black Hijab Abaya)', url: 'https://api.dicebear.com/7.x/avataaars/svg?top[]=hijab&hatColor=262626&clothingColor=262626&backgroundColor=ffd5e5&mouth[]=smile&eyes[]=happy&seed=Sarah' },
    { id: 'saudi_white_ghutra', nameAr: 'سعودي (غترة بيضاء)', nameEn: 'Saudi (White Ghutra)', url: saudiAvatarClose },
    { id: 'saudi_classic', nameAr: 'سعودي (كلاسيك)', nameEn: 'Saudi (Classic)', url: saudiAvatarEmoji },
    { id: 'saudi_distinguished', nameAr: 'سعودي (تمييز)', nameEn: 'Saudi (Distinguished)', url: saudiManProfile },
    { id: 'chinese_man', nameAr: 'رجل صيني (افتراضي - ثلاثي الأبعاد)', nameEn: 'Chinese Man (Virtual - 3D)', url: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Jack&backgroundColor=b6e3f4' },
    { id: 'chinese_woman', nameAr: 'امرأة صينية (افتراضية - ثلاثية الأبعاد)', nameEn: 'Chinese Woman (Virtual - 3D)', url: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Lily&backgroundColor=ffdfbf' },
    { id: 'euro_man', nameAr: 'رجل أوروبي (افتراضي - ثلاثي الأبعاد)', nameEn: 'European Man (Virtual - 3D)', url: 'https://api.dicebear.com/7.x/adventurer/svg?seed=George&backgroundColor=d1f4ff' },
    { id: 'euro_woman', nameAr: 'امرأة أوروبية (افتراضية - ثلاثية الأبعاد)', nameEn: 'European Woman (Virtual - 3D)', url: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Emma&backgroundColor=ffd5e5' },
    { id: 'black_man', nameAr: 'رجل أسمر (افتراضي - ثلاثي الأبعاد)', nameEn: 'Black Man (Virtual - 3D)', url: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Toby&backgroundColor=c0aede' },
    { id: 'black_woman', nameAr: 'امرأة سمراء (افتراضية - ثلاثية الأبعاد)', nameEn: 'Black Woman (Virtual - 3D)', url: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Zoe&backgroundColor=ffb8c6' }
  ];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert(isRtl ? 'حجم الصورة كبير جداً. يرجى اختيار صورة أقل من 2 ميغابايت.' : 'File is too large. Please choose an image smaller than 2MB.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setProfileAvatar(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle updates
  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({ name: profileName, email: profileEmail, avatar: profileAvatar });
    setSaveSuccess(true);
    onLogAction(
      'PROFILE_UPDATE',
      `Updated user profile: Name: "${profileName}", Email: "${profileEmail}"`,
      `تم تحديث بيانات الملف الشخصي: الاسم: "${profileName}"، البريد الرقمي: "${profileEmail}"`,
      'success'
    );
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  const handleSupportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!supportSubject || !supportMessage) return;

    const newTicket = {
      id: `IY-${Math.floor(1000 + Math.random() * 9000)}`,
      subjectAr: supportSubject,
      subjectEn: supportSubject,
      date: new Date().toISOString().split('T')[0],
      status: 'open' as const
    };

    setSupportTickets([newTicket, ...supportTickets]);
    setSupportSuccess(true);
    onLogAction(
      'SUPPORT_TICKET',
      `Opened support ticket: "${supportSubject}"`,
      `تم فتح تذكرة دعم فني جديدة برقم المتابعة: "${supportSubject}"`,
      'success'
    );

    setSupportSubject('');
    setSupportMessage('');
    setTimeout(() => setSupportSuccess(false), 3000);
  };

  const handleCountryChange = (targetCode: string) => {
    const config = REGIONAL_DEFAULTS[targetCode];
    if (config) {
      onUpdateCountryDetail(targetCode, config.currency);
      onLogAction(
        'CURRENCY_CHANGE',
        `Country parameters migrated to: ${config.nameEn} (Currency: ${config.currency})`,
        `تم تحويل تفضيلات المنطقة والعملة لبلدك إلى: ${config.nameAr} (${config.currency})`,
        'success'
      );
    }
  };

  const handlePrivacySave = () => {
    setPrivacySuccess(true);
    onLogAction(
      'PRIVACY_UPDATE',
      'Configured privacy parameters & analytic toggles.',
      'تم تحديث إعدادات الخصوصية وملفات الكوكيز بنجاح وتأمين السجل.',
      'success'
    );
    setTimeout(() => setPrivacySuccess(false), 2500);
  };

  const handleLogoutConfirm = () => {
    onUpdateProfile({ name: isRtl ? 'حساب زائر' : 'Guest Account', email: 'guest@iy.com', avatar: '' });
    setProfileName(isRtl ? 'حساب زائر' : 'Guest Account');
    setProfileEmail('guest@iy.com');
    setProfileAvatar('');
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 bg-transparent" id="my-account-container">
      
      {/* Luxurious Temu-Style Profile Card Wrapper */}
      <div className="w-full bg-gradient-to-br from-[#f0f9ff] to-[#e0f2fe]/60 dark:from-sky-950/40 dark:to-slate-900/80 border border-sky-100/80 dark:border-sky-900/30 rounded-3xl p-6 shadow-xs flex flex-col md:flex-row items-center justify-between gap-6" id="user-profile-header-right">
        
        {/* Profile Info Details section */}
        <div className={`flex flex-col sm:flex-row items-center gap-4 ${isRtl ? 'sm:flex-row-reverse text-right' : 'text-left'} w-full sm:w-auto`}>
          {/* User Photo (صورة المستخدم الإيموجي - مكبرة) - Click to trigger change preset */}
          <button 
            type="button"
            onClick={() => setShowAvatarSelector(!showAvatarSelector)}
            className="relative w-20 h-20 rounded-full border-3 border-amber-500/30 dark:border-gold/30 overflow-hidden bg-slate-100 dark:bg-slate-950 shadow-md group cursor-pointer hover:scale-105 active:scale-95 transition-all hover:border-amber-500 dark:hover:border-gold flex-shrink-0"
            title={isRtl ? 'تغيير الصورة الشخصية' : 'Change profile picture'}
          >
            <img 
              src={profile.avatar || saudiAvatar} 
              alt={cleanDisplayName}
              className="w-full h-full object-cover scale-[1.05] object-center transition-transform group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <Camera className="w-5 h-5 text-white" />
            </div>
          </button>

          {/* Texts of Profile detail */}
          <div className={`space-y-1 text-center ${isRtl ? 'sm:text-right' : 'sm:text-left'}`}>
            <div className="flex flex-col sm:flex-row items-center gap-1.5 justify-center sm:justify-start">
              <span className="text-lg sm:text-xl font-black text-slate-800 dark:text-slate-100 leading-tight">
                {cleanDisplayName}
              </span>
              <div className="inline-flex items-center gap-1 bg-amber-500/10 dark:bg-gold/10 border border-amber-500/20 dark:border-gold/20 text-amber-600 dark:text-gold px-2 py-0.5 rounded-full text-[10px] font-bold">
                <Award className="w-3.5 h-3.5 text-amber-600 dark:text-gold animate-bounce" />
                <span>{isRtl ? 'عضوية بلاتينية VIP' : 'Platinum VIP Member'}</span>
              </div>
            </div>

            <p className="text-[11px] text-slate-400 dark:text-slate-500 font-medium">
              {isRtl ? 'رقم العضوية الفريد:' : 'Unique Member ID:'} <span className="font-mono font-bold text-slate-500 dark:text-slate-400 select-all">IY-MEMBER-9748</span>
            </p>

            {/* Email */}
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {profileEmail || 'guest@iy.com'}
            </p>
          </div>
        </div>

        {/* Real-time stats row in banner box (Temu style stats) */}
        <div className="grid grid-cols-4 gap-2 sm:gap-4 bg-[#f0f9ff]/70 dark:bg-sky-950/20 border border-sky-100/50 dark:border-sky-900/25 p-4 rounded-2xl w-full md:w-auto text-center" id="temu-points-row">
          <div className="px-2 border-r border-slate-200/50 last:border-0 dark:border-slate-800">
            <span className="text-lg font-black text-amber-600 dark:text-gold block leading-none mb-1">5</span>
            <span className="text-[9px] text-slate-450 dark:text-slate-400 font-bold block whitespace-nowrap">{isRtl ? 'كوبونات فعالة' : 'Coupons'}</span>
          </div>
          <div className="px-2 border-r border-slate-200/50 last:border-0 dark:border-slate-800">
            <span className="text-lg font-black text-amber-600 dark:text-gold block leading-none mb-1">2.4k</span>
            <span className="text-[9px] text-slate-455 dark:text-slate-400 font-bold block whitespace-nowrap">{isRtl ? 'نقاط وهدايا' : 'Credits'}</span>
          </div>
          <div className="px-2 border-r border-slate-200/50 last:border-0 dark:border-slate-800">
            <span className="text-lg font-black text-amber-600 dark:text-gold block leading-none mb-1">{priceAlerts.length}</span>
            <span className="text-[9px] text-slate-455 dark:text-slate-400 font-bold block whitespace-nowrap">{isRtl ? 'أسعار مراقبة' : 'Alerting'}</span>
          </div>
          <div className="px-2 last:border-0">
            <span className="text-lg font-black text-emerald-500 block leading-none mb-1">{currency === 'USD' ? '$' : ''}38.5{currency !== 'USD' ? ` ${currency}` : ''}</span>
            <span className="text-[9px] text-slate-455 dark:text-slate-400 font-bold block whitespace-nowrap">{isRtl ? 'محفظة التوفير' : 'Savings'}</span>
          </div>
        </div>

        {/* 4. Real-time Avatar Presets Selection Panel */}
        <AnimatePresence>
          {showAvatarSelector && (
            <motion.div
              initial={{ opacity: 0, height: 0, scale: 0.95 }}
              animate={{ opacity: 1, height: 'auto', scale: 1 }}
              exit={{ opacity: 0, height: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-sm mt-1 mb-5 p-4 rounded-2xl border border-slate-200/60 dark:border-slate-800/80 bg-white dark:bg-[#0c152b]/60 backdrop-blur-xl shadow-lg overflow-hidden z-10"
              id="avatar-dropdown-selector"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-white/5 pb-2">
                  <span className="text-xs font-black text-slate-800 dark:text-slate-200">
                    {isRtl ? 'اختر صورتك الرمزية أو ارفع صورة' : 'Select Avatar or Upload Image'}
                  </span>
                  <button 
                    type="button" 
                    onClick={() => setShowAvatarSelector(false)}
                    className="text-[10px] font-bold text-amber-600 dark:text-gold hover:underline cursor-pointer"
                  >
                    {isRtl ? 'حفظ وإغلاق' : 'Save & Close'}
                  </button>
                </div>

                <div className="grid grid-cols-4 sm:grid-cols-5 gap-2" id="avatar-presets-grid">
                  {avatarPresets.map((preset) => {
                    const isSelected = (profile.avatar === preset.url) || (!profile.avatar && preset.id === 'saudi');
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => {
                          setProfileAvatar(preset.url);
                          onUpdateProfile({ ...profile, avatar: preset.url });
                          onLogAction(
                            'AVATAR_CHANGE',
                            `Updated profile avatar preset.`,
                            `تم تحديث الصورة الشخصية للرمز التعريفي بنجاح.`,
                            'success'
                          );
                        }}
                        title={isRtl ? preset.nameAr : preset.nameEn}
                        className={`relative p-1 rounded-xl border transition-all hover:scale-105 active:scale-95 flex items-center justify-center bg-slate-50 dark:bg-slate-900/40 cursor-pointer aspect-square ${
                          isSelected 
                            ? 'border-amber-500 ring-2 ring-amber-500/15 dark:border-gold dark:ring-gold/15' 
                            : 'border-slate-100 dark:border-slate-800 hover:border-slate-350 dark:hover:border-slate-700'
                        }`}
                      >
                        <img 
                          src={preset.url} 
                          alt={preset.nameEn} 
                          className="w-10 h-10 rounded-full object-cover pointer-events-none"
                          referrerPolicy="no-referrer"
                        />
                        {isSelected && (
                          <span className="absolute -top-1 -right-1 bg-amber-500 dark:bg-gold text-white dark:text-slate-950 rounded-full p-0.5 text-[8px] leading-none font-bold">
                            ✓
                          </span>
                        )}
                      </button>
                    );
                  })}

                  {/* Custom Upload Button */}
                  <label className="relative p-1 rounded-xl border border-dashed border-slate-350 dark:border-slate-700 hover:border-amber-500 dark:hover:border-gold bg-slate-50/50 dark:bg-slate-900/20 transition-all hover:scale-105 active:scale-95 flex flex-col items-center justify-center cursor-pointer aspect-square" id="custom-avatar-uploader-label">
                    <input 
                      type="file" 
                      accept="image/*" 
                      onChange={(e) => {
                        handleFileChange(e);
                        const file = e.target.files?.[0];
                        if (file && file.size <= 2 * 1024 * 1024) {
                          const reader = new FileReader();
                          reader.onloadend = () => {
                            if (typeof reader.result === 'string') {
                              onUpdateProfile({ ...profile, avatar: reader.result });
                              onLogAction(
                                'AVATAR_UPLOAD',
                                `Uploaded a custom avatar image.`,
                                `تم تحميل صورة مخصصة وتحديث الملف بنجاح.`,
                                'success'
                              );
                            }
                          };
                          reader.readAsDataURL(file);
                        }
                      }} 
                      className="hidden" 
                      id="custom-avatar-file-input"
                    />
                    <Upload className="w-5 h-5 text-slate-500 dark:text-slate-400" />
                  </label>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Temu-Style My Orders & Quotes Progress Row */}
      {activeOpt === null && (
        <div className="w-full bg-sky-50/90 dark:bg-[#0e2240]/40 border border-sky-100 dark:border-sky-900/30 rounded-3xl p-5 shadow-xs max-w-4xl mx-auto space-y-4" id="temu-orders-and-tracking">
          <div className={`flex items-center justify-between border-b border-slate-100 dark:border-slate-800/80 pb-2.5 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
            <span className="text-xs font-black text-slate-850 dark:text-slate-200">
              {isRtl ? 'طلباتي ومقارناتي النشطة' : 'My Orders & Active Quotes'}
            </span>
            <button 
              onClick={() => {
                onLogAction(
                  'ACCESS_HISTORY',
                  'User accessed full logs and purchase history matrix.',
                  'تم استعراض واجهة الأرشيف والعمليات المكتملة.',
                  'info'
                );
                alert(isRtl ? 'سجل العمليات فارغ حالياً للجلسة الآونة.' : 'No previous finalized purchases on this session.');
              }}
              className="text-[10px] text-amber-600 dark:text-gold font-bold hover:underline cursor-pointer border-none bg-transparent"
            >
              {isRtl ? 'عرض سجل العمليات الشامل' : 'View full history log'}
            </button>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {[
              { id: 'unpaid', labelEn: 'Unpaid Quote', labelAr: 'بانتظار الدفع', icon: CreditCard, count: 0, onClick: () => alert(isRtl ? 'لا توجد فواتير غير مدفوعة حالياً.' : 'No unpaid quotes currently.') },
              { id: 'favorites', labelEn: 'Favorites (Buy Later)', labelAr: 'المفضلة (للشراء لاحقاً)', icon: Heart, count: priceAlerts.length, onClick: () => setActiveOpt('favorites') },
              { id: 'shipped', labelEn: 'In Direct Route', labelAr: 'جاري الشحن السريع', icon: Truck, count: 1, onClick: () => alert(isRtl ? 'طلبك قيد الشحن المباشر عبر الشريك اللوجستي.' : 'Your parcel is in direct express transit via logistics partner.') },
              { id: 'matched', labelEn: 'Target Met', labelAr: 'صفقات متطابقة', icon: Tag, count: priceAlerts.length, onClick: () => setActiveOpt('favorites') }
            ].map((stage) => {
              const IconComp = stage.icon;
              return (
                <button 
                  type="button"
                  key={stage.id}
                  onClick={stage.onClick}
                  className="flex flex-col items-center justify-center p-3 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-950/40 border border-transparent hover:border-slate-200/50 dark:hover:border-slate-800/60 transition-all text-center relative cursor-pointer hover:scale-105 active:scale-95 bg-transparent border-none w-full"
                >
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 dark:bg-gold/10 text-amber-600 dark:text-gold flex items-center justify-center mb-2 shadow-xs border border-amber-500/15 mx-auto">
                    <IconComp className="w-5 h-5 text-amber-600 dark:text-gold animate-none" />
                  </div>
                  
                  {stage.count > 0 && (
                    <span className="absolute top-2 right-1/4 bg-red-500 text-white font-black text-[9px] rounded-full w-4 h-4 flex items-center justify-center border border-white dark:border-slate-950">
                      {stage.count}
                    </span>
                  )}
                  
                  <span className="text-[10px] font-bold text-slate-600 dark:text-slate-350">{isRtl ? stage.labelAr : stage.labelEn}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Custom Clean Navigation Grid for Options */}
      <AnimatePresence mode="wait">
        {activeOpt === null ? (
          <motion.div
            key="grid-menu"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-2 sm:grid-cols-3 gap-4 max-w-4xl mx-auto"
            id="settings-menu-grid"
          >
            {/* 1. User Profile Option (الملف الشخصي) */}
            <button
              onClick={() => setActiveOpt('profile')}
              className="flex flex-col items-center justify-center text-center p-6 min-h-[140px] bg-sky-50/80 dark:bg-[#0e2240]/40 border border-sky-100/80 dark:border-sky-900/30 shadow-sm hover:shadow-md hover:scale-[1.01] hover:border-amber-500/30 dark:hover:border-gold/30 transition-all duration-300 cursor-pointer rounded-2xl"
            >
              <User className="w-6 h-6 text-amber-600 dark:text-gold mb-2.5" />
              <span className="block text-xs font-black text-slate-800 dark:text-slate-100">
                {isRtl ? 'الملف الشخصي' : 'Profile'}
              </span>
            </button>

            {/* 2. Technical Support Option (المساعدة والدردشة) */}
            <button
              onClick={() => setActiveOpt('support')}
              className="flex flex-col items-center justify-center text-center p-6 min-h-[140px] bg-sky-50/60 dark:bg-[#0e2240]/20 border border-sky-100/60 dark:border-sky-900/20 shadow-sm hover:shadow-md hover:scale-[1.01] hover:border-amber-500/30 dark:hover:border-gold/30 transition-all duration-300 cursor-pointer rounded-2xl"
            >
              <HelpCircle className="w-6 h-6 text-amber-600 dark:text-gold mb-2.5" />
              <span className="block text-xs font-black text-slate-800 dark:text-slate-100">
                {isRtl ? 'المساعدة والدعم' : 'Help & Chat'}
              </span>
            </button>

            {/* 3. Favorites Option (مفضلتي) */}
            <button
              onClick={() => setActiveOpt('favorites')}
              className="flex flex-col items-center justify-center text-center p-6 min-h-[140px] bg-sky-50/80 dark:bg-[#0e2240]/40 border border-sky-100/80 dark:border-sky-900/30 shadow-sm hover:shadow-md hover:scale-[1.01] hover:border-amber-500/30 dark:hover:border-gold/30 transition-all duration-300 cursor-pointer rounded-2xl"
            >
              <Heart className="w-6 h-6 text-amber-600 dark:text-gold mb-2.5" />
              <span className="block text-xs font-black text-slate-800 dark:text-slate-100">
                {isRtl ? 'منبهات أسعاري' : 'Price Alerts'}
              </span>
            </button>

            {/* 4. Standalone Quick Theme Toggler Card */}
            <button
              type="button"
              onClick={() => {
                onToggleDarkMode();
                onLogAction(
                  'THEME_TOGGLE',
                  'Quick theme toggled from You dashboard grid',
                  'تم تغيير المظهر مباشرة من شبكة لوحة التحكم',
                  'info'
                );
              }}
              className="flex flex-col items-center justify-center text-center p-6 min-h-[140px] bg-sky-50/50 dark:bg-[#0e2240]/25 border border-sky-100/50 dark:border-sky-900/20 shadow-sm hover:shadow-md hover:scale-[1.01] hover:border-amber-500/35 dark:hover:border-gold/35 transition-all duration-300 cursor-pointer rounded-2xl"
            >
              {darkMode ? <Sun className="w-6 h-6 text-yellow-500 animate-pulse mb-2.5" /> : <Moon className="w-6 h-6 text-amber-600 dark:text-gold mb-2.5" />}
              <span className="block text-xs font-black text-slate-800 dark:text-slate-100">
                {isRtl ? (darkMode ? 'الوضع المضيء' : 'الوضع الداكن') : (darkMode ? 'Light Theme' : 'Dark Theme')}
              </span>
            </button>

            {/* 5. Standalone Coupons & Deals Card (Temu-style!) */}
            <button
              type="button"
              onClick={() => setShowCouponsModal(true)}
              className="flex flex-col items-center justify-center text-center p-6 min-h-[140px] bg-sky-50/70 dark:bg-[#0e2240]/35 border border-sky-100/70 dark:border-sky-900/25 shadow-sm hover:shadow-md hover:scale-[1.01] hover:border-amber-500/30 dark:hover:border-gold/30 transition-all duration-300 cursor-pointer rounded-2xl border-solid relative overflow-hidden group"
            >
              {/* Pulsing decoration */}
              <div className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-650 animate-ping" />
              <ShoppingBag className="w-6 h-6 text-red-600 dark:text-gold mb-2.5" />
              <span className="block text-xs font-black text-slate-800 dark:text-slate-100">
                {isRtl ? 'كوبونات وخصومات' : 'Coupons & Deals'}
              </span>
              <span className="inline-block bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-[8px] font-black px-1 rounded-sm mt-1">
                {isRtl ? '3 متوفرة' : '3 available'}
              </span>
            </button>

            {/* 6. Regional & Currency Quick-Link (الدولة واللغة) */}
            <button
              onClick={() => setActiveOpt('profile')}
              className="flex flex-col items-center justify-center text-center p-6 min-h-[140px] bg-sky-50/70 dark:bg-[#0e2240]/30 border border-sky-100/70 dark:border-sky-900/25 shadow-sm hover:shadow-md hover:scale-[1.01] hover:border-amber-500/30 dark:hover:border-gold/30 transition-all duration-300 cursor-pointer rounded-2xl"
            >
              <Globe className="w-6 h-6 text-amber-600 dark:text-gold mb-2.5" />
              <span className="block text-xs font-black text-slate-800 dark:text-slate-100">
                {isRtl ? 'اللغة والعملة والدولة' : 'Country & Currency'}
              </span>
              <span className="text-[9px] text-slate-400 font-mono mt-1 uppercase font-bold">{countryCode} • {currency}</span>
            </button>

            {/* 7. Complaints and Suggestions Option (الشكاوي والاقتراحات) */}
            <button
              onClick={() => setActiveOpt('complaints')}
              className="flex flex-col items-center justify-center text-center p-6 min-h-[140px] bg-sky-50/80 dark:bg-[#0e2240]/40 border border-sky-100/80 dark:border-sky-900/30 shadow-sm hover:shadow-md hover:scale-[1.01] hover:border-amber-500/30 dark:hover:border-gold/30 transition-all duration-300 cursor-pointer rounded-2xl"
              id="settings-complaints-btn"
            >
              <MessageSquare className="w-6 h-6 text-amber-600 dark:text-gold mb-2.5" />
              <span className="block text-xs font-black text-slate-800 dark:text-slate-100">
                {isRtl ? 'الشكاوى والاقتراحات' : 'Complaints & Feedback'}
              </span>
            </button>

            {/* 8. Privacy Option (الخصوصية والأمان) */}
            <button
              onClick={() => setActiveOpt('privacy')}
              className="flex flex-col items-center justify-center text-center p-6 min-h-[140px] bg-sky-50/65 dark:bg-[#0e2240]/20 border border-sky-100/65 dark:border-sky-900/20 shadow-sm hover:shadow-md hover:scale-[1.01] hover:border-amber-500/30 dark:hover:border-gold/30 transition-all duration-300 cursor-pointer rounded-2xl"
            >
              <Shield className="w-6 h-6 text-amber-600 dark:text-gold mb-2.5" />
              <span className="block text-xs font-black text-slate-800 dark:text-slate-100">
                {isRtl ? 'الخصوصية والأمان' : 'Privacy & Security'}
              </span>
            </button>

            {/* Admin Panel (أدوات الإدارة) - Only if active role is admin */}
            {activeRole === 'admin' && (
              <button
                onClick={() => setActiveOpt('admin')}
                className="flex flex-col items-center justify-center text-center p-6 min-h-[140px] bg-sky-100/40 dark:bg-[#0e2240]/50 border border-sky-200/50 shadow-sm hover:shadow-md hover:scale-[1.01] transition-all duration-300 cursor-pointer col-span-2 sm:col-span-3 rounded-2xl animate-pulse"
              >
                <LayoutDashboard className="w-6 h-6 text-amber-600 dark:text-gold mb-2" />
                <span className="block text-xs font-black text-slate-800 dark:text-slate-100">
                  {isRtl ? 'أدوات الإدارة ومراقبة التحليلات' : 'Admin Operations Control'}
                </span>
              </button>
            )}

            {/* 10. Logout Option (تسجيل الخروج) - Red themed button */}
            <button
              onClick={() => setActiveOpt('logout')}
              className="flex flex-col items-center justify-center text-center p-6 min-h-[145px] bg-red-600 hover:bg-red-700 text-white shadow-md hover:shadow-lg hover:scale-[1.01] transition-all duration-300 cursor-pointer col-span-2 sm:col-span-3 rounded-2xl focus:outline-none"
            >
              <LogOut className="w-6 h-6 text-white mb-2" />
              <span className="block text-xs font-black uppercase text-white">
                {isRtl ? 'تسجيل الخروج' : 'Log Out'}
              </span>
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="selected-menu-view"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.2 }}
            className="max-w-4xl mx-auto space-y-4"
            id="settings-selected-wrapper"
          >
            {/* Elegant back navigation bar */}
            <div className={`flex w-full ${isRtl ? 'justify-start' : 'justify-start'}`}>
              <button
                type="button"
                onClick={() => setActiveOpt(null)}
                className="flex items-center gap-2 px-4 py-2 text-xs font-black text-amber-800 dark:text-gold bg-slate-50 dark:bg-slate-900/60 border border-slate-205 dark:border-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-900 rounded-xl cursor-pointer transition-all active:scale-95 shadow-xs"
              >
                <span>{isRtl ? '→ العودة للوحة "أنت"' : '← Back to "You" Panel'}</span>
              </button>
            </div>

            {/* Immersive Selected Pane Layout Wrapper */}
            <div className="border border-sky-150 dark:border-sky-900/40 rounded-3xl bg-sky-50/70 dark:bg-sky-950/20 backdrop-blur-xl shadow-xs p-6">
              
              {/* Option 1 Detail Frame: Profile (الملف الشخصي) */}
              {activeOpt === 'profile' && (
                <div className="space-y-6" id="profile-pane-content">
                  <div className="space-y-4">
                    <h3 className={`text-xs font-black tracking-wider uppercase text-amber-800 dark:text-gold/80 border-b border-slate-100 dark:border-white/5 pb-2 ${isRtl ? 'text-right' : 'text-left'}`}>
                      {isRtl ? 'بيانات الحساب الشخصي' : 'Account Core Details'}
                    </h3>

                    <form onSubmit={handleProfileSave} className="space-y-6">

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className={isRtl ? 'text-right' : 'text-left'}>
                          <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1.5">
                            {isRtl ? 'أدخل اسمك الكريم' : 'Your Full Name'}
                          </label>
                          <input
                            type="text"
                            value={profileName}
                            onChange={(e) => setProfileName(e.target.value)}
                            required
                            className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-300 dark:border-gold/20 bg-white dark:bg-slate-950/60 text-slate-800 dark:text-slate-150 focus:outline-none focus:ring-2 focus:ring-amber-500/20 dark:focus:border-gold transition-all"
                          />
                        </div>
                        <div className={isRtl ? 'text-right' : 'text-left'}>
                          <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1.5">
                            {isRtl ? 'عنوان البريد الإلكتروني' : 'Secure Email Address'}
                          </label>
                          <input
                            type="email"
                            value={profileEmail}
                            onChange={(e) => setProfileEmail(e.target.value)}
                            required
                            className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-300 dark:border-gold/20 bg-white dark:bg-slate-950/60 text-slate-800 dark:text-slate-150 focus:outline-none focus:ring-2 focus:ring-amber-500/20 dark:focus:border-gold transition-all"
                          />
                        </div>
                      </div>

                      <div className={`flex items-center justify-between pt-2 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                        {saveSuccess ? (
                          <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5 animate-pulse">
                            <Check className="w-4 h-4" />
                            {isRtl ? 'تم حفظ التغييرات بنجاح!' : 'Changes committed successfully!'}
                          </span>
                        ) : (
                          <div />
                        )}
                        <button
                          type="submit"
                          className="px-5 py-2 text-xs font-bold text-white bg-amber-600 dark:bg-gold dark:text-slate-950 rounded-xl cursor-pointer active:scale-95 transition-all shadow-md"
                        >
                          {isRtl ? 'حفظ البيانات' : 'Save Details'}
                        </button>
                      </div>
                    </form>
                  </div>

                  {/* Localization preferences inside Profile frame */}
                  <div className="space-y-4 pt-4 border-t border-slate-150 dark:border-white/5">
                    <h3 className={`text-xs font-black tracking-wider uppercase text-amber-800 dark:text-gold/80 border-b border-slate-100 dark:border-white/5 pb-2 ${isRtl ? 'text-right' : 'text-left'}`}>
                      {isRtl ? 'تفضيلات اللغة والدولة والمظهر' : 'UI Customization, Interface Theme & Local Currencies'}
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      
                      {/* Language selection */}
                      <div className={isRtl ? 'text-right' : 'text-left'}>
                        <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1.5">
                          {isRtl ? 'لغة واجهة المستخدم' : 'Primary Output Language'}
                        </label>
                        <select
                          value={lang}
                          onChange={(e) => {
                            const l = e.target.value as Lang;
                            onUpdateLang(l);
                            onLogAction(
                              'LANG_CHANGE',
                              `Swapped settings language context to: ${l}`,
                              `تم تحويل مظهر اللغة يدوياً إلى: ${l === 'ar' ? 'العربية' : 'الإنجليزية'}`,
                              'info'
                            );
                          }}
                          className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-gold/20 bg-white dark:bg-slate-950/60 text-slate-800 dark:text-slate-200 focus:outline-none focus:border-gold cursor-pointer"
                        >
                          <option value="en">English (LTR) - الإنجليزية</option>
                          <option value="ar">العربية (RTL) - Arabic</option>
                        </select>
                      </div>

                      {/* Theme selection */}
                      <div className={isRtl ? 'text-right' : 'text-left'}>
                        <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1.5">
                          {isRtl ? 'مظهر واجهة الشاشة' : 'Application Active Theme'}
                        </label>
                        <button
                          onClick={onToggleDarkMode}
                          className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl border border-amber-600/20 dark:border-gold/10 hover:border-amber-600/45 dark:hover:border-gold/35 bg-white dark:bg-[#0c152b] hover:bg-slate-50 dark:hover:bg-[#080d1a] text-amber-750 dark:text-gold text-xs font-bold transition-all cursor-pointer shadow-xs dark:shadow-inner"
                          type="button"
                        >
                          <span className={`flex items-center gap-1.5 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                            {darkMode ? <Sun className="w-4 h-4 text-amber-500 animate-spin" /> : <Moon className="w-4 h-4" />}
                            {isRtl ? (darkMode ? 'تفعيل الوضع المضيء' : 'تفعيل الوضع الداكن') : (darkMode ? 'Switch to Light Mode' : 'Switch to eye-safe Dark Mode')}
                          </span>
                          <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
                        </button>
                      </div>

                      {/* Regional preferences */}
                      <div className={`sm:col-span-2 ${isRtl ? 'text-right' : 'text-left'}`}>
                        <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1.5">
                          {isRtl ? 'تحديد الدولة وحساب الضرائب محلياً تلقائياً' : 'Country pricing, base customs & local VAT conversions'}
                        </label>
                        <select
                          value={countryCode}
                          onChange={(e) => handleCountryChange(e.target.value)}
                          className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-300 dark:border-gold/20 bg-white dark:bg-slate-950/60 text-slate-800 dark:text-slate-205 focus:outline-none focus:border-gold cursor-pointer"
                        >
                          {Object.entries(REGIONAL_DEFAULTS).map(([code, val]) => (
                            <option key={code} value={code}>
                              {COUNTRY_FLAGS[code] || ''} {isRtl ? val.nameAr : val.nameEn} ({val.currency})
                            </option>
                          ))}
                        </select>
                      </div>

                    </div>

                    {/* Breakdown metrics */}
                    {REGIONAL_DEFAULTS[countryCode] && (
                      <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-200/10 bg-slate-50 dark:bg-[#0c152b]/50 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                        <div>
                          <span className="text-[9px] text-slate-500 dark:text-slate-455 block uppercase font-bold tracking-wider">{isRtl ? 'العملة المعتمدة' : 'Default Currency'}</span>
                          <span className="text-xs font-black text-slate-800 dark:text-slate-200">{REGIONAL_DEFAULTS[countryCode].currency} ({CURRENCY_SYMBOLS[REGIONAL_DEFAULTS[countryCode].currency][lang]})</span>
                        </div>
                        <div>
                          <span className="text-[9px] text-slate-500 dark:text-slate-455 block uppercase font-bold tracking-wider">{isRtl ? 'ضريبة القيمة المضافة' : 'VAT Percentage'}</span>
                          <span className="text-xs font-black text-slate-800 dark:text-slate-200">{(REGIONAL_DEFAULTS[countryCode].taxRate * 100)}%</span>
                        </div>
                        <div>
                          <span className="text-[9px] text-slate-500 dark:text-slate-455 block uppercase font-bold tracking-wider">{isRtl ? 'متوسط الشحن القياسي' : 'Estimated Shipping'}</span>
                          <span className="text-xs font-black text-slate-800 dark:text-slate-200">{(REGIONAL_DEFAULTS[countryCode].defaultShippingUSD * EXCHANGE_RATES[REGIONAL_DEFAULTS[countryCode].currency]).toFixed(0)} {CURRENCY_SYMBOLS[REGIONAL_DEFAULTS[countryCode].currency][lang]}</span>
                        </div>
                        <div>
                          <span className="text-[9px] text-slate-500 dark:text-slate-455 block uppercase font-bold tracking-wider">{isRtl ? 'مؤشر سعر الصرف' : 'Internal USD Factor'}</span>
                          <span className="text-xs font-black text-amber-800 dark:text-gold">1 USD = {EXCHANGE_RATES[REGIONAL_DEFAULTS[countryCode].currency]} {REGIONAL_DEFAULTS[countryCode].currency}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Option 2 Detail Frame: Help/Support (المساعدة) */}
              {activeOpt === 'support' && (
                <div className="space-y-6" id="support-pane-content">
                  <div className="space-y-4">
                    <h3 className={`text-xs font-black tracking-wider uppercase text-amber-800 dark:text-gold/80 border-b border-slate-100 dark:border-white/5 pb-2 ${isRtl ? 'text-right' : 'text-left'}`}>
                      {isRtl ? 'إرسال طلب دعم فني مباشر' : 'Open a New Diagnostic Ticket'}
                    </h3>

                    <form onSubmit={handleSupportSubmit} className="space-y-4">
                      <div className={isRtl ? 'text-right' : 'text-left'}>
                        <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1.5">
                          {isRtl ? 'موضوع التذكرة أو الاستفسار الرئيسي' : 'Query Focus Subject'}
                        </label>
                        <input
                          type="text"
                          value={supportSubject}
                          onChange={(e) => setSupportSubject(e.target.value)}
                          placeholder={isRtl ? 'مثال: مشكلة في حساب ضريبة السعر لمنتج معين' : 'e.g. Discrepancy in VAT evaluation on items...'}
                          required
                          className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-300 dark:border-gold/20 bg-white dark:bg-slate-950/60 text-slate-800 dark:text-slate-150 placeholder-slate-400 dark:placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-amber-500/20 dark:focus:border-gold transition-all"
                        />
                      </div>

                      <div className={isRtl ? 'text-right' : 'text-left'}>
                        <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1.5">
                          {isRtl ? 'رسالتك تفصيلياً لفريق الدعم' : 'Detailed Message'}
                        </label>
                        <textarea
                          rows={4}
                          value={supportMessage}
                          onChange={(e) => setSupportMessage(e.target.value)}
                          placeholder={isRtl ? 'يرجى تقديم أكبر قدر ممكن من التفاصيل الفنية...' : 'Explain the issue with product link or rates discrepancy...'}
                          required
                          className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-300 dark:border-gold/20 bg-white dark:bg-slate-950/60 text-slate-800 dark:text-slate-150 placeholder-slate-400 dark:placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-amber-500/20 dark:focus:border-gold transition-all"
                        />
                      </div>

                      <div className={`flex items-center justify-between pt-2 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                        {supportSuccess ? (
                          <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5 animate-pulse">
                            <Check className="w-4 h-4" />
                            {isRtl ? 'تم إرسال بطاقة الدعم وسيتواصل معك مهندسينا!' : 'Diagnostic ticket successfully created!'}
                          </span>
                        ) : (
                          <div />
                        )}
                        <button
                          type="submit"
                          className="px-5 py-2 text-xs font-bold text-white bg-amber-600 dark:bg-gold dark:text-slate-950 rounded-xl cursor-pointer active:scale-95 transition-all shadow-md"
                        >
                          {isRtl ? 'تقديم التذكرة' : 'File Ticket'}
                        </button>
                      </div>
                    </form>
                  </div>

                  {/* Logged Tickets history List */}
                  <div className="space-y-4 pt-4 border-t border-slate-150 dark:border-white/5">
                    <h3 className={`text-xs font-black tracking-wider uppercase text-amber-800 dark:text-gold/80 border-b border-slate-100 dark:border-white/5 pb-2 ${isRtl ? 'text-right' : 'text-left'}`}>
                       {isRtl ? 'أرشيف وحالات البطاقات السابقة' : 'Your Logged Tickets History'}
                    </h3>

                    {supportTickets.length === 0 ? (
                      <div className="p-6 text-center rounded-xl bg-slate-50 dark:bg-slate-950/40 text-slate-500 text-xs">
                        {isRtl ? 'لم تسجل أي تذاكر دعم فني مسبق للجلسة.' : 'No historic support tickets created.'}
                      </div>
                    ) : (
                      <div className="overflow-x-auto">
                        <table className="w-full text-xs">
                          <thead>
                            <tr className="text-slate-500 dark:text-slate-455 border-b border-slate-150 dark:border-white/5 text-[10px] uppercase font-black">
                              <th className={`pb-2 ${isRtl ? 'text-right' : 'text-left'}`}>{isRtl ? 'رقم التذكرة' : 'Ticket ID'}</th>
                              <th className={`pb-2 ${isRtl ? 'text-right' : 'text-left'}`}>{isRtl ? 'عنوان الموضوع' : 'Focus Topic'}</th>
                              <th className={`pb-2 ${isRtl ? 'text-right' : 'text-left'}`}>{isRtl ? 'تاريخ التقديم' : 'Created At'}</th>
                              <th className="pb-2 text-center">{isRtl ? 'الحالة الحالية' : 'Review Status'}</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-150 dark:divide-white/5">
                            {supportTickets.map((t) => (
                              <tr key={t.id} className="text-slate-700 dark:text-slate-200">
                                <td className={`py-2.5 font-mono font-bold text-amber-800 dark:text-gold ${isRtl ? 'text-right' : 'text-left'}`}>{t.id}</td>
                                <td className={`py-2.5 ${isRtl ? 'text-right' : 'text-left'}`}>{isRtl ? t.subjectAr : t.subjectEn}</td>
                                <td className={`py-2.5 text-slate-400 dark:text-slate-455 text-[10px] ${isRtl ? 'text-right' : 'text-left'}`}>{t.date}</td>
                                <td className="py-2.5 text-center">
                                  <span className={`inline-block px-2 py-0.5 rounded text-[9px] font-black uppercase ${
                                    t.status === 'resolved' 
                                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                                      : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                                  }`}>
                                    {t.status === 'resolved' ? (isRtl ? 'تم الحل' : 'Resolved') : (isRtl ? 'قيد المتابعة' : 'Under Review')}
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Option 3 Detail Frame: Favorites (مفضلتي) */}
               {activeOpt === 'favorites' && (
                 <div className="space-y-6" id="favorites-pane-content">
                   {priceAlerts.length === 0 ? (
                     <div className="p-8 text-center rounded-xl bg-slate-950/40 text-slate-500 text-xs space-y-2">
                       <Heart className="w-8 h-8 text-slate-750 mx-auto opacity-30" />
                       <p>{isRtl ? 'لم تضف أي منتج إلى قائمة التنبيهات المخصصة حتى الآن.' : 'No items actively monitored.'}</p>
                       <p className="text-[10px] text-slate-600">
                         {isRtl ? 'تصفح عروض المنتجات واضغط على زر التنبيه وعين سعراً مستهدفاً وسيظهر مجاله هنا تلقائياً!' : 'Click the bell/heart inside any product detail view to set custom price alert thresholds.'}
                       </p>
                     </div>
                   ) : (
                     <div className="space-y-4">
                       <h3 className={`text-xs font-black tracking-wider uppercase text-gold/80 border-b border-white/5 pb-2 ${isRtl ? 'text-right' : 'text-left'}`}>
                         {isRtl ? 'المنتجات المراقبة' : 'Monitored Products'}
                       </h3>

                       <div className="overflow-x-auto">
                         <table className="w-full text-xs">
                           <thead>
                             <tr className="text-slate-455 border-b border-white/5 text-[10px] uppercase font-black">
                               <th className={`pb-2 ${isRtl ? 'text-right' : 'text-left'}`}>{isRtl ? 'المنتج' : 'Product'}</th>
                               <th className={`pb-2 ${isRtl ? 'text-right' : 'text-left'}`}>{isRtl ? 'العملة' : 'Currency'}</th>
                               <th className={`pb-2 ${isRtl ? 'text-right' : 'text-left'}`}>{isRtl ? 'السعر' : 'Price'}</th>
                               <th className={`pb-2 text-gold ${isRtl ? 'text-right' : 'text-left'}`}>{isRtl ? 'المستهدف' : 'Target'}</th>
                               <th className="pb-2 text-center">{isRtl ? 'إجراء' : 'Command'}</th>
                             </tr>
                           </thead>
                           <tbody className="divide-y divide-white/5">
                              {priceAlerts.map((alert) => {
                                const productName = isRtl ? alert.productTitleAr : alert.productTitleEn;
                                const currentPriceLocal = (alert.currentPriceUSD * EXCHANGE_RATES[alert.currency]).toFixed(0);
                                const targetPriceLocal = (alert.targetPriceUSD * EXCHANGE_RATES[alert.currency]).toFixed(0);
                                const sSymbol = CURRENCY_SYMBOLS[alert.currency][lang];

                                return (
                                  <tr key={alert.id} className="text-slate-200">
                                    <td className={`py-3 font-semibold ${isRtl ? 'text-right' : 'text-left'}`}>{productName}</td>
                                    <td className={`py-3 font-mono text-[10px] text-slate-400 ${isRtl ? 'text-right' : 'text-left'}`}>{alert.currency}</td>
                                    <td className={`py-3 text-slate-400 font-mono ${isRtl ? 'text-right' : 'text-left'}`}>{currentPriceLocal} {sSymbol}</td>
                                    <td className={`py-3 text-gold font-black font-mono ${isRtl ? 'text-right' : 'text-left'}`}>{targetPriceLocal} {sSymbol}</td>
                                    <td className="py-3 text-center">
                                      <button
                                        onClick={() => {
                                          onDeleteAlert(alert.id);
                                          onLogAction(
                                            'DELETE_ALERT',
                                            `Removed price target monitor: "${isRtl ? alert.productTitleEn : alert.productTitleEn}"`,
                                            `تم مسح وإلغاء مراقبة سعر منتج: "${isRtl ? alert.productTitleAr : alert.productTitleAr}" من المفضلات`,
                                            'warning'
                                          );
                                        }}
                                        className="p-1.5 text-rose-500 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg cursor-pointer transition-all"
                                        title={isRtl ? 'إلغاء المراقبة والتنبيه' : 'Remove target alert track'}
                                      >
                                        <Trash2 className="w-4 h-4" />
                                      </button>
                                    </td>
                                  </tr>
                                );
                              })}
                           </tbody>
                         </table>
                       </div>
                     </div>
                   )}
                 </div>
               )}

              {/* Option: Complaints & Suggestions (الشكاوي والاقتراحات) */}
              {activeOpt === 'complaints' && (
                <div className="space-y-6" id="complaints-pane-content">
                  {/* Header */}
                  <div className="border-b border-slate-150 dark:border-white/5 pb-4">
                    <h3 className={`text-sm font-black text-amber-800 dark:text-gold uppercase tracking-wider ${isRtl ? 'text-right' : 'text-left'}`}>
                      {isRtl ? 'بوابة الشكاوي والاقتراحات لمطوري نظام IY' : 'Complaints & Suggestions Gateway'}
                    </h3>
                    <p className={`text-[11px] text-slate-400 mt-1 leading-relaxed ${isRtl ? 'text-right' : 'text-left'}`}>
                      {isRtl 
                        ? 'يسعدنا سماع صوتك دائماً لتطوير التطبيق ومقارنة الأسعار بشكل أدق وزيادة مستوى الحماية والسهولة.' 
                        : 'Reach out to the developers of IY. Your suggestions directly impact future feature additions and API calibration.'}
                    </p>
                  </div>

                  {/* Submission Form (Shown to regular users, but also admin can preview) */}
                  <div className="space-y-4">
                    <h4 className={`text-xs font-black text-slate-800 dark:text-slate-200 ${isRtl ? 'text-right' : 'text-left'}`}>
                      {isRtl ? 'إرسال طلب جديد:' : 'Submit a new entry:'}
                    </h4>

                    <form onSubmit={handleComplaintSubmit} className="space-y-4">
                      {/* Type Selection */}
                      <div className={isRtl ? 'text-right' : 'text-left'}>
                        <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1.5">
                          {isRtl ? 'نوع الرسالة' : 'Request Type'}
                        </label>
                        <div className="flex gap-4">
                          <button
                            type="button"
                            onClick={() => setComplaintType('suggestion')}
                            className={`flex-1 py-2.5 text-xs font-black rounded-xl border transition-all ${
                              complaintType === 'suggestion'
                                ? 'bg-amber-500/10 border-amber-500/40 text-amber-700 dark:text-gold ring-2 ring-amber-500/10'
                                : 'bg-transparent border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-900/40'
                            }`}
                          >
                            💡 {isRtl ? 'اقتراح لتحسين التطبيق' : 'System Suggestion'}
                          </button>
                          <button
                            type="button"
                            onClick={() => setComplaintType('complaint')}
                            className={`flex-1 py-2.5 text-xs font-black rounded-xl border transition-all ${
                              complaintType === 'complaint'
                                ? 'bg-rose-500/10 border-rose-500/40 text-rose-550 dark:text-rose-400 ring-2 ring-rose-500/10'
                                : 'bg-transparent border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-900/40'
                            }`}
                          >
                            ⚠️ {isRtl ? 'تقديم شكوى أو التبليغ عن عطل' : 'File a Complaint / Bug'}
                          </button>
                        </div>
                      </div>

                      {/* Name and Email */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className={isRtl ? 'text-right' : 'text-left'}>
                          <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1.5">
                            {isRtl ? 'اسمك الكريم' : 'Your Full Name'}
                          </label>
                          <input
                            type="text"
                            value={complaintSenderName}
                            onChange={(e) => setComplaintSenderName(e.target.value)}
                            required
                            className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-300 dark:border-gold/20 bg-white dark:bg-slate-950/60 text-slate-800 dark:text-slate-150 focus:outline-none focus:ring-2 focus:ring-amber-500/20 dark:focus:border-gold transition-all"
                          />
                        </div>
                        <div className={isRtl ? 'text-right' : 'text-left'}>
                          <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1.5">
                            {isRtl ? 'البريد الإلكتروني للتواصل' : 'Email Address'}
                          </label>
                          <input
                            type="email"
                            value={complaintSenderEmail}
                            onChange={(e) => setComplaintSenderEmail(e.target.value)}
                            required
                            className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-300 dark:border-gold/20 bg-white dark:bg-slate-950/60 text-slate-800 dark:text-slate-150 focus:outline-none focus:ring-2 focus:ring-amber-500/20 dark:focus:border-gold transition-all"
                          />
                        </div>
                      </div>

                      {/* Subject */}
                      <div className={isRtl ? 'text-right' : 'text-left'}>
                        <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1.5 text-xs font-black">
                          {isRtl ? 'موضوع الرسالة الرئيسي' : 'Subject of Message'}
                        </label>
                        <input
                          type="text"
                          value={complaintSubject}
                          onChange={(e) => setComplaintSubject(e.target.value)}
                          required
                          placeholder={isRtl ? 'أدخل عنواناً واضحاً لمقترحك أو شكواك' : 'Enter a clear subject line...'}
                          className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-300 dark:border-gold/20 bg-white dark:bg-slate-950/60 text-slate-800 dark:text-slate-150 focus:outline-none focus:ring-2 focus:ring-amber-500/20 dark:focus:border-gold transition-all"
                        />
                      </div>

                      {/* Message Text */}
                      <div className={isRtl ? 'text-right' : 'text-left'}>
                        <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1.5 text-xs font-black">
                          {isRtl ? 'شرح تفاصيل الاقتراح أو الشكوى بالتفصيل' : 'Full Detailed Content'}
                        </label>
                        <textarea
                          rows={4}
                          value={complaintText}
                          onChange={(e) => setComplaintText(e.target.value)}
                          required
                          placeholder={isRtl ? 'يرجى تقديم أكبر قدر ممكن من التفاصيل، لنتمكن من المتابعة والرد الفوري...' : 'Please describe your request or issue with any specific details...'}
                          className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-300 dark:border-gold/20 bg-white dark:bg-slate-950/60 text-slate-800 dark:text-slate-150 focus:outline-none focus:ring-2 focus:ring-amber-500/20 dark:focus:border-gold transition-all"
                        />
                      </div>

                      {/* Form Footer */}
                      <div className={`flex items-center justify-between pt-2 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                        {complaintSuccess ? (
                          <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5 animate-pulse">
                            <Check className="w-4 h-4" />
                            {isRtl ? 'تم إرسال بطاقتك بنجاح وسجلت لدى نظام الإدارة!' : 'Your ticket was logged and dispatched to the Admin!'}
                          </span>
                        ) : (
                          <div />
                        )}
                        <button
                          type="submit"
                          className="px-6 py-2.5 text-xs font-bold text-white bg-amber-600 dark:bg-gold dark:text-slate-950 rounded-xl cursor-pointer active:scale-95 transition-all shadow-md flex items-center gap-2"
                        >
                          <Send className="w-3.5 h-3.5" />
                          <span>{isRtl ? 'إرسال الاقتراح / الشكوى' : 'Submit Ticket'}</span>
                        </button>
                      </div>
                    </form>
                  </div>

                  {/* Developer / Admin Dashboard (visible if name or email is ibxh974 / admin / isRtl name) */}
                  {(activeRole === 'admin' || profileEmail === 'ibxh974@gmail.com' || cleanDisplayName === 'إبراهيم الخلوصي' || cleanDisplayName === 'Ibrahim Al-Khalousi' || profile.name === 'ibxh974') && (
                    <div className="space-y-4 pt-6 mt-6 border-t border-slate-150 dark:border-white/5 bg-slate-500/5 p-4 rounded-2xl">
                      <div className={`flex items-center justify-between ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                        <h4 className="text-xs font-black text-emerald-500 flex items-center gap-1.5 uppercase font-mono">
                          <LayoutDashboard className="w-4 h-4" />
                          <span>{isRtl ? 'لوحة تحكم المدير الخاص بـ IY (خاص بك)' : 'IY Owner Complaints Panel (Exclusive)'}</span>
                        </h4>
                        <span className="px-2 py-0.5 rounded text-[9px] font-black uppercase bg-emerald-500/15 text-emerald-400">
                          {isRtl ? 'صلاحيات كاملة' : 'Admin Role'}
                        </span>
                      </div>

                      {complaints.length === 0 ? (
                        <div className="p-4 text-center rounded-xl text-slate-500 text-xs">
                          {isRtl ? 'لا توجد شكاوي أو اقتراحات حالياً.' : 'No active complaints filed.'}
                        </div>
                      ) : (
                        <div className="space-y-4">
                          {complaints.map((item) => (
                            <div 
                              key={item.id} 
                              className="p-4 border border-slate-200 dark:border-white/5 rounded-xl bg-white dark:bg-slate-950/80 space-y-3"
                            >
                              {/* Complaint Header */}
                              <div className={`flex flex-wrap items-center justify-between gap-2 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                                <div className="flex items-center gap-1.5">
                                  <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase ${
                                    item.type === 'complaint' 
                                      ? 'bg-rose-500/10 text-rose-500 border border-rose-500/10' 
                                      : 'bg-amber-500/10 text-amber-500 border border-amber-500/10'
                                  }`}>
                                    {item.type === 'complaint' ? (isRtl ? 'شكوى ⚠️' : 'Complaint') : (isRtl ? 'اقتراح 💡' : 'Suggestion')}
                                  </span>
                                  <span className="text-xs font-bold text-slate-800 dark:text-slate-100">{item.subject}</span>
                                </div>
                                <span className="font-mono text-[9px] text-slate-400 font-extrabold">{item.id} ({item.date})</span>
                              </div>

                              {/* Sender representation */}
                              <div className={`text-[10px] text-slate-500 dark:text-slate-450 ${isRtl ? 'text-right' : 'text-left'}`}>
                                <span>{isRtl ? 'المرسل:' : 'From:'} </span>
                                <strong className="text-slate-700 dark:text-slate-300">{item.senderName}</strong>
                                <span> ({item.senderEmail})</span>
                              </div>

                              {/* Text explanation */}
                              <p className={`text-xs text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-wrap ${isRtl ? 'text-right' : 'text-left'}`}>
                                {item.text}
                              </p>

                              {/* Admin Response representation */}
                              {item.adminReply && (
                                <div className="p-3 bg-amber-500/[0.03] dark:bg-gold/[0.03] border-l-2 dark:border-l-0 dark:border-r-2 border-amber-600 dark:border-gold/60 rounded-lg text-xs">
                                  <div className={`flex items-center justify-between font-bold text-amber-700 dark:text-gold mb-1 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                                    <span>{isRtl ? 'رد المطور المعتمد:' : 'IY Developer Reply:'}</span>
                                    <span className="text-[9px] font-normal uppercase opacity-75">{isRtl ? 'تم الرد' : 'Replied'}</span>
                                  </div>
                                  <p className={`text-slate-600 dark:text-slate-350 leading-relaxed ${isRtl ? 'text-right' : 'text-left'}`}>{item.adminReply}</p>
                                </div>
                              )}

                              {/* Operations & replying Form */}
                              <div className="pt-2 border-t border-slate-100 dark:border-white/5 space-y-2">
                                <div className={`flex flex-wrap items-center justify-between gap-3 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                                  {/* Status updates */}
                                  <div className="flex gap-1.5 items-center">
                                    <span className="text-[9px] font-bold text-slate-455 uppercase">{isRtl ? 'تعديل الحالة:' : 'Set Status:'}</span>
                                    {['pending', 'reviewed', 'resolved'].map((st) => (
                                      <button
                                        key={st}
                                        type="button"
                                        onClick={() => handleUpdateComplaintStatus(item.id, st as any)}
                                        className={`px-2 py-0.5 rounded text-[9px] font-black transition-all ${
                                          item.status === st
                                            ? 'bg-amber-650 text-white dark:bg-gold dark:text-slate-950 font-black'
                                            : 'bg-slate-100 dark:bg-slate-900 text-slate-500 hover:text-slate-300'
                                        }`}
                                      >
                                        {st === 'pending' ? (isRtl ? 'قيد الانتظار' : 'Pending') : st === 'reviewed' ? (isRtl ? 'تمت المراجعة' : 'Reviewed') : (isRtl ? 'تم الحل' : 'Resolved')}
                                      </button>
                                    ))}
                                  </div>

                                  {/* Delete action */}
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteComplaint(item.id)}
                                    className="text-rose-500 hover:text-rose-450 hover:bg-rose-500/10 p-1 rounded-lg transition-all text-xs flex items-center gap-1"
                                    title={isRtl ? 'مسح الطلب من السجلات' : 'Remove document'}
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                    <span className="text-[10px]">{isRtl ? 'حذف' : 'Delete'}</span>
                                  </button>
                                </div>

                                {/* Reply Input */}
                                <div className={`flex gap-2 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                                  <input
                                    type="text"
                                    placeholder={isRtl ? 'اكتب ردك ومقترح حل المشكلة...' : 'Write your response as the administrator...'}
                                    value={replyText[item.id] || ''}
                                    onChange={(e) => setReplyText(prev => ({ ...prev, [item.id]: e.target.value }))}
                                    className="flex-1 px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-white/5 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-gold"
                                  />
                                  <button
                                    type="button"
                                    onClick={() => handleAdminReplySubmit(item.id)}
                                    className="px-3 py-1.5 bg-amber-600 dark:bg-gold text-white dark:text-slate-950 text-xs font-black rounded-lg transition-all cursor-pointer active:scale-95"
                                  >
                                    {isRtl ? 'إرسال الرد' : 'Reply'}
                                  </button>
                                </div>
                              </div>

                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Regular user's own list of complaints submitted */}
                  {!(activeRole === 'admin' || profileEmail === 'ibxh974@gmail.com' || cleanDisplayName === 'إبراهيم الخلوصي' || cleanDisplayName === 'Ibrahim Al-Khalousi' || profile.name === 'ibxh974') && (
                    <div className="space-y-4 pt-6 border-t border-slate-150 dark:border-white/5">
                      <h4 className={`text-xs font-black text-slate-800 dark:text-slate-200 ${isRtl ? 'text-right' : 'text-left'}`}>
                        {isRtl ? 'سجل تذاكر الشكاوي والاقتراحات الخاصة بك:' : 'Your complaints and suggestions history:'}
                      </h4>

                      {complaints.length === 0 ? (
                        <div className="p-4 text-center text-slate-500 text-xs">
                          {isRtl ? 'تبدو سجلاتك فارغة حالياً.' : 'No items actively logged by your user.'}
                        </div>
                      ) : (
                        <div className="space-y-3">
                          {complaints.map((item) => (
                            <div 
                              key={item.id} 
                              className="p-4 border border-slate-150 dark:border-white/5 bg-slate-50/50 dark:bg-slate-950/25 rounded-xl space-y-2.5"
                            >
                              <div className={`flex items-center justify-between gap-2 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                                <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase ${
                                  item.type === 'complaint' ? 'bg-rose-500/10 text-rose-455' : 'bg-amber-500/10 text-amber-500'
                                }`}>
                                  {item.type === 'complaint' ? (isRtl ? 'شكوى ⚠️' : 'Complaint') : (isRtl ? 'اقتراح 💡' : 'Suggestion')}
                                </span>
                                <span className="font-mono text-[9px] text-slate-400 font-extrabold">{item.id}</span>
                              </div>

                              <div className={`text-xs font-bold text-slate-800 dark:text-slate-200 ${isRtl ? 'text-right' : 'text-left'}`}>
                                {item.subject}
                              </div>

                              <p className={`text-xs text-slate-500 dark:text-slate-350 leading-relaxed ${isRtl ? 'text-right' : 'text-left'}`}>
                                {item.text}
                              </p>

                              {/* Response display */}
                              {item.adminReply ? (
                                <div className="p-3 bg-amber-500/[0.03] dark:bg-gold/[0.03] border-l-2 dark:border-l-0 dark:border-r-2 border-amber-600 dark:border-gold/60 rounded-lg text-xs leading-relaxed space-y-1">
                                  <p className={`font-black text-amber-700 dark:text-gold ${isRtl ? 'text-right' : 'text-left'}`}>
                                    {isRtl ? 'رد من فريق التطوير لمؤسسة IY:' : 'Response from IY Development Support:'}
                                  </p>
                                  <p className={`text-slate-600 dark:text-slate-350 ${isRtl ? 'text-right' : 'text-left'}`}>{item.adminReply}</p>
                                </div>
                              ) : (
                                <div className={`text-[10px] text-slate-400 flex items-center gap-1.5 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                                  <span>
                                    {isRtl 
                                      ? 'طلبك قيد المراجعة الفورية من قبل المطور إبراهيم وسوف تتلقى الرد هنا وببريدك.' 
                                      : 'Your request is being reviewed by Ibrahim Al-Khalousi. Check back for developer updates here.'}
                                  </span>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                </div>
              )}

              {/* Option 4 Detail Frame: Privacy (الخصوصية) */}
              {activeOpt === 'privacy' && (
                <div className="space-y-6" id="privacy-pane-content">
                  <div className="space-y-4">
                    <h3 className={`text-xs font-black tracking-wider uppercase text-gold/80 border-b border-white/5 pb-2 ${isRtl ? 'text-right' : 'text-left'}`}>
                      {isRtl ? 'المعايير المحددة للأمن والخصوصية اللامركزية' : 'Local Sandbox Controls & Anonymity'}
                    </h3>

                    <div className="space-y-4 text-xs">
                      {/* Toggle A */}
                      <div className={`flex items-center justify-between p-3 rounded-xl bg-slate-950/40 border border-white/5 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                        <div className={`space-y-0.5 ${isRtl ? 'text-right' : 'text-left'}`}>
                          <span className="block font-bold text-slate-250">{isRtl ? 'مشاركة البيانات من خلال المتصفح' : 'Anonymized Telemetry Sharing'}</span>
                          <span className="text-[10px] text-slate-455 block mr-1 ml-1">{isRtl ? 'تضمين تفضيلات السعر والبلد لتحسين محرك التسوق الداخلي بشكل مخفف الهوية' : 'Inject country preferences to calibrate base VAT benchmarks without revealing cookies'}</span>
                        </div>
                        <input
                          type="checkbox"
                          checked={shareData}
                          onChange={(e) => setShareData(e.target.checked)}
                          className="w-4 h-4 rounded text-gold focus:ring-gold bg-slate-950 border-gold/40 cursor-pointer"
                        />
                      </div>

                      {/* Toggle B */}
                      <div className={`flex items-center justify-between p-3 rounded-xl bg-slate-950/40 border border-white/5 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                        <div className={`space-y-0.5 ${isRtl ? 'text-right' : 'text-left'}`}>
                          <span className="block font-bold text-slate-250">{isRtl ? 'استخدام ملفات الكوكيز التعريفية الضرورية' : 'Enforce Secure Session Cookies'}</span>
                          <span className="text-[10px] text-slate-455 block mr-1 ml-1">{isRtl ? 'تخزين الجلسة والاسم والعملة المختارة لتجنب إعادة ضبط التطبيق عشوائياً' : 'Maintain local session defaults across system restarts safely in secure space'}</span>
                        </div>
                        <input
                          type="checkbox"
                          checked={essentialCookies}
                          onChange={(e) => setEssentialCookies(e.target.checked)}
                          className="w-4 h-4 rounded text-gold focus:ring-gold bg-slate-950 border-gold/40 cursor-pointer"
                        />
                      </div>

                      {/* Toggle C */}
                      <div className={`flex items-center justify-between p-3 rounded-xl bg-slate-950/40 border border-white/5 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                        <div className={`space-y-0.5 ${isRtl ? 'text-right' : 'text-left'}`}>
                          <span className="block font-bold text-slate-250">{isRtl ? 'تفعيل وضع التخزين الذاتي اللامركزي (Offline Safe)' : 'Enforce Local-Only Safe Mode'}</span>
                          <span className="text-[10px] text-slate-455 block mr-1 ml-1">{isRtl ? 'قفل وحظر إرسال تفضيلات السعر والعملة إلى أي سيرفر خارجي والاعتماد على تخزين متصفحك' : 'Encrypt price preferences and calculations locally, preventing server index synchronization'}</span>
                        </div>
                        <input
                          type="checkbox"
                          checked={localMode}
                          onChange={(e) => setLocalMode(e.target.checked)}
                          className="w-4 h-4 rounded text-gold focus:ring-gold bg-slate-950 border-gold/40 cursor-pointer"
                        />
                      </div>

                      <div className={`flex items-center justify-between pt-2 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                        {privacySuccess ? (
                          <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5 animate-pulse">
                            <Check className="w-4 h-4" />
                            {isRtl ? 'تم تحديث الإعدادات وتأمين البيانات بنجاح!' : 'Privacy configured successfully!'}
                          </span>
                        ) : <div />}

                        <button
                          onClick={handlePrivacySave}
                          className="px-5 py-2.5 text-xs font-extrabold text-slate-950 bg-gold hover:bg-gold-hover rounded-xl cursor-pointer transition-all active:scale-95 shadow-lg shadow-gold/10"
                        >
                          {isRtl ? 'حفظ وتطبيق الخصوصية' : 'Apply Security Profile'}
                        </button>
                      </div>

                    </div>
                  </div>

                  <div className={`p-4 rounded-xl border border-gold/10 bg-slate-955/65 flex gap-3 text-xs items-start leading-relaxed text-slate-400 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                    <ShieldAlert className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                    <div className={isRtl ? 'text-right' : 'text-left'}>
                      <p className="font-extrabold text-slate-200 mb-1">{isRtl ? 'معيار التشفير المحلي اللامركزي' : 'Client-Side Decentralization Standards'}</p>
                      <p className="text-[10px] text-slate-455">{isRtl ? 'منصة IY للتسوق تستخدم خوارزميات حسابية مضمنة بالكامل في تطبيقك. جميع مقارنات الأسعار وحسابات القيمة المضافة لطلبات الشحن والرسوم الجمركية يتم حسابها في متصفحك مباشرة بدون حفظ سجلات هويتك.' : 'To provide fully decentralized rate checks, calculations of taxes, customs, and dynamic FX conversions are processed on your browser using built-in matrix rates without external identity tracking.'}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Option 5 Detail Frame: Admin Operations (أدوات الإدارة) */}
              {activeOpt === 'admin' && activeRole === 'admin' && (
                <div className="space-y-6" id="admin-pane-content">
                  <div className={`p-4 rounded-xl border border-gold/20 bg-emerald-500/5 flex items-center gap-2 text-xs ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                    <LayoutDashboard className="w-4 h-4 text-emerald-400" />
                    <span className={`font-bold text-slate-355 ${isRtl ? 'text-right' : 'text-left'}`}>
                      {isRtl 
                        ? 'لقد دخلت بنجاح كمسؤول بنظام IY. لوحة المقاييس ومجالات المزامنة والنسخ الاحتياطي نشطة بالكامل:' 
                        : 'Full administrator authorization confirmed. System logs and backups accessible:'}
                    </span>
                  </div>

                  <AnalyticsDashboard
                    lang={lang}
                    currency={currency}
                    activeRole={activeRole}
                    onChangeRole={onChangeRole}
                    activityLogs={activityLogs}
                    onClearLogs={onClearLogs}
                    analytics={analytics}
                    integrations={integrations}
                    onToggleIntegration={onToggleIntegration}
                    onSyncIntegration={onSyncIntegration}
                    backupsHistory={backupsHistory}
                    onTriggerBackup={onTriggerBackup}
                    onLogAction={onLogAction}
                  />
                </div>
              )}

              {/* Option 6 Detail Frame: Logout Confirmation Panel (تسجيل الخروج) */}
              {activeOpt === 'logout' && (
                <div className="p-6" id="logout-pane-content">
                  <div className="text-center space-y-4 max-w-xl mx-auto">
                    <div className="w-12 h-12 bg-rose-500/10 text-rose-500 rounded-full flex items-center justify-center mx-auto border border-rose-500/20 animate-bounce">
                      <LogOut className="w-6 h-6 text-red-650" />
                    </div>

                    <div className="space-y-1">
                      <h4 className="text-sm font-black text-rose-600 dark:text-rose-455">
                        {isRtl ? 'هل أنت متأكد من رغبتك في تسجيل الخروج؟' : 'Are you sure you want to log out?'}
                      </h4>
                      <p className="text-[11px] text-slate-400 leading-relaxed">
                        {isRtl 
                          ? 'سيتم إعادة توجيه حسابك للوضع الزائر فوراً والاحتفاظ بمعايير التصفح بدون معلومات خاصة.' 
                          : 'This will reset your current browser session back to a Guest account, clearing custom name defaults.'}
                      </p>
                    </div>

                    <div className="flex items-center justify-center gap-3 pt-2">
                      <button
                        onClick={handleLogoutConfirm}
                        className="px-5 py-2 text-xs font-black text-white bg-rose-600 hover:bg-rose-500 rounded-xl cursor-pointer active:scale-95 transition-all shadow-lg shadow-rose-500/10"
                      >
                        {isRtl ? 'نعم، تسجيل الخروج' : 'Yes, Log Out Now'}
                      </button>
                      
                      <button
                        onClick={() => setActiveOpt(null)}
                        className="px-5 py-2 text-xs font-bold text-slate-400 hover:text-slate-200 bg-slate-900 border border-slate-200/10 rounded-xl cursor-pointer active:scale-95 transition-all"
                      >
                        {isRtl ? 'تراجع وإلغاء' : 'Cancel'}
                      </button>
                    </div>
                  </div>
                </div>
              )}

            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Temu-Style Coupons & Rewards Pop-Up Modal */}
      <AnimatePresence>
        {showCouponsModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800 rounded-3xl p-6 w-full max-w-sm shadow-2xl relative space-y-4 text-center"
              id="temu-coupons-modal"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setShowCouponsModal(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-650 text-md cursor-pointer font-black border-none bg-transparent"
              >
                ✕
              </button>

              <div className="text-center space-y-1 pb-2 border-b border-slate-100 dark:border-slate-800">
                <div className="w-10 h-10 bg-red-500/10 text-red-650 rounded-full flex items-center justify-center mx-auto border border-red-500/20">
                  <Tag className="w-5 h-5 text-red-650" />
                </div>
                <h3 className="text-sm font-black text-slate-800 dark:text-slate-100">
                  {isRtl ? 'قسائم التوفير والخصم الحصرية' : 'Exclusive Saving Coupons'}
                </h3>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium leading-tight">
                  {isRtl ? 'طبق هذه الأكواد في عملية طلب مقارنة السعر للاستفادة القصوى' : 'Apply these codes to claim massive reductions on deals checked'}
                </p>
              </div>

              {/* Coupons List */}
              <div className="space-y-3 pr-1 max-h-[320px] overflow-y-auto">
                {[
                  { code: 'SMARTSHOP30', descEn: '30% Off on orders over $150', descAr: 'خصم بقيمة 30% للطلبات فوق $150', val: '30%' },
                  { code: 'TEMUFREE', descEn: 'Free Express Shipping directly to Riyadh/KSA', descAr: 'شحن بلاتيني مجاني مباشر لجميع مدن المملكة', val: 'FREE' },
                  { code: 'VIPGOLD', descEn: '$20.00 Flat Discount without limits', descAr: 'خصم مباشر بقيمة $20 بدون حد أدنى للمشتريات', val: '$20' }
                ].map((item, idx) => (
                  <div 
                    key={idx}
                    className="flex items-center justify-between p-3 rounded-2xl bg-gradient-to-r from-red-50/70 to-amber-50/70 dark:from-red-950/20 dark:to-orange-950/10 border border-dashed border-red-500/35 relative overflow-hidden text-right"
                  >
                    {/* Circle cuts like real tickets */}
                    <div className="absolute top-1/2 -left-2 w-3.5 h-3.5 bg-white dark:bg-slate-950 rounded-full transform -translate-y-1/2 border-r border-slate-205 dark:border-slate-800" />
                    <div className="absolute top-1/2 -right-2 w-3.5 h-3.5 bg-white dark:bg-slate-950 rounded-full transform -translate-y-1/2 border-l border-slate-205 dark:border-slate-800" />

                    <div className={`space-y-1 ml-3 mr-3 flex-1 ${isRtl ? 'text-right' : 'text-left'}`}>
                      <div className="flex items-center gap-1.5 justify-start">
                        <span className="text-[10px] font-black bg-red-600 dark:bg-red-500 text-white px-2 py-0.5 rounded-sm font-mono tracking-wide">{item.code}</span>
                        <span className="text-xs font-black text-red-650 dark:text-red-400">{item.val}</span>
                      </div>
                      <p className="text-[9px] font-bold text-slate-600 dark:text-slate-350 leading-tight">
                        {isRtl ? item.descAr : item.descEn}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        onLogAction(
                          'COUPON_COPIED',
                          `User copied coupon code: ${item.code}`,
                          `تم نسخ رمز الخصم بنجاح: ${item.code}`,
                          'success'
                        );
                        try {
                          navigator.clipboard.writeText(item.code);
                        } catch (err) {}
                        alert(isRtl ? `تم نسخ الكوبون ${item.code} بنجاح!` : `Copied ${item.code} successfully!`);
                      }}
                      className="px-3 py-1.5 text-[9px] font-black text-white bg-red-600 hover:bg-red-700 rounded-lg cursor-pointer border-none transition-all active:scale-95 flex-shrink-0"
                    >
                      {isRtl ? 'نسخ' : 'Copy'}
                    </button>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setShowCouponsModal(false)}
                className="w-full py-2 text-xs font-black text-white dark:text-slate-950 bg-amber-600 dark:bg-gold hover:opacity-95 rounded-2xl cursor-pointer border-none transition-all active:scale-95"
              >
                {isRtl ? 'تم، العودة لحسابي' : 'Got it, Back to You'}
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
