import { useState } from 'react';
import { Check, Copy, Download } from 'lucide-react';
import { CODE_PATCHES } from '../data/patchesData';
import type { Language } from '../types/workspace';
import { downloadTextFile } from '../utils/exportPrompt';

interface PatchesViewProps {
  language: Language;
  appliedPatches: Record<string, boolean>;
  onTogglePatch: (patchId: string) => void;
}

export function PatchesView({ language, appliedPatches, onTogglePatch }: PatchesViewProps) {
  const isFa = language === 'fa';
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyText = async (key: string, text: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 1600);
  };

  return (
    <div className="space-y-5">
      <div className="pb-4 border-b border-violet-200/10">
        <h2 className="text-lg font-semibold text-white">
          {isFa ? 'اصلاحات فوری شناسایی‌شده از لاگ‌ها' : 'Verified Fixes From Your Pasted Logs'}
        </h2>
        <p className="text-xs text-violet-200/65 mt-1">
          {isFa
            ? 'چهار خطای مشخص در خروجی ترمینال شما استخراج شد؛ هر پچ قابل کپی، دانلود و تایید محلی است.'
            : 'Four concrete defects extracted directly from your terminal output. Copy, download, or mark applied locally.'}
        </p>
      </div>

      <div className="space-y-4">
        {CODE_PATCHES.map((patch) => {
          const isDone = Boolean(appliedPatches[patch.id]);
          const severityLabel =
            patch.severity === 'critical'
              ? { text: isFa ? 'بحرانی' : 'Critical', tone: 'text-rose-300' }
              : patch.severity === 'high'
                ? { text: isFa ? 'مهم' : 'High', tone: 'text-amber-300' }
                : { text: isFa ? 'متوسط' : 'Medium', tone: 'text-violet-300' };

          return (
            <article key={patch.id} className="acrylic-surface rounded-xl p-5 space-y-4">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className={`font-medium ${severityLabel.tone}`}>{severityLabel.text}</span>
                    <span className="text-violet-200/35" aria-hidden="true">·</span>
                    <span className="font-mono text-violet-200/75" dir="ltr">{patch.filePath}</span>
                  </div>
                  <h3 className="text-sm font-semibold text-white">
                    {isFa ? patch.titleFa : patch.titleEn}
                  </h3>
                  <p className="text-xs text-violet-200/70 leading-relaxed max-w-4xl">
                    {isFa ? patch.issueFa : patch.issueEn}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0 flex-wrap">
                  <button
                    type="button"
                    onClick={() => downloadTextFile(patch.downloadName, patch.afterCode)}
                    className="h-8 px-3 rounded-lg bg-white/8 hover:bg-white/14 text-xs font-medium text-violet-100 inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{isFa ? 'دانلود' : 'Download'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => copyText(`code-${patch.id}`, patch.afterCode)}
                    className="h-8 px-3 rounded-lg bg-white/8 hover:bg-white/14 text-xs font-medium text-violet-100 inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {copiedKey === `code-${patch.id}` ? (
                      <Check className="w-3.5 h-3.5 text-emerald-300" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span>{isFa ? 'کپی کد' : 'Copy fix'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onTogglePatch(patch.id)}
                    className={`h-8 px-3 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                      isDone
                        ? 'bg-emerald-500/25 text-emerald-200 hover:bg-emerald-500/35'
                        : 'bg-violet-600 hover:bg-violet-500 text-white'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>
                      {isDone
                        ? isFa
                          ? 'اعمال شد'
                          : 'Applied'
                        : isFa
                          ? 'ثبت به‌عنوان انجام‌شده'
                          : 'Mark applied'}
                    </span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3" dir="ltr">
                <div className="rounded-lg bg-black/35 border border-rose-300/15 overflow-hidden">
                  <div className="px-3 py-1.5 border-b border-rose-300/10 text-[11px] text-rose-200/80 font-medium">
                    Before
                  </div>
                  <pre className="p-3 text-[11px] font-mono text-violet-100/75 overflow-x-auto nixo-scroll leading-relaxed whitespace-pre-wrap">
                    {patch.beforeCode}
                  </pre>
                </div>
                <div className="rounded-lg bg-black/35 border border-emerald-300/15 overflow-hidden">
                  <div className="px-3 py-1.5 border-b border-emerald-300/10 text-[11px] text-emerald-200/85 font-medium">
                    After (recommended)
                  </div>
                  <pre className="p-3 text-[11px] font-mono text-violet-50 overflow-x-auto nixo-scroll leading-relaxed whitespace-pre-wrap">
                    {patch.afterCode}
                  </pre>
                </div>
              </div>

              <div
                dir="ltr"
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-lg bg-black/25 border border-violet-200/10 px-3 py-2"
              >
                <code className="text-[11px] font-mono text-violet-200/85 break-all">
                  {patch.verificationCmd}
                </code>
                <button
                  type="button"
                  onClick={() => copyText(`cmd-${patch.id}`, patch.verificationCmd)}
                  className="text-[11px] font-medium text-violet-300 hover:text-white inline-flex items-center gap-1 shrink-0 cursor-pointer self-start sm:self-auto"
                >
                  {copiedKey === `cmd-${patch.id}` ? (
                    <Check className="w-3 h-3 text-emerald-300" />
                  ) : (
                    <Copy className="w-3 h-3" />
                  )}
                  <span>{copiedKey === `cmd-${patch.id}` ? 'Copied' : 'Copy verify cmd'}</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
