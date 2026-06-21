import { useState } from 'react';
import { motion } from 'motion/react';
import {
  UserCheck, ShieldAlert, BarChart3, ListCollapse, Database, Cpu, RefreshCw, Download, Play, CheckCircle2, AlertTriangle, Info, ToggleLeft, ToggleRight
} from 'lucide-react';
import { Lang, Currency, UserRole, ActivityLog, SyncIntegration, BackupHistoryItem, AnalyticsSummary } from '../types';
import { EXCHANGE_RATES, CURRENCY_SYMBOLS, DICTIONARY, INITIAL_INTEGRATIONS } from '../data';

interface AnalyticsDashboardProps {
  lang: Lang;
  currency: Currency;
  activeRole: UserRole;
  onChangeRole: (newRole: UserRole) => void;
  activityLogs: ActivityLog[];
  onClearLogs: () => void;
  analytics: AnalyticsSummary;
  integrations: SyncIntegration[];
  onToggleIntegration: (id: string) => void;
  onSyncIntegration: (id: string) => void;
  backupsHistory: BackupHistoryItem[];
  onTriggerBackup: () => void;
  onLogAction: (action: string, detailsEn: string, detailsAr: string, status?: 'success' | 'warning' | 'info' | 'error') => void;
}

export default function AnalyticsDashboard({
  lang,
  currency,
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
  onLogAction
}: AnalyticsDashboardProps) {
  const isRtl = lang === 'ar';
  const dict = DICTIONARY[lang];

  // Search/Filter state for activity logs
  const [roleFilter, setRoleFilter] = useState<string>('all');
  const [actionFilter, setActionFilter] = useState<string>('all');
  const [isBackingUp, setIsBackingUp] = useState(false);

  // Convert savings metric to preferred currency
  const currencySymbol = CURRENCY_SYMBOLS[currency][lang];
  const convertedSavings = (analytics.estimatedSavingsUSD * EXCHANGE_RATES[currency]).toFixed(0);

  // Filtered activity logs list
  const filteredLogs = activityLogs.filter((log) => {
    if (roleFilter !== 'all' && log.role !== roleFilter) return false;
    if (actionFilter !== 'all' && log.action !== actionFilter) return false;
    return true;
  });

  // Unique actions in logs for filtering
  const logActions = Array.from(new Set(activityLogs.map((log) => log.action)));

  // Trigger manual cloud backup simulation with animation loaders
  const handleBackupNow = () => {
    setIsBackingUp(true);
    onLogAction(
      'BACKUP_TRIGGER',
      'Manual backup initialization procedure executed by Administrator.',
      'تم بدء إجراء النسخ الاحتياطي اليدوي للأرشيف من قِبل المسؤول.',
      'info'
    );

    setTimeout(() => {
      onTriggerBackup();
      setIsBackingUp(false);
      onLogAction(
        'BACKUP_COMPLETED',
        'Global cloud database backup package compressed and successfully stored in AWS S3 region (344.2 KB archive generated).',
        'اكتمل ضغط حزمة النسخ الاحتياطي السحابي العام وحُفظ بنجاح في مخزن AWS S3 (تم توليد أرشيف بحجم 344.2 كيلوبايت).',
        'success'
      );
    }, 2000);
  };

  // Automated Data Exporting Logic - Creates native browser downloads
  const handleExport = (format: 'csv_en' | 'csv_ar' | 'json' | 'txt') => {
    let outputString = '';
    let mimeType = 'text/plain';
    let fileExtension = 'txt';

    if (format === 'csv_en') {
      outputString = 'ID,Timestamp,Email,Role,Action,Details_EN,Status\n' +
        activityLogs.map(l => `"${l.id}","${l.timestamp}","${l.userEmail}","${l.role}","${l.action}","${l.detailsEn}","${l.status}"`).join('\n');
      mimeType = 'text/csv';
      fileExtension = 'csv';
    } 
    else if (format === 'csv_ar') {
      outputString = 'المعرف,الوقت,البريد الالكتروني,الصلاحية,العملية,التفاصيل_بالعربية,الحالة\n' +
        activityLogs.map(l => `"${l.id}","${l.timestamp}","${l.userEmail}","${l.role}","${l.action}","${l.detailsAr}","${l.status}"`).join('\n');
      mimeType = 'text/csv;charset=utf-8';
      fileExtension = 'csv';
    } 
    else if (format === 'json') {
      outputString = JSON.stringify({
        app: 'IY',
        report_timestamp: new Date().toISOString(),
        analytics_summary: {
          clicks_ctr: analytics.totalClicks,
          estimated_savings_usd: analytics.estimatedSavingsUSD,
          alerts_count: analytics.alertsCreated,
        },
        integrations: integrations,
        activity_logs: activityLogs
      }, null, 2);
      mimeType = 'application/json';
      fileExtension = 'json';
    } 
    else {
      outputString = `SMARTSHOP ADMINISTRATIVE REPORT\nDate: ${new Date().toLocaleDateString()}\n\n` +
        `Total Platform Clicks: ${analytics.totalClicks}\n` +
        `Total Tracked Price Alerts: ${analytics.alertsCreated}\n` +
        `Total Savings: $${analytics.estimatedSavingsUSD}\n\n` +
        `LOGS SUMMARY:\n` +
        activityLogs.map(l => `[${l.timestamp}] [${l.role.toUpperCase()}] ${l.action} - ${l.detailsEn}`).join('\n');
    }

    // Set up Blob
    const blob = new Blob([outputString], { type: `${mimeType};charset=utf-8` });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `smartshop_report_${new Date().getTime()}.${fileExtension}`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    onLogAction(
      'EXPORT_REPORT',
      `Exported operational report format: ${format.toUpperCase()}`,
      `تم تصدير تقرير عمليات النظام بصيغة: ${format.toUpperCase()}`,
      'success'
    );
  };

  return (
    <div className="space-y-8" id="admin-dashboard-root">
      
      {/* Role-Based Access controls header bar */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
        <div>
          <h2 className="text-lg font-black text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-brand" />
            {dict.roleSelector}
          </h2>
          <p className="text-xs text-slate-400">
            {isRtl ? 'غيّر مستوى الصلاحية للمحاكاة واختبار تقييد ومعاينة لوحة عمليات سمارت شوب' : 'Cycle system access roles to evaluate security boundaries and admin reporting blocks.'}
          </p>
        </div>

        <div className="flex bg-slate-100 dark:bg-slate-950 p-1.5 rounded-xl border border-slate-200/20 dark:border-slate-800/40">
          {(['admin', 'merchant', 'user'] as UserRole[]).map((r) => (
            <button
              key={r}
              onClick={() => {
                onChangeRole(r);
                onLogAction(
                  'ROLE_SWITCH',
                  `Switched dynamic role interface level to "${r.toUpperCase()}"`,
                  `تم تحويل واجهة صلاحية المستخدم الحالية إلى "${r === 'admin' ? 'مدير نّظام' : r === 'merchant' ? 'تاجر شريك' : 'مستهلك عادي'}"`,
                  'info'
                );
              }}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                activeRole === r
                  ? 'bg-brand text-white shadow'
                  : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              {r === 'admin' ? (isRtl ? 'مسؤول النظام' : 'Admin') : r === 'merchant' ? (isRtl ? 'التاجر الشريك' : 'Merchant') : (isRtl ? 'المستخدم' : 'User')}
            </button>
          ))}
        </div>
      </div>

      {/* Access Denied Shield for Standard Users */}
      {activeRole === 'user' ? (
        <div className="bg-slate-100 dark:bg-slate-950 p-12 text-center rounded-3xl border border-dashed border-slate-200 dark:border-slate-800 max-w-2xl mx-auto space-y-4" id="access-denied-block">
          <div className="w-16 h-16 rounded-full bg-rose-50 dark:bg-rose-950/20 text-rose-500 flex items-center justify-center mx-auto shadow-sm">
            <ShieldAlert className="w-8 h-8 animate-pulse" />
          </div>
          <h3 className="text-xl font-bold text-slate-800 dark:text-slate-150">
            {isRtl ? 'صلاحيات غير كافية للمعاينة' : 'Administrative Clearance Required'}
          </h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
            {isRtl 
              ? 'تتطلب صفحة العمليات هذه صلاحيات مسؤول النظام أو التاجر الشريك لمعاينة تحليلات الإحالة وتغيير مزامنة الـ APIs والنسخ الاحتياطي. استخدم الشريط العلوي لتغيير صلاحيتك إلى "Admin".'
              : 'This reporting console is privileged. Switch your system role to "Admin" or "Merchant" using the credentials bar above to explore clicks, export reports, and mock backing up operations.'}
          </p>
        </div>
      ) : (
        <>
          {/* Main Dashboard metrics statistics blocks */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4" id="analytics-grid-stat">
            
            {/* Click Metric */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 p-5 rounded-2xl shadow-sm flex flex-col justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
                {dict.clicksMetric}
              </span>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-2xl font-black text-slate-900 dark:text-slate-50 font-mono">
                  {analytics.totalClicks}
                </span>
                <span className="text-[10px] text-emerald-500 font-bold bg-emerald-50 dark:bg-emerald-950/45 px-1.5 py-0.5 rounded">
                  +12.4%
                </span>
              </div>
            </div>

            {/* Savings Metric */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 p-5 rounded-2xl shadow-sm flex flex-col justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
                {dict.savingsMetric}
              </span>
              <div className="mt-2 flex items-baseline gap-1">
                <span className="text-2xl font-black text-brand dark:text-red-400 font-mono">
                  {isRtl ? `${convertedSavings} ${currencySymbol}` : `${currencySymbol}${convertedSavings}`}
                </span>
                <span className="text-[10px] text-brand dark:text-red-400 font-mono block">
                  ({currency})
                </span>
              </div>
            </div>

            {/* Price Alerts Metric */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 p-5 rounded-2xl shadow-sm flex flex-col justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
                {dict.alertsMetric}
              </span>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-2xl font-black text-slate-900 dark:text-slate-50 font-mono">
                  {analytics.alertsCreated}
                </span>
                <span className="text-xs text-slate-400">
                  {isRtl ? 'تنبيه نشط' : 'active alerts'}
                </span>
              </div>
            </div>

            {/* Backups executed metric */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 p-5 rounded-2xl shadow-sm flex flex-col justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
                {dict.backupsMetric}
              </span>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-2xl font-black text-slate-900 dark:text-slate-50 font-mono">
                  {analytics.backupsExecuted}
                </span>
                <span className="text-[10px] text-slate-400 bg-slate-50 dark:bg-slate-950 px-2 py-0.5 rounded border border-slate-100 dark:border-slate-800/60 font-medium">
                  {isRtl ? 'سليم سحابي' : 'Cloud solid'}
                </span>
              </div>
            </div>
          </div>

          {/* Sub-panels Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Visual Analytics bars block */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 p-6 rounded-2xl shadow-sm space-y-6">
              <h3 className="font-extrabold text-[#172554] dark:text-slate-100 text-sm flex items-center gap-2 uppercase tracking-wider border-b border-slate-100 dark:border-slate-800/65 pb-3">
                <BarChart3 className="w-5 h-5 text-brand" />
                {dict.categoryShare}
              </h3>

              {/* Responsive Category progress levels */}
              <div className="space-y-4">
                {Object.entries(analytics.byCategory).map(([cat, count]) => {
                  const maxCount = Math.max(...Object.values(analytics.byCategory)) || 1;
                  const percent = Math.round((count / maxCount) * 100);
                  const titleKey = cat === 'electronics' ? dict.electronics : cat === 'fashion' ? dict.fashion : dict.home;
                  
                  return (
                    <div key={cat} className="space-y-1">
                      <div className="flex justify-between text-xs font-bold">
                        <span className="text-slate-700 dark:text-slate-300">{titleKey}</span>
                        <span className="text-slate-500 font-mono">{count} searches</span>
                      </div>
                      <div className="h-2 w-full bg-slate-100 dark:bg-slate-950 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-brand to-rose-500 rounded-full transition-all duration-1000"
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Click breakdown by Store */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                <h4 className="text-xs font-bold uppercase text-slate-400 mb-3 block">
                  {dict.storeClicks}
                </h4>
                <div className="space-y-2 text-xs">
                  {Object.entries(analytics.byStore).map(([store, clicks]) => (
                    <div key={store} className="flex items-center justify-between py-1 border-b border-slate-50 dark:border-slate-800/40 font-mono">
                      <span className="text-slate-600 dark:text-slate-400 font-bold">{store}</span>
                      <span className="text-slate-900 dark:text-slate-100 font-black">{clicks} clicks</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Dynamic scheduled backups & Connected Services integrations */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Only full Administrator can manage backups and trigger APIs */}
              {activeRole === 'merchant' ? (
                <div className="bg-amber-50/50 dark:bg-amber-950/10 border border-amber-200/50 dark:border-amber-900/40 p-5 rounded-2xl flex items-start gap-3">
                  <ShieldAlert className="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="text-xs font-bold text-amber-800 dark:text-amber-400 uppercase tracking-widest">
                      {isRtl ? 'صلاحيات تاجر شريك مقيدة' : 'Partner Merchant View'}
                    </h4>
                    <p className="text-xs text-amber-600 dark:text-amber-500 leading-relaxed mt-1">
                      {isRtl 
                        ? 'بصفتك تاجر شريك، يحق لك تتبع إجمالي الزيارات ومعدل نقرات الشراء على منتجاتك، ولكن إدارة النسخ والربط الخارجي بالـ APIs محجوبة وتقتصر على "Admin".'
                        : 'As a partner merchant, you have read-only access to shopper statistics and click rates. API integrations configuration and cloud backups executing are restricted to primary Workspace Administrators.'}
                    </p>
                  </div>
                </div>
              ) : (
                <>
                  {/* Automated Backups panel */}
                  <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 p-6 rounded-2xl shadow-sm" id="data-backups-widget">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 border-b border-slate-100 dark:border-slate-800/65 pb-3">
                      <h3 className="font-extrabold text-[#172554] dark:text-slate-100 text-sm flex items-center gap-2 uppercase tracking-wide">
                        <Database className="w-5 h-5 text-brand" />
                        {dict.backupSectionTitle}
                      </h3>
                      <button
                        onClick={handleBackupNow}
                        disabled={isBackingUp}
                        className={`w-full sm:w-auto px-4 py-2 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 dark:bg-brand dark:hover:bg-brand-hover rounded-xl transition-all shadow-sm flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50`}
                      >
                        {isBackingUp ? (
                          <>
                            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                            {isRtl ? 'جاري النسخ والضغط السحابي...' : 'Backing up S3...'}
                          </>
                        ) : (
                          <>
                            <Play className="w-3 h-3 text-emerald-400 fill-emerald-400" />
                            {dict.backupNowBtn}
                          </>
                        )}
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                      <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-100 dark:border-slate-900/60">
                        <span className="text-slate-400 block mb-0.5">{dict.backupStatus}</span>
                        <strong className="text-emerald-500 font-bold flex items-center gap-1.5 font-sans">
                          <CheckCircle2 className="w-4 h-4" />
                          {isRtl ? 'مستقر ومتصل سحابياً' : 'Protected & Encrypted'}
                        </strong>
                        <span className="text-[10px] text-slate-400 block mt-2">
                          {isRtl ? 'أخر نسخ تلقائي: الساعة 4 صباحاً' : 'Automated Cron backup scheduled daily at 04:00 UTC'}
                        </span>
                      </div>
                      <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-100 dark:border-slate-900/60">
                        <span className="text-slate-400 block mb-0.5">{dict.backupScheduled}</span>
                        <strong className="text-slate-800 dark:text-slate-200 font-extrabold font-mono">
                          {isRtl ? 'مجدول كل 12 ساعة' : 'Every 12 Hours (Auto)'}
                        </strong>
                        <span className="text-[10px] text-slate-400 block mt-2">
                          {isRtl ? 'سيتم تشغيله تلقائياً بعد 4 ساعات' : 'Next cron: Triggering in approximately 4 hours'}
                        </span>
                      </div>
                    </div>

                    {/* Historical backup items */}
                    <div className="mt-4">
                      <h4 className="text-xs font-bold uppercase text-slate-400 mb-2 block">
                        {isRtl ? 'سجل النسخ الاحتياطية وسلامة الملف المولد' : 'Local Sandbox Backup History Archive'}
                      </h4>
                      <div className="space-y-2">
                        {backupsHistory.map((backup) => (
                          <div key={backup.id} className="p-2.5 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-900 flex items-center justify-between text-[11px] font-mono">
                            <div className="truncate pr-4 text-slate-600 dark:text-slate-300">
                              {backup.fileName}
                            </div>
                            <div className="flex items-center gap-3">
                              <span className="text-slate-400">{backup.size}</span>
                              <span className="bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400 font-bold px-1.5 py-0.5 rounded text-[10px]">
                                {backup.status.toUpperCase()}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Connected Services APIs section */}
                  <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 p-6 rounded-2xl shadow-sm" id="integrations-services-widget">
                    <h3 className="font-extrabold text-[#172554] dark:text-slate-100 text-sm flex items-center gap-2 uppercase tracking-wide border-b border-slate-100 dark:border-slate-800/65 pb-3">
                      <Cpu className="w-5 h-5 text-brand" />
                      {dict.integrationSectionTitle}
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
                      {integrations.map((int) => (
                        <div
                          key={int.id}
                          className={`p-3.5 rounded-xl border flex flex-col justify-between h-36 ${
                            int.status === 'connected'
                              ? 'bg-slate-50 dark:bg-slate-950/40 border-teal-200/50 dark:border-teal-900/40'
                              : 'bg-slate-100/30 dark:bg-slate-950/10 border-slate-200/40 dark:border-slate-800/40'
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between">
                              <h4 className="font-extrabold text-slate-800 dark:text-slate-200 text-xs">
                                {int.name}
                              </h4>
                              <span className={`w-2 h-2 rounded-full ${int.status === 'connected' ? 'bg-emerald-500 animate-pulse' : 'bg-slate-400'}`} />
                            </div>
                            <span className="text-[10px] text-slate-400 block mt-1">
                              {isRtl ? 'أخر مزامنة:' : 'Last sync:'}{' '}
                              <strong className="font-mono text-[9px] text-slate-500">{int.lastSync}</strong>
                            </span>
                            <span className="text-[10px] text-slate-400 block font-mono">
                              {isRtl ? 'الحزم المرسلة:' : 'Payloads synched:'}{' '}
                              <strong>{int.syncCount}</strong>
                            </span>
                          </div>

                          <div className="flex gap-2 mt-3 pt-2 border-t border-slate-200/30">
                            {int.status === 'connected' && (
                              <button
                                onClick={() => onSyncIntegration(int.id)}
                                className="flex-1 py-1.5 text-[10px] font-bold bg-brand hover:bg-brand-hover text-white rounded-lg transition-all flex items-center justify-center gap-1 cursor-pointer"
                              >
                                <RefreshCw className="w-3 h-3" />
                                {isRtl ? 'مزامنة فورية' : 'Sync'}
                              </button>
                            )}
                            <button
                              onClick={() => {
                                onToggleIntegration(int.id);
                                onLogAction(
                                  'INTEGRATION_TOGGLE',
                                  `Dynamic third-party API target status toggled for: "${int.name}"`,
                                  `تم تعديل مفتاح ربط وتحويل الخدمة الخارجية إلى: "${int.name}"`,
                                  'warning'
                                );
                              }}
                              className={`flex-1 py-1.5 text-[10px] font-bold rounded-lg transition-all border cursor-pointer ${
                                int.status === 'connected'
                                  ? 'border-rose-200 text-rose-500 bg-rose-50/20 hover:bg-rose-50'
                                  : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-950'
                              }`}
                            >
                              {int.status === 'connected' ? dict.disconnectBtn : dict.connectBtn}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* User Log Activity Logs Filters & Scroll List views */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 p-6 rounded-2xl shadow-sm space-y-4" id="activity-logs-panel">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800/65 pb-3">
              <div>
                <h3 className="font-extrabold text-[#172554] dark:text-slate-100 text-sm flex items-center gap-2 uppercase tracking-wide">
                  <ListCollapse className="w-5 h-5 text-brand" />
                  {dict.activityLogsTitle}
                </h3>
                <p className="text-xs text-slate-400">
                  {isRtl ? 'مسح ورصد التفاعلات، إرسال الكوكيز، والتفاعلات الاستباقية للـ AI' : 'Audit logs, affiliate click callbacks, search triggers, and proactive backup notifications.'}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {/* Export Options dropdown */}
                <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-950 p-1 rounded-xl border border-slate-200/20">
                  <button
                    onClick={() => handleExport('csv_en')}
                    className="p-1.5 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1"
                    title={dict.exportEn}
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>EN</span>
                  </button>
                  <button
                    onClick={() => handleExport('csv_ar')}
                    className="p-1.5 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1"
                    title={dict.exportAr}
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>AR</span>
                  </button>
                  <button
                    onClick={() => handleExport('json')}
                    className="p-1.5 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-lg text-xs font-mono transition-all cursor-pointer"
                    title={dict.exportJSON}
                  >
                    JSON
                  </button>
                </div>

                <button
                  onClick={() => {
                    onClearLogs();
                    onLogAction(
                      'LOGS_CLEAR',
                      'Activity audit history was cleared by Administrator.',
                      'تم مسح سجل الرصد من قِبل المشرف العام.',
                      'warning'
                    );
                  }}
                  className="px-3.5 py-1.5 text-xs font-bold text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 border border-rose-200/40 dark:border-rose-900/30 rounded-xl transition-all cursor-pointer"
                >
                  {isRtl ? 'مسح السجلات' : 'Clear Logs'}
                </button>
              </div>
            </div>

            {/* Quick Filter Select boxes */}
            <div className="flex flex-wrap gap-3 text-xs">
              <div>
                <span className="text-slate-400 block mb-1">{dict.filterRole}</span>
                <select
                  value={roleFilter}
                  onChange={(e) => setRoleFilter(e.target.value)}
                  className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-300 text-xs"
                >
                  <option value="all">{isRtl ? 'جميع الصلاحيات' : 'All Roles'}</option>
                  <option value="admin">Admin</option>
                  <option value="merchant">Merchant</option>
                  <option value="user">User</option>
                </select>
              </div>
              <div>
                <span className="text-slate-400 block mb-1">{dict.filterAction}</span>
                <select
                  value={actionFilter}
                  onChange={(e) => setActionFilter(e.target.value)}
                  className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-300 text-xs"
                >
                  <option value="all">{isRtl ? 'جميع العمليات' : 'All Actions'}</option>
                  {logActions.map(action => (
                    <option key={action} value={action}>{action}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Activity Logs scrolling stage */}
            <div className="max-h-[300px] overflow-y-auto rounded-xl border border-slate-100 dark:border-slate-800 font-mono text-xs divide-y divide-slate-100 dark:divide-slate-800">
              {filteredLogs.length === 0 ? (
                <div className="p-8 text-center text-slate-400 italic">
                  {isRtl ? 'لا توجد سجلات مطابقة للتصفية الحالية' : 'No logs currently match filters.'}
                </div>
              ) : (
                filteredLogs.map((log) => {
                  const statusColors = {
                    success: 'text-emerald-500 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30',
                    warning: 'text-amber-500 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/30',
                    error: 'text-rose-500 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/30',
                    info: 'text-cyan-500 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-950/30',
                  };
                  return (
                    <div key={log.id} className="p-3 bg-slate-50/40 dark:bg-slate-950/20 hover:bg-slate-100/40 dark:hover:bg-slate-950/40 transition-colors flex flex-col md:flex-row md:items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[10px] text-slate-400">
                            {log.timestamp}
                          </span>
                          <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded tracking-wider ${statusColors[log.status] || 'bg-slate-100 text-slate-500'}`}>
                            {log.action}
                          </span>
                          <span className="text-slate-300">|</span>
                          <span className="text-slate-400 text-[10px] font-medium block">
                            {log.userEmail} ({log.role.toUpperCase()})
                          </span>
                        </div>
                        <p className="text-slate-700 dark:text-slate-300 text-[11px] leading-relaxed">
                          {isRtl ? log.detailsAr : log.detailsEn}
                        </p>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
