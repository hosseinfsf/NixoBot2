import { CheckCircle2, Circle } from 'lucide-react';
import { OWNER_DECISIONS } from '../data/sprintData';
import type { Language } from '../types/workspace';

interface DecisionsViewProps {
  language: Language;
  decisionChoices: Record<number, string>;
  decisionNotes: Record<number, string>;
  focusedDecisionId: number | null;
  onSelectChoice: (decisionId: number, optionId: string) => void;
  onUpdateNote: (decisionId: number, note: string) => void;
  onOpenExport: () => void;
}

export function DecisionsView({
  language,
  decisionChoices,
  decisionNotes,
  focusedDecisionId,
  onSelectChoice,
  onUpdateNote,
  onOpenExport,
}: DecisionsViewProps) {
  const isFa = language === 'fa';

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-violet-200/10">
        <div>
          <h2 className="text-lg font-semibold text-white">
            {isFa ? '۷ تصمیم کلیدی مالک پیش از اجرا' : 'Seven Owner Decisions Before Execution'}
          </h2>
          <p className="text-xs text-violet-200/65 mt-1">
            {isFa
              ? 'انتخاب‌های شما به صورت خودکار ذخیره می‌شوند و در پرامپت نهایی اسپرینت قرار می‌گیرند.'
              : 'Selections persist locally in your browser and compile directly into the hardening sprint prompt.'}
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenExport}
          className="h-9 px-4 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {isFa ? 'پیش‌نمایش پرامپت نهایی' : 'Preview compiled prompt'}
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {OWNER_DECISIONS.map((decision) => {
          const selectedId = decisionChoices[decision.id] || decision.defaultOptionId;
          const isFocused = focusedDecisionId === decision.id;
          return (
            <section
              key={decision.id}
              id={`decision-${decision.id}`}
              className={`acrylic-surface rounded-xl p-5 flex flex-col justify-between gap-4 transition-colors ${
                isFocused ? 'ring-2 ring-violet-400/75' : ''
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-[11px] text-violet-300/80 tabular-nums">
                      {isFa
                        ? `تصمیم ${decision.id} · مورد ${decision.sprintItemId}`
                        : `Decision ${decision.id} · Item ${decision.sprintItemId}`}
                    </div>
                    <h3 className="text-sm font-semibold text-white mt-0.5">
                      {isFa ? decision.titleFa : decision.titleEn}
                    </h3>
                  </div>
                </div>

                <p className="text-xs text-violet-200/70 leading-relaxed">
                  {isFa ? decision.contextFa : decision.contextEn}
                </p>

                <div className="space-y-2 pt-1">
                  {decision.options.map((option) => {
                    const active = selectedId === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => onSelectChoice(decision.id, option.id)}
                        className={`w-full text-start rounded-lg p-3 border transition-colors cursor-pointer flex items-start gap-3 ${
                          active
                            ? 'bg-violet-500/20 border-violet-400/50 text-white'
                            : 'bg-black/20 border-violet-200/10 text-violet-100/80 hover:bg-white/5'
                        }`}
                      >
                        {active ? (
                          <CheckCircle2 className="w-4 h-4 text-violet-300 shrink-0 mt-0.5" />
                        ) : (
                          <Circle className="w-4 h-4 text-violet-200/35 shrink-0 mt-0.5" />
                        )}
                        <div className="min-w-0">
                          <div className="text-xs font-medium">
                            {isFa ? option.labelFa : option.labelEn}
                          </div>
                          <div className="text-[11px] text-violet-200/65 mt-0.5 leading-relaxed">
                            {isFa ? option.summaryFa : option.summaryEn}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor={`decision-note-${decision.id}`}
                  className="block text-[11px] text-violet-200/55 mb-1"
                >
                  {isFa ? 'یادداشت اختیاری مالک' : 'Optional owner note'}
                </label>
                <input
                  id={`decision-note-${decision.id}`}
                  type="text"
                  value={decisionNotes[decision.id] || ''}
                  onChange={(e) => onUpdateNote(decision.id, e.target.value)}
                  placeholder={isFa ? 'نکته یا محدودیت خاص...' : 'Add constraint or context...'}
                  className="w-full h-9 px-3 rounded-lg bg-black/25 border border-violet-200/12 text-xs text-white placeholder:text-violet-200/35 focus:outline-none focus:ring-2 focus:ring-violet-400/60"
                />
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
