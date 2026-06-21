import React, { useState } from 'react';
import { motion } from 'motion/react';
import { User, Globe, DollarSign, Bell, Trash2, Check, HelpCircle, ShieldAlert, Sun, Moon } from 'lucide-react';
import { Lang, Currency, UserProfile, PriceAlert } from '../types';
import { DICTIONARY, REGIONAL_DEFAULTS, CURRENCY_SYMBOLS, EXCHANGE_RATES } from '../data';

interface SettingsScreenProps {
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
  onLogAction: (action: string, detailsEn: string, detailsAr: string, status?: 'success' | 'warning' | 'info' | 'error') => void;
}

export default function SettingsScreen({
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
  onLogAction
}: SettingsScreenProps) {
  const isRtl = lang === 'ar';
  const dict = DICTIONARY[lang];

  const [name, setName] = useState(profile.name);
  const [email, setEmail] = useState(profile.email);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({ name, email });
    setSaveSuccess(true);
    onLogAction(
      'PROFILE_UPDATE',
      `Updated profile contacts: Name: "${name}", Email: "${email}"`,
      `تم تحديث بيانات الملف الشخصي: الاسم: "${name}"، البريد: "${email}"`,
      'success'
    );
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  const handleCountryChange = (targetCode: string) => {
    const config = REGIONAL_DEFAULTS[targetCode];
    if (config) {
      onUpdateCountryDetail(targetCode, config.currency);
      onLogAction(
        'CURRENCY_CHANGE',
        `Country preferences updated to: ${config.nameEn} (Currency: ${config.currency}, Base tax: ${(config.taxRate*100)}%)`,
        `تم تعديل تفضيلات الدولة والمنطقة إلى: ${config.nameAr} (العملة: ${config.currency}، الرسوم: ${(config.taxRate*100)}%)`,
        'success'
      );
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8" id="settings-screen-container">
      <div>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          {isRtl ? 'تحكم ببيانات حسابك واللغة والمظهر وتفضيلات الشحن والتحويلات للعملات المحلية' : 'Manage your system configurations, user-preferences, light/dark interface, and active alerts.'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Profile Card & Language Box */}
        <div className="md:col-span-2 space-y-6">
          
          {/* Form profile */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 rounded-2xl p-6 shadow-sm">
            <h2 className="text-base sm:text-lg font-extrabold text-slate-800 dark:text-slate-100 mb-4 flex items-center gap-2 border-b border-slate-100 dark:border-slate-800/60 pb-3">
              <User className="w-5 h-5 text-brand" />
              {dict.profileSection}
            </h2>

            <form onSubmit={handleProfileSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">
                    {dict.profileName}
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500"
                    id="profile-name-input"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">
                    {dict.profileEmail}
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500"
                    id="profile-email-input"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                {saveSuccess ? (
                  <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5 animate-pulse">
                    <Check className="w-4 h-4" />
                    {isRtl ? 'تم تحديث الملف بنجاح!' : 'Profile saved successfully!'}
                  </span>
                ) : <div />}
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold text-white bg-brand hover:bg-brand-hover active:scale-95 rounded-xl transition-all shadow-sm cursor-pointer"
                  id="profile-submit-btn"
                >
                  {dict.saveText}
                </button>
              </div>
            </form>
          </div>

          {/* Settings Section: Regional & Visual Parameters */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 rounded-2xl p-6 shadow-sm">
            <h2 className="text-base sm:text-lg font-extrabold text-slate-800 dark:text-slate-100 mb-4 flex items-center gap-2 border-b border-slate-100 dark:border-slate-800/60 pb-3">
              <DollarSign className="w-5 h-5 text-brand" />
              {isRtl ? 'التفضيلات والمظهر واللغة' : 'Preferences, Display Theme & Language'}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Language Picker */}
              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                  {dict.langOverride}
                </label>
                <select
                  value={lang}
                  onChange={(e) => {
                    const l = e.target.value as Lang;
                    onUpdateLang(l);
                    onLogAction(
                      'LANG_CHANGE',
                      `Language overridden manually to "${l === 'ar' ? 'Arabic (RTL)' : 'English (LTR)'}"`,
                      `تم تغيير واجهة اللغة يدوياً إلى "${l === 'ar' ? 'العربية (RTL)' : 'الإنجليزية (LTR)'}"`,
                      'info'
                    );
                  }}
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-brand"
                  id="settings-lang-select"
                >
                  <option value="en">English (LTR) - الإنجليزية</option>
                  <option value="ar">العربية (RTL) - Arabic</option>
                </select>
              </div>

              {/* Theme Settings Dark Mode directly inside settings */}
              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                  {isRtl ? 'مظهر الشاشة بالتطبيق' : 'Screen Theme Mode'}
                </label>
                <button
                  onClick={onToggleDarkMode}
                  className="w-full flex items-center justify-between px-3.5 py-2 rounded-xl border border-[#D4AF37] hover:border-white bg-[#0c152b] hover:bg-[#080d1a] text-[#D4AF37] text-sm font-bold transition-all cursor-pointer shadow-inner"
                  id="settings-theme-toggle-btn"
                  type="button"
                >
                  <span>{darkMode ? dict.lightMode : dict.darkMode}</span>
                  {darkMode ? <Sun className="w-4.5 h-4.5 text-amber-500 animate-spin" /> : <Moon className="w-4.5 h-4.5" />}
                </button>
              </div>

              {/* Country Picker */}
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                  {dict.countryCurrency}
                </label>
                <select
                  value={countryCode}
                  onChange={(e) => handleCountryChange(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-brand"
                  id="settings-country-select"
                >
                  {Object.entries(REGIONAL_DEFAULTS).map(([code, config]) => (
                    <option key={code} value={code}>
                      {isRtl ? config.nameAr : config.nameEn} ({config.currency})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Quick Regional Specs Summary indicator */}
            <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-100 dark:border-slate-900 mt-6 grid grid-cols-3 gap-2 text-center text-xs">
              <div>
                <span className="text-slate-400 block">{isRtl ? 'العملة الإفتراضية' : 'Base Currency'}</span>
                <strong className="text-slate-800 dark:text-slate-200 font-mono text-sm">{currency}</strong>
              </div>
              <div>
                <span className="text-slate-400 block">{isRtl ? 'حجم الضريبة' : 'Regional VAT/Tax'}</span>
                <strong className="text-slate-800 dark:text-slate-200 font-mono text-sm">
                  {((REGIONAL_DEFAULTS[countryCode]?.taxRate || 0)*100)}%
                </strong>
              </div>
              <div>
                <span className="text-slate-400 block">{isRtl ? 'الشحن الأساسي' : 'Base Global Shipping'}</span>
                <strong className="text-slate-800 dark:text-slate-200 font-mono text-sm">
                  {CURRENCY_SYMBOLS[currency][lang]}{( (REGIONAL_DEFAULTS[countryCode]?.defaultShippingUSD || 0) * EXCHANGE_RATES[currency] ).toFixed(0)}
                </strong>
              </div>
            </div>
          </div>
        </div>

        {/* Informative Side Bar */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-red-950 to-rose-950 text-white border border-red-500/20 rounded-2xl p-6 shadow-sm flex flex-col justify-between h-full min-h-[220px]">
            <div>
              <HelpCircle className="w-8 h-8 text-amber-500 mb-4" />
              <h3 className="font-extrabold text-white text-base leading-tight">
                {isRtl ? 'صُنع بدقة للمستهلك المتميز' : 'Aggregating Intelligent Data'}
              </h3>
              <p className="text-xs text-slate-350 mt-2 leading-relaxed">
                {isRtl ? 'يقوم IY بالبحث ومقارنة التفاصيل تلقائياً بالاستناد إلى عملة بلدك وقوانين الشحن والضريبة المحلية.' : 'IY parses multiple external platforms in five geographic networks to display fully aggregated shipping indices.'}
              </p>
            </div>
            <div className="mt-4 pt-4 border-t border-white/10 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-amber-500 flex-shrink-0" />
              <span className="text-[10px] text-amber-500 tracking-wider font-extrabold uppercase">
                {isRtl ? 'دقة مضمونة بنسبة 99٪' : '99.9% Fresh API feeds'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Dynamic Price Alerts Manager */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 rounded-2xl p-6 shadow-sm" id="alerts-manager-widget">
        <h2 className="text-base sm:text-lg font-extrabold text-slate-800 dark:text-slate-100 mb-4 flex items-center gap-2 border-b border-slate-100 dark:border-slate-800/60 pb-3">
          <Bell className="w-5 h-5 text-brand" />
          {dict.alertManagerSection}
        </h2>

        {priceAlerts.length === 0 ? (
          <div className="py-8 text-center text-slate-400 text-sm max-w-md mx-auto">
            <Bell className="w-8 h-8 text-slate-300 mx-auto mb-2" />
            <p className="leading-relaxed">{dict.noAlerts}</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs md:text-sm">
              <thead>
                <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 uppercase tracking-wider">
                  <th className="py-3 px-4 font-bold">{isRtl ? 'المنتج المتابع' : 'Monitored Product'}</th>
                  <th className="py-3 px-4 font-bold">{isRtl ? 'السعر المستهدف' : 'Target Baseline'}</th>
                  <th className="py-3 px-4 font-bold">{isRtl ? 'السعر الحالي' : 'Current Value'}</th>
                  <th className="py-3 px-4 font-bold text-center">{isRtl ? 'الإجراء' : 'Actions'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/40">
                {priceAlerts.map((alert) => {
                  const targetConverted = (alert.targetPriceUSD * EXCHANGE_RATES[currency]).toFixed(0);
                  const currentConverted = (alert.currentPriceUSD * EXCHANGE_RATES[currency]).toFixed(0);
                  const rateSymbol = CURRENCY_SYMBOLS[currency][lang];

                  return (
                    <tr key={alert.id} className="hover:bg-slate-50 dark:hover:bg-slate-950/25 transition-colors">
                      <td className="py-3 px-4 font-semibold text-slate-900 dark:text-slate-200">
                        {isRtl ? alert.productTitleAr : alert.productTitleEn}
                      </td>
                      <td className="py-3 px-4 text-brand dark:text-red-400 font-extrabold font-mono">
                        {isRtl ? `${targetConverted} ${rateSymbol}` : `${rateSymbol}${targetConverted}`}
                      </td>
                      <td className="py-3 px-4 text-slate-900 dark:text-slate-100 font-black font-mono">
                        {isRtl ? `${currentConverted} ${rateSymbol}` : `${rateSymbol}${currentConverted}`}
                      </td>
                      <td className="py-3 px-4 text-center">
                        <button
                          onClick={() => {
                            onDeleteAlert(alert.id);
                            onLogAction(
                              'PRICE_ALERT_DEL',
                              `Removed active price alert monitoring block for "${alert.productTitleEn}"`,
                              `تم إلغاء تتبع وإزالة تنبيه انخفاض السعر لمنتج "${alert.productTitleAr}"`,
                              'warning'
                            );
                          }}
                          className="p-1.5 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-lg transition-all cursor-pointer"
                          title={dict.deleteAlert}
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
        )}
      </div>
    </div>
  );
}
