import { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { SPRINT_ITEMS } from '../data/sprintData';
import type { Language, ReviewState, SprintStatus } from '../types/workspace';

interface SprintViewProps {
  language: Language;
  reviewStates: Record<number, ReviewState>;
  onSetReviewState: (itemId: number, state: ReviewState) => void;
  onJumpToDecision: (decisionId: number) => void;
  onOpenExport: () => void;
}

type FilterMode = 'all' | SprintStatus;

export function SprintView({
  language,
  reviewStates,
  onSetReviewState,
  onJumpToDecision,
  onOpenExport,
}: SprintViewProps) {
  const isFa = language === 'fa';
  const [filter, setFilter] = useState<FilterMode>('all');
  const [query, setQuery] = useState('');

  const counts = useMemo(() => {
    const reviewed = SPRINT_ITEMS.filter(
      (i) => reviewStates[i.id] === 'reviewed' || reviewStates[i.id] === 'approved'
    ).length;
    const decisions = SPRINT_ITEMS.filter((i) => i.hasOwnerDecision).length;
    const verified = SPRINT_ITEMS.filter((i) => i.status === 'PARTIALLY-VERIFIED-API').length;
    return { total: SPRINT_ITEMS.length, reviewed, decisions, verified };
  }, [reviewStates]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SPRINT_ITEMS.filter((item) => {
      if (filter !== 'all' && item.status !== filter) return false;
      if (!q) return true;
      return (
        item.titleEn.toLowerCase().includes(q) ||
        item.titleFa.toLowerCase().includes(q) ||
        item.evidenceEn.toLowerCase().includes(q) ||
        item.files.some((f) => f.toLowerCase().includes(q)) ||
        String(item.id) === q
      );
    });
  }, [filter, query]);

  const filterTabs: { id: FilterMode; label: string }[] = [
    { id: 'all', label: isFa ? 'همه موارد' : 'All items' },
    { id: 'NEEDS-OWNER-DECISION', label: isFa ? 'نیازمند تصمیم' : 'Needs decision' },
    { id: 'PARTIALLY-VERIFIED-API', label: isFa ? 'تأیید API' : 'API verified' },
    { id: 'BLOCKED-NO-LOCAL-ACCESS', label: isFa ? 'نیازمند اجرای محلی' : 'Local access' },
  ];

  const reviewOptions: { value: ReviewState; label: string }[] = [
    { value: 'pending', label: isFa ? 'در انتظار' : 'Pending' },
    { value: 'reviewed', label: isFa ? 'بررسی شد' : 'Reviewed' },
    { value: 'approved', label: isFa ? 'تأیید شد' : 'Approved' },
    { value: 'deferred', label: isFa ? 'معوق' : 'Deferred' },
  ];

  const statusText = (status: SprintStatus) => {
    if (status === 'NEEDS-OWNER-DECISION') {
      return {
        label: isFa ? 'نیازمند تصمیم مالک' : 'Needs owner decision',
        tone: 'text-amber-300',
      };
    }
    if (status === 'PARTIALLY-VERIFIED-API') {
      return {
        label: isFa ? 'API تأیید شده' : 'API verified',
        tone: 'text-emerald-300',
      };
    }
    return {
      label: isFa ? 'نیازمند اجرای محلی' : 'Blocked on local access',
      tone: 'text-violet-200/65',
    };
  };

  return (
    <div className="space-y-6">
      {/* Compact metrics strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="acrylic-surface rounded-xl p-4">
          <div className="text-xs text-violet-200/65">
            {isFa ? 'کل موارد اسپرینت' : 'Sprint items'}
          </div>
          <div className="mt-1.5 text-2xl font-semibold text-white tabular-nums">
            {counts.total}
          </div>
        </div>
        <div className="acrylic-surface rounded-xl p-4">
          <div className="text-xs text-violet-200/65">
            {isFa ? 'تصمیم‌های باز مالک' : 'Owner decisions'}
          </div>
          <div className="mt-1.5 text-2xl font-semibold text-amber-300 tabular-nums">
            {counts.decisions}
          </div>
        </div>
        <div className="acrylic-surface rounded-xl p-4">
          <div className="text-xs text-violet-200/65">
            {isFa ? 'موارد تأیید/بررسی‌شده' : 'Reviewed or approved'}
          </div>
          <div className="mt-1.5 text-2xl font-semibold text-violet-300 tabular-nums">
            {counts.reviewed}
          </div>
        </div>
        <div className="acrylic-surface rounded-xl p-4">
          <div className="text-xs text-violet-200/65">
            {isFa ? 'مستندات API تأیید‌شده' : 'Verified API areas'}
          </div>
          <div className="mt-1.5 text-2xl font-semibold text-emerald-300 tabular-nums">
            {counts.verified}
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-1 p-1 rounded-xl bg-black/25 border border-violet-200/10 overflow-x-auto nixo-scroll">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                filter === tab.id
                  ? 'bg-violet-500/30 text-white'
                  : 'text-violet-200/70 hover:text-white hover:bg-white/5'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <div className="relative flex-1 md:w-64">
            <Search className="w-3.5 h-3.5 text-violet-200/50 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={isFa ? 'جستجو در موارد یا فایل‌ها...' : 'Filter items or files...'}
              className="w-full h-9 ps-9 pe-3 rounded-lg bg-black/25 border border-violet-200/12 text-xs text-white placeholder:text-violet-200/40 focus:outline-none focus:ring-2 focus:ring-violet-400/60"
            />
          </div>
          <button
            type="button"
            onClick={onOpenExport}
            className="h-9 px-3.5 rounded-lg bg-white/8 hover:bg-white/14 text-xs font-medium text-violet-100 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            {isFa ? 'ساخت پرامپت' : 'Compile prompt'}
          </button>
        </div>
      </div>

      {/* High-density audit table */}
      <div className="acrylic-surface rounded-xl overflow-hidden">
        <div className="overflow-x-auto nixo-scroll">
          <table className="w-full text-start border-collapse min-w-[780px]">
            <thead>
              <tr className="border-b border-violet-200/10 text-[11px] font-medium text-violet-200/60">
                <th className="py-3 px-4 text-start w-12">#</th>
                <th className="py-3 px-4 text-start">{isFa ? 'مورد سخت‌سازی' : 'Hardening item'}</th>
                <th className="py-3 px-4 text-start w-48">{isFa ? 'وضعیت ممیزی' : 'Audit status'}</th>
                <th className="py-3 px-4 text-start w-36">{isFa ? 'وضعیت بررسی شما' : 'Your review'}</th>
                <th className="py-3 px-4 text-end w-32">{isFa ? 'اقدام' : 'Action'}</th>
              </tr>
            </thead>
            <tbody>
              {filteredItems.map((item) => {
                const currentReview = reviewStates[item.id] || 'pending';
                const status = statusText(item.status);
                return (
                  <tr
                    key={item.id}
                    className="border-b border-violet-200/7 last:border-b-0 hover:bg-white/[0.03] transition-colors"
                  >
                    <td className="py-3.5 px-4 align-top font-mono text-xs text-violet-300/80 tabular-nums">
                      {String(item.id).padStart(2, '0')}
                    </td>
                    <td className="py-3.5 px-4 align-top">
                      <div className="text-sm font-medium text-white">
                        {isFa ? item.titleFa : item.titleEn}
                      </div>
                      <p className="text-xs text-violet-200/60 mt-1 leading-relaxed">
                        {isFa ? item.evidenceFa : item.evidenceEn}
                      </p>
                      <div className="mt-1.5 text-[11px] text-violet-200/45 font-mono" dir="ltr">
                        {item.files.join(' · ')}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 align-top">
                      <span className={`text-xs font-medium ${status.tone}`}>{status.label}</span>
                    </td>
                    <td className="py-3.5 px-4 align-top">
                      <select
                        value={currentReview}
                        onChange={(e) =>
                          onSetReviewState(item.id, e.target.value as ReviewState)
                        }
                        aria-label={isFa ? `وضعیت مورد ${item.id}` : `Review state for item ${item.id}`}
                        className="h-8 px-2.5 rounded-lg bg-black/35 border border-violet-200/15 text-xs text-violet-100 focus:outline-none focus:ring-2 focus:ring-violet-400/60 cursor-pointer"
                      >
                        {reviewOptions.map((opt) => (
                          <option key={opt.value} value={opt.value} className="bg-[#160f24] text-white">
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-3.5 px-4 align-top text-end">
                      {item.hasOwnerDecision && item.decisionId ? (
                        <button
                          type="button"
                          onClick={() => onJumpToDecision(item.decisionId!)}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-violet-300 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
                        >
                          <span>{isFa ? 'انتخاب گزینه' : 'Decide'}</span>
                          <ArrowRight className={`w-3.5 h-3.5 ${isFa ? 'rotate-180' : ''}`} />
                        </button>
                      ) : (
                        <span className="text-xs text-violet-200/35">—</span>
                      )}
                    </td>
                  </tr>
                );
              })}
              {filteredItems.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-10 px-4 text-center text-sm text-violet-200/60">
                    {isFa
                      ? 'هیچ موردی با فیلتر فعلی پیدا نشد.'
                      : 'No sprint items match the current filter.'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
