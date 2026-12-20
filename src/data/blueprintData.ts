import type { ApiVerificationEntry, ManualTestItem, ModuleInfo } from '../types/workspace';

export const API_VERIFICATIONS: ApiVerificationEntry[] = [
  {
    area: 'Rich Messages',
    symbols: [
      'InputRichMessage',
      'sendRichMessage',
      'sendRichMessageDraft',
      'InputRichBlockTable',
      'InputRichBlockExpandableBlockQuotation',
      'InputRichBlockDocument',
      'InputRichBlockButtons',
      'InputRichMessageContent',
    ],
    verifiedIn: 'Official Telegram Bot API changelog & aiogram 3.34.0',
    notesEn: 'Confirmed present in aiogram 3.34.0 (matches .venv plugin version from pytest output). Verify real client rendering on Desktop, Android, and iOS.',
    notesFa: 'در Bot API رسمی و aiogram 3.34.0 (نسخه نصب‌شده در .venv) تأیید شد. رندر واقعی در کلاینت‌ها باید دستی تست شود.',
  },
  {
    area: 'Guest Mode',
    symbols: [
      'Update.guest_message',
      'Message.guest_query_id',
      'Message.guest_bot_caller_user',
      'Message.guest_bot_caller_chat',
      'SentGuestMessage',
      'answerGuestQuery',
    ],
    verifiedIn: 'Official Telegram Bot API changelog',
    notesEn: 'Confirmed present in the official Bot API changelog. Requires manual mention test in a chat where @Nixotellbot is not a member.',
    notesFa: 'در تغییرات رسمی Bot API تأیید شد. نیاز به تست واقعی در چتی که ربات عضو آن نیست دارد.',
  },
];

export const PROJECT_MODULES: ModuleInfo[] = [
  { path: 'app/core/', phase: 'Phase 3', descriptionEn: 'i18n (fa/en), shared exceptions, logging helpers', descriptionFa: 'چندزبانه‌سازی فارسی/انگلیسی و خطاهای مشترک', isMvp: true },
  { path: 'app/telegram/bot/', phase: 'Phase 3', descriptionEn: 'aiogram 3.34 Bot API handlers, inline, Guest Mode, Stars', descriptionFa: 'هندلرهای Bot API شامل چت، اینلاین، Guest Mode و پرداخت', isMvp: true },
  { path: 'app/telegram/telethon/', phase: 'Phase 6', descriptionEn: 'Strictly separated MTProto listener & incremental sync', descriptionFa: 'اتصال جداگانه MTProto برای کانال‌ها و همگام‌سازی' },
  { path: 'app/ai/', phase: 'Phase 4', descriptionEn: 'Provider router, adapters, PromptShield, usage tracking', descriptionFa: 'روتر ارائه‌دهندگان AI، آداپترها و دفاع در برابر تزریق پرامپت', isMvp: true },
  { path: 'app/memory/', phase: 'Phase 3', descriptionEn: 'Isolated personal and group long-term memory', descriptionFa: 'حافظه بلندمدت کاملاً ایزوله کاربر و گروه', isMvp: true },
  { path: 'app/onboarding/', phase: 'Phase 3', descriptionEn: 'Optional step-by-step profile setup & minor safeguards', descriptionFa: 'راه‌اندازی اختیاری اولیه و محافظت کاربران زیر ۱۸ سال', isMvp: true },
  { path: 'app/briefing/', phase: 'Phase 8', descriptionEn: 'Personalized timezone-aware Daily Briefing engine', descriptionFa: 'گزارش روزانه شخصی‌سازی‌شده با منطقه زمانی کاربر', isMvp: true },
  { path: 'app/rich_output/', phase: 'Phase 4', descriptionEn: 'Tables, PDF/DOCX exports, safe Telegram splitting', descriptionFa: 'جداول، خروجی PDF/DOCX و تقسیم امن پیام', isMvp: true },
  { path: 'app/referrals/', phase: 'Phase 3', descriptionEn: 'Two-way referral rewards with abuse scoring', descriptionFa: 'سیستم دعوت دوطرفه با کنترل تقلب و سوءاستفاده', isMvp: true },
  { path: 'app/subscriptions/', phase: 'Phase 9', descriptionEn: 'Configurable FREE/BASIC/PRO/PREMIUM/BUSINESS plans', descriptionFa: 'پلن‌های قابل تنظیم بدون قیمت یا ویژگی hardcoded', isMvp: true },
  { path: 'app/payments/', phase: 'Phase 10', descriptionEn: 'Official Telegram Stars (XTR) & optional crypto gate', descriptionFa: 'پرداخت رسمی Stars با idempotency و ماژول اختیاری کریپتو', isMvp: true },
  { path: 'app/archive/', phase: 'Phase 7', descriptionEn: 'Message archiving, deduplication, encrypted backups', descriptionFa: 'آرشیو پیام‌ها، حذف تکراری و بکاپ رمزنگاری‌شده' },
  { path: 'app/search/', phase: 'Phase 7', descriptionEn: 'SQLite FTS5 / Postgres search with Persian normalization', descriptionFa: 'جستجوی تمام‌متن فارسی و انگلیسی' },
  { path: 'app/reports/', phase: 'Phase 8', descriptionEn: 'Daily, weekly, topic, and multi-source summaries', descriptionFa: 'گزارش‌های روزانه، هفتگی و موضوعی' },
  { path: 'app/scheduler/', phase: 'Phase 8', descriptionEn: 'APScheduler jobs, reminders, DST-safe delivery', descriptionFa: 'زمان‌بند وظایف و یادآورها با پشتیبانی DST' },
  { path: 'app/tasks/', phase: 'Phase 11', descriptionEn: 'Natural-language tasks, priorities, snooze/done', descriptionFa: 'وظایف و یادآورهای هوشمند با دکمه یادآوری مجدد' },
  { path: 'app/content/', phase: 'Phase 11', descriptionEn: 'Content Factory for drafts (LinkedIn, X, scripts)', descriptionFa: 'کارخانه محتوا برای تولید پیش‌نویس‌های قابل ویرایش' },
  { path: 'app/media/', phase: 'Phase 11', descriptionEn: 'GIF, image, authorized music discovery, voice STT/TTS', descriptionFa: 'جستجوی رسانه، متن به صوت و تبدیل صوت به متن' },
  { path: 'app/groups/', phase: 'Phase 11', descriptionEn: 'Privacy-safe group assistant & optional moderation', descriptionFa: 'دستیار گروه با رعایت حریم خصوصی و ابزار مدیریت اختیاری' },
  { path: 'app/crm/', phase: 'Phase 12', descriptionEn: 'Private per-user contact notes & follow-ups', descriptionFa: 'CRM شخصی و یادآور پیگیری مخاطبان' },
  { path: 'app/integrations/', phase: 'Phase 12', descriptionEn: 'Per-user encrypted OAuth (Calendar, Gmail, Notion, Sheets)', descriptionFa: 'یکپارچه‌سازی‌های رمزنگاری‌شده Google و Notion' },
  { path: 'app/admin/', phase: 'Phase 13', descriptionEn: 'Owner-only health, quotas, AI costs, audit logs', descriptionFa: 'پنل مدیریتی مالک برای سلامت سیستم و هزینه‌ها' },
];

export const MANUAL_TEST_PLAN: ManualTestItem[] = [
  {
    id: 'rich-render',
    titleEn: 'Rich Messages & tables on real Telegram clients',
    titleFa: 'نمایش واقعی Rich Messages و جداول در کلاینت‌های تلگرام',
    detailEn: 'Verify sendRichMessage / InputRichBlockTable on Desktop, Android, and iOS; confirm plain-text fallback on older clients.',
    detailFa: 'تست روی دسکتاپ، اندروید و iOS و اطمینان از fallback به متن ساده.',
  },
  {
    id: 'guest-mode',
    titleEn: 'Guest Mode mention without group membership',
    titleFa: 'تست Guest Mode با منشن در چتی که ربات عضو آن نیست',
    detailEn: 'Mention @Nixotellbot in a chat where the bot is not added; confirm Update.guest_message and answerGuestQuery.',
    detailFa: 'منشن @Nixotellbot و بررسی دریافت Update.guest_message و پاسخ answerGuestQuery.',
  },
  {
    id: 'inline-feedback',
    titleEn: 'Inline mode latency & /setinlinefeedback',
    titleFa: 'سرعت حالت Inline و فعال‌سازی /setinlinefeedback',
    detailEn: 'Ensure /setinlinefeedback is enabled in @BotFather; verify typing does not charge credits until ChosenInlineResult.',
    detailFa: 'بررسی عدم کسر اعتبار هنگام تایپ و کسر فقط پس از ChosenInlineResult.',
  },
  {
    id: 'stars-lifecycle',
    titleEn: 'Telegram Stars (XTR) payment & refund cycle',
    titleFa: 'چرخه کامل پرداخت و بازپرداخت Telegram Stars',
    detailEn: 'Test PreCheckoutQuery -> SuccessfulPayment -> BotSubscriptionUpdated -> refundStarPayment.',
    detailFa: 'تست واقعی مراحل پیش‌پرداخت، پرداخت موفق، تمدید و استرداد.',
  },
  {
    id: 'group-admin-proof',
    titleEn: 'Group admin/member verification',
    titleFa: 'بررسی مجوز ادمین و عضویت برای گزارش‌های زمان‌بندی‌شده',
    detailEn: 'Verify getChatMember proof for ScheduledReport targets and confirm privacy-mode mention handling.',
    detailFa: 'تست getChatMember و رفتار حریم خصوصی ربات در گروه.',
  },
  {
    id: 'telethon-live',
    titleEn: 'Telethon MTProto login & active-source filter',
    titleFa: 'ورود MTProto در Telethon و فیلتر منابع فعال',
    detailEn: 'Test 2FA/QR login, verify NewMessage only archives active sources, and check FloodWait handling.',
    detailFa: 'بررسی لاگین 2FA، آرشیو فقط منابع فعال و مدیریت FloodWait.',
  },
];
