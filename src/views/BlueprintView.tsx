import { useState } from 'react';
import { API_VERIFICATIONS, MANUAL_TEST_PLAN, PROJECT_MODULES } from '../data/blueprintData';
import type { Language } from '../types/workspace';

interface BlueprintViewProps {
  language: Language;
  manualTests: Record<string, 'pending' | 'passed' | 'failed'>;
  manualNotes: Record<string, string>;
  onSetTestStatus: (id: string, status: 'pending' | 'passed' | 'failed') => void;
  onUpdateTestNote: (id: string, note: string) => void;
}

export function BlueprintView({
  language,
  manualTests,
  manualNotes,
  onSetTestStatus,
  onUpdateTestNote,
}: BlueprintViewProps) {
  const isFa = language === 'fa';
  const [mvpOnly, setMvpOnly] = useState(false);

  const visibleModules = mvpOnly
    ? PROJECT_MODULES.filter((m) => m.isMvp)
    : PROJECT_MODULES;

  return (
    <div className="space-y-6">
      {/* Verified Telegram Bot API section */}
      <section className="space-y-3">
        <div>
          <h2 className="text-base font-semibold text-white">
            {isFa
              ? 'قابلیت‌های تأیید‌شده Bot API و aiogram 3.34.0'
              : 'Verified Telegram Bot API & aiogram 3.34.0 Support'}
          </h2>
          <p className="text-xs text-violet-200/65 mt-0.5">
            {isFa
              ? 'مستندشده بر اساس تغییرات رسمی Telegram Bot API و نسخه نصب‌شده در .venv شما.'
              : 'Verified against the official Bot API changelog and aiogram 3.34.0 detected in your pytest output.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {API_VERIFICATIONS.map((entry) => (
            <div key={entry.area} className="acrylic-surface rounded-xl p-5 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-white">{entry.area}</h3>
                <span className="text-[11px] text-emerald-300 font-medium">
                  {isFa ? 'تأیید‌شده' : 'Verified'}
                </span>
              </div>
              <p className="text-xs text-violet-200/70 leading-relaxed">
                {isFa ? entry.notesFa : entry.notesEn}
              </p>
              <div className="text-[11px] font-mono text-violet-100/85 leading-relaxed pt-1" dir="ltr">
                {entry.symbols.join(' · ')}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Manual Telegram Test Plan */}
      <section className="space-y-3">
        <div>
          <h2 className="text-base font-semibold text-white">
            {isFa
              ? 'چک‌لیست تست دستی واقعی با @Nixotellbot'
              : 'Manual Telegram Verification Plan (@Nixotellbot)'}
          </h2>
          <p className="text-xs text-violet-200/65 mt-0.5">
            {isFa
              ? 'این ۶ مورد قابل شبیه‌سازی با mock نیستند و باید روی تلگرام واقعی بررسی شوند.'
              : 'These six flows cannot be mocked in pytest and require live verification against Telegram.'}
          </p>
        </div>

        <div className="acrylic-surface rounded-xl divide-y divide-violet-200/10">
          {MANUAL_TEST_PLAN.map((test) => {
            const state = manualTests[test.id] || 'pending';
            return (
              <div
                key={test.id}
                className="p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3"
              >
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="text-sm font-medium text-white">
                    {isFa ? test.titleFa : test.titleEn}
                  </div>
                  <p className="text-xs text-violet-200/65 leading-relaxed">
                    {isFa ? test.detailFa : test.detailEn}
                  </p>
                  <input
                    type="text"
                    value={manualNotes[test.id] || ''}
                    onChange={(e) => onUpdateTestNote(test.id, e.target.value)}
                    placeholder={isFa ? 'یادداشت نتیجه تست...' : 'Optional test result note...'}
                    className="mt-1.5 w-full max-w-md h-8 px-2.5 rounded-lg bg-black/25 border border-violet-200/10 text-xs text-white placeholder:text-violet-200/35 focus:outline-none focus:ring-2 focus:ring-violet-400/55"
                  />
                </div>

                <div className="flex items-center gap-1 p-1 rounded-lg bg-black/30 border border-violet-200/10 shrink-0 self-start lg:self-center">
                  {([
                    { value: 'pending', label: isFa ? 'در انتظار' : 'Pending' },
                    { value: 'passed', label: isFa ? 'موفق' : 'Passed' },
                    { value: 'failed', label: isFa ? 'ناموفق' : 'Failed' },
                  ] as const).map((opt) => {
                    const active = state === opt.value;
                    const activeClass =
                      opt.value === 'passed'
                        ? 'bg-emerald-500/25 text-emerald-200'
                        : opt.value === 'failed'
                          ? 'bg-rose-500/25 text-rose-200'
                          : 'bg-violet-500/30 text-white';
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => onSetTestStatus(test.id, opt.value)}
                        className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                          active ? activeClass : 'text-violet-200/65 hover:text-white'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 22-Module Architecture Explorer */}
      <section className="space-y-3">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div>
            <h2 className="text-base font-semibold text-white">
              {isFa ? 'معماری ۲۲ ماژول NIXO Tele Assist' : 'Modular Architecture Map (22 Modules)'}
            </h2>
            <p className="text-xs text-violet-200/65 mt-0.5">
              {isFa
                ? 'کاملاً مستقل از Nixo MT5 · با جداسازی کامل Bot API و Telethon'
                : 'Standalone from Nixo MT5 · strict separation between Bot API and Telethon'}
            </p>
          </div>
          <div className="flex items-center gap-1 p-1 rounded-lg bg-black/25 border border-violet-200/10">
            <button
              type="button"
              onClick={() => setMvpOnly(false)}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                !mvpOnly ? 'bg-violet-500/30 text-white' : 'text-violet-200/70 hover:text-white'
              }`}
            >
              {isFa ? 'همه ۲۲ ماژول' : 'All 22'}
            </button>
            <button
              type="button"
              onClick={() => setMvpOnly(true)}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                mvpOnly ? 'bg-violet-500/30 text-white' : 'text-violet-200/70 hover:text-white'
              }`}
            >
              {isFa ? 'فقط هسته MVP' : 'MVP core'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
          {visibleModules.map((mod) => (
            <div key={mod.path} className="acrylic-surface rounded-xl p-4 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-medium text-white" dir="ltr">
                  {mod.path}
                </span>
                <span className="text-[11px] text-violet-200/55">
                  {mod.phase}
                  {mod.isMvp ? ' · MVP' : ''}
                </span>
              </div>
              <p className="text-xs text-violet-200/70 leading-relaxed">
                {isFa ? mod.descriptionFa : mod.descriptionEn}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
