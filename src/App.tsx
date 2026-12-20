/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Download } from 'lucide-react';
import { ExportModal } from './components/ExportModal';
import { Taskbar } from './components/Taskbar';
import type { ReviewState, TaskbarMaterial, WorkspaceState, WorkspaceView } from './types/workspace';
import { BlueprintView } from './views/BlueprintView';
import { DecisionsView } from './views/DecisionsView';
import { ModelsView } from './views/ModelsView';
import { PatchesView } from './views/PatchesView';
import { SprintView } from './views/SprintView';

const STORAGE_KEY = 'nixo_tele_assist_workspace_v1';
const WALLPAPER_SRC = '/src/assets/images/violet_bloom_wallpaper_1797761049011.jpg';

const DEFAULT_STATE: WorkspaceState = {
  reviewStates: {},
  decisionChoices: {},
  decisionNotes: {},
  appliedPatches: {},
  manualTests: {},
  manualNotes: {},
  taskbarMaterial: 'clear',
  language: 'en',
  promptCopiedCount: 0,
};

function loadInitialState(): WorkspaceState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<WorkspaceState>;
    return { ...DEFAULT_STATE, ...parsed };
  } catch {
    return DEFAULT_STATE;
  }
}

export default function App() {
  const [state, setState] = useState<WorkspaceState>(loadInitialState);
  const [activeView, setActiveView] = useState<WorkspaceView>('sprint');
  const [focusedDecisionId, setFocusedDecisionId] = useState<number | null>(null);
  const [exportOpen, setExportOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted frames
    }
  }, [state]);

  useEffect(() => {
    document.documentElement.dir = state.language === 'fa' ? 'rtl' : 'ltr';
    document.documentElement.lang = state.language;
  }, [state.language]);

  const isFa = state.language === 'fa';

  const handleSetReviewState = (itemId: number, reviewState: ReviewState) => {
    setState((prev) => ({
      ...prev,
      reviewStates: { ...prev.reviewStates, [itemId]: reviewState },
    }));
  };

  const handleSelectDecisionChoice = (decisionId: number, optionId: string) => {
    setState((prev) => ({
      ...prev,
      decisionChoices: { ...prev.decisionChoices, [decisionId]: optionId },
    }));
  };

  const handleUpdateDecisionNote = (decisionId: number, note: string) => {
    setState((prev) => ({
      ...prev,
      decisionNotes: { ...prev.decisionNotes, [decisionId]: note },
    }));
  };

  const handleTogglePatch = (patchId: string) => {
    setState((prev) => ({
      ...prev,
      appliedPatches: { ...prev.appliedPatches, [patchId]: !prev.appliedPatches[patchId] },
    }));
  };

  const handleSetTestStatus = (id: string, status: 'pending' | 'passed' | 'failed') => {
    setState((prev) => ({
      ...prev,
      manualTests: { ...prev.manualTests, [id]: status },
    }));
  };

  const handleUpdateTestNote = (id: string, note: string) => {
    setState((prev) => ({
      ...prev,
      manualNotes: { ...prev.manualNotes, [id]: note },
    }));
  };

  const handleChangeMaterial = (taskbarMaterial: TaskbarMaterial) => {
    setState((prev) => ({ ...prev, taskbarMaterial }));
  };

  const handleToggleLanguage = () => {
    setState((prev) => ({ ...prev, language: prev.language === 'en' ? 'fa' : 'en' }));
  };

  const handleJumpToDecision = (decisionId: number) => {
    setFocusedDecisionId(decisionId);
    setActiveView('decisions');
    window.setTimeout(() => {
      document.getElementById(`decision-${decisionId}`)?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }, 80);
  };

  const viewTitles: Record<WorkspaceView, { en: string; fa: string }> = {
    sprint: { en: 'Hardening Sprint', fa: 'اسپرینت سخت‌سازی' },
    decisions: { en: 'Owner Decisions', fa: 'تصمیم‌های مالک' },
    models: { en: 'Bansos Models', fa: 'مدل‌های Bansos' },
    patches: { en: 'Code Patches', fa: 'پچ‌های کد' },
    blueprint: { en: 'API & Architecture', fa: 'معماری و تأیید API' },
  };

  return (
    <div
      className="relative h-screen w-screen overflow-hidden flex flex-col select-none sm:select-auto bg-[#0b0712]"
      dir={isFa ? 'rtl' : 'ltr'}
    >
      {/* Windows 11 Violet Bloom Wallpaper */}
      <img
        src={WALLPAPER_SRC}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#0c0716]/45 via-[#0d0818]/35 to-[#0b0712]/70 pointer-events-none"
      />

      {/* Main Translucent Window Frame */}
      <div className="relative z-10 flex-1 min-h-0 p-2 sm:p-4 lg:p-5 flex flex-col">
        <div className="acrylic-window flex-1 min-h-0 rounded-2xl flex flex-col overflow-hidden shadow-2xl shadow-black/55">
          {/* Top Bar Contract: 3 zones separated by gap-8 */}
          <header className="h-14 shrink-0 px-5 sm:px-6 border-b border-violet-200/10 flex items-center justify-between gap-8">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                setActiveView('sprint');
              }}
              className="text-base font-bold tracking-tight text-white whitespace-nowrap shrink-0"
            >
              NIXO Tele Assist
            </a>

            <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-violet-200/75">
              {(['sprint', 'decisions', 'models', 'patches', 'blueprint'] as WorkspaceView[]).map(
                (view) => (
                  <button
                    key={view}
                    type="button"
                    onClick={() => setActiveView(view)}
                    className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer pb-0.5 ${
                      activeView === view
                        ? 'text-white border-b border-violet-400'
                        : 'hover:text-white border-b border-transparent'
                    }`}
                  >
                    {isFa ? viewTitles[view].fa : viewTitles[view].en}
                  </button>
                )
              )}
            </nav>

            <button
              type="button"
              onClick={() => setExportOpen(true)}
              className="py-2 px-4 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-xs font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{isFa ? 'خروجی پرامپت' : 'Export Prompt'}</span>
            </button>
          </header>

          {/* Scrollable Workspace Content */}
          <main className="flex-1 min-h-0 overflow-y-auto nixo-scroll px-5 sm:px-6 py-5 sm:py-6">
            <div className="max-w-[1360px] mx-auto space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div>
                  <h1 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
                    {isFa ? viewTitles[activeView].fa : viewTitles[activeView].en}
                  </h1>
                  <p className="text-xs text-violet-200/60 mt-1" dir="ltr">
                    D:\AI\Nixo-Tele-Assist · Python 3.12 · aiogram 3.34.0
                  </p>
                </div>
              </div>

              {activeView === 'sprint' && (
                <SprintView
                  language={state.language}
                  reviewStates={state.reviewStates}
                  onSetReviewState={handleSetReviewState}
                  onJumpToDecision={handleJumpToDecision}
                  onOpenExport={() => setExportOpen(true)}
                />
              )}

              {activeView === 'decisions' && (
                <DecisionsView
                  language={state.language}
                  decisionChoices={state.decisionChoices}
                  decisionNotes={state.decisionNotes}
                  focusedDecisionId={focusedDecisionId}
                  onSelectChoice={handleSelectDecisionChoice}
                  onUpdateNote={handleUpdateDecisionNote}
                  onOpenExport={() => setExportOpen(true)}
                />
              )}

              {activeView === 'models' && <ModelsView language={state.language} />}

              {activeView === 'patches' && (
                <PatchesView
                  language={state.language}
                  appliedPatches={state.appliedPatches}
                  onTogglePatch={handleTogglePatch}
                />
              )}

              {activeView === 'blueprint' && (
                <BlueprintView
                  language={state.language}
                  manualTests={state.manualTests}
                  manualNotes={state.manualNotes}
                  onSetTestStatus={handleSetTestStatus}
                  onUpdateTestNote={handleUpdateTestNote}
                />
              )}
            </div>
          </main>
        </div>
      </div>

      {/* Windows TranslucentTaskbar Dock */}
      <Taskbar
        activeView={activeView}
        onSelectView={setActiveView}
        material={state.taskbarMaterial}
        onChangeMaterial={handleChangeMaterial}
        language={state.language}
        onToggleLanguage={handleToggleLanguage}
        onOpenExport={() => setExportOpen(true)}
      />

      <ExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        state={state}
        onCopied={() =>
          setState((prev) => ({ ...prev, promptCopiedCount: prev.promptCopiedCount + 1 }))
        }
      />
    </div>
  );
}
