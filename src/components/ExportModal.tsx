import { useState } from 'react';
import { Check, Copy, Download, X } from 'lucide-react';
import type { WorkspaceState } from '../types/workspace';
import { buildHardeningPrompt, downloadTextFile } from '../utils/exportPrompt';

interface ExportModalProps {
  open: boolean;
  onClose: () => void;
  state: WorkspaceState;
  onCopied: () => void;
}

export function ExportModal({ open, onClose, state, onCopied }: ExportModalProps) {
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const isFa = state.language === 'fa';
  const promptText = buildHardeningPrompt(state);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(promptText);
    setCopied(true);
    onCopied();
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label={isFa ? 'خروجی پرامپت اسپرینت' : 'Export Sprint Prompt'}
      onClick={onClose}
    >
      <div
        className="acrylic-popover w-full max-w-3xl max-h-[82vh] rounded-2xl flex flex-col overflow-hidden shadow-2xl shadow-black/60"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-violet-200/10 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-white">
              {isFa ? 'پرامپت آماده اجرای اسپرینت سخت‌سازی' : 'Ready-to-Run Hardening Sprint Prompt'}
            </h2>
            <p className="text-xs text-violet-200/65 mt-0.5">
              {isFa
                ? 'شامل هر ۷ تصمیم مالک، اصلاح باگ‌های واقعی و مسیر D:\\AI\\Nixo-Tele-Assist'
                : 'Includes all 7 owner decisions, verified bug patches, and D:\\AI\\Nixo-Tele-Assist context'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="h-9 w-9 rounded-lg flex items-center justify-center text-violet-200/70 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
            aria-label={isFa ? 'بستن' : 'Close'}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 flex-1 overflow-auto nixo-scroll">
          <pre
            dir="ltr"
            className="text-xs leading-relaxed font-mono text-violet-100/90 bg-black/35 border border-violet-200/10 rounded-xl p-4 whitespace-pre-wrap break-words"
          >
            {promptText}
          </pre>
        </div>

        <div className="px-6 py-4 border-t border-violet-200/10 flex flex-wrap items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={() => downloadTextFile('NIXO_HARDENING_SPRINT.md', promptText)}
            className="py-2 px-4 rounded-lg bg-white/8 hover:bg-white/14 text-violet-100 text-xs font-medium flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{isFa ? 'دانلود Markdown' : 'Download .md'}</span>
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="py-2 px-4 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-xs font-medium flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>
              {copied
                ? isFa
                  ? 'کپی شد'
                  : 'Copied'
                : isFa
                  ? 'کپی پرامپت'
                  : 'Copy Prompt'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
