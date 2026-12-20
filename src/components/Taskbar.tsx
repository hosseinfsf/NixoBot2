import { useEffect, useRef, useState } from 'react';
import {
  CheckSquare,
  Cpu,
  FileCode2,
  GitBranch,
  Globe,
  Layers,
  LayoutGrid,
  SlidersHorizontal,
} from 'lucide-react';
import type { Language, TaskbarMaterial, WorkspaceView } from '../types/workspace';

interface TaskbarProps {
  activeView: WorkspaceView;
  onSelectView: (view: WorkspaceView) => void;
  material: TaskbarMaterial;
  onChangeMaterial: (material: TaskbarMaterial) => void;
  language: Language;
  onToggleLanguage: () => void;
  onOpenExport: () => void;
}

const NAV_ITEMS: {
  id: WorkspaceView;
  labelEn: string;
  labelFa: string;
  icon: typeof CheckSquare;
}[] = [
  { id: 'sprint', labelEn: 'Sprint', labelFa: 'اسپرینت', icon: CheckSquare },
  { id: 'decisions', labelEn: 'Decisions', labelFa: 'تصمیم‌ها', icon: GitBranch },
  { id: 'models', labelEn: 'Models', labelFa: 'مدل‌ها', icon: Cpu },
  { id: 'patches', labelEn: 'Patches', labelFa: 'پچ‌ها', icon: FileCode2 },
  { id: 'blueprint', labelEn: 'Blueprint', labelFa: 'معماری', icon: Layers },
];

export function Taskbar({
  activeView,
  onSelectView,
  material,
  onChangeMaterial,
  language,
  onToggleLanguage,
  onOpenExport,
}: TaskbarProps) {
  const [now, setNow] = useState(() => new Date());
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 30_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const handleClick = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('mousedown', handleClick);
    return () => window.removeEventListener('mousedown', handleClick);
  }, [menuOpen]);

  const timeString = new Intl.DateTimeFormat(language === 'fa' ? 'fa-IR' : 'en-US', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(now);

  const dateString = new Intl.DateTimeFormat(language === 'fa' ? 'fa-IR' : 'en-US', {
    month: 'short',
    day: 'numeric',
  }).format(now);

  const barClass =
    material === 'clear'
      ? 'acrylic-taskbar-clear'
      : material === 'tint'
        ? 'acrylic-taskbar-tint'
        : 'acrylic-taskbar-blur';

  const isFa = language === 'fa';

  return (
    <footer
      className={`${barClass} relative z-30 h-12 shrink-0 px-3 sm:px-4 flex items-center justify-between transition-colors duration-200`}
      aria-label={isFa ? 'نوار وظیفه' : 'Taskbar'}
    >
      {/* Left: Start / TranslucentTaskbar material picker */}
      <div className="relative flex items-center gap-1" ref={menuRef}>
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className={`h-9 px-2.5 rounded-lg flex items-center gap-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
            menuOpen
              ? 'bg-violet-500/25 text-white'
              : 'text-violet-100/80 hover:bg-white/10 hover:text-white'
          }`}
          aria-expanded={menuOpen}
          title={isFa ? 'تنظیمات شفافیت نوار وظیفه' : 'Taskbar translucency'}
        >
          <LayoutGrid className="w-4 h-4 text-violet-300" />
          <span className="hidden sm:inline">{isFa ? 'شروع' : 'Start'}</span>
        </button>

        {menuOpen && (
          <div
            className={`acrylic-popover absolute bottom-14 ${
              isFa ? 'right-0' : 'left-0'
            } w-64 rounded-xl p-4 shadow-2xl shadow-black/50`}
          >
            <div className="flex items-center gap-2 text-xs font-semibold text-violet-100 mb-3">
              <SlidersHorizontal className="w-3.5 h-3.5 text-violet-300" />
              <span>{isFa ? 'حالت TranslucentTaskbar' : 'TranslucentTaskbar Mode'}</span>
            </div>

            <div className="grid grid-cols-3 gap-1.5 mb-4">
              {(['clear', 'blur', 'tint'] as TaskbarMaterial[]).map((mode) => {
                const labels: Record<TaskbarMaterial, string> = {
                  clear: isFa ? 'شفاف' : 'Clear',
                  blur: isFa ? 'مات' : 'Blur',
                  tint: isFa ? 'بنفش' : 'Violet',
                };
                const active = material === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => onChangeMaterial(mode)}
                    className={`py-2 px-2 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-violet-500 text-white'
                        : 'bg-white/5 text-violet-200/80 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {labels[mode]}
                  </button>
                );
              })}
            </div>

            <div className="border-t border-white/10 pt-3 flex flex-col gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenExport();
                }}
                className="w-full py-2 px-3 rounded-lg bg-violet-500/20 hover:bg-violet-500/30 text-violet-100 text-xs font-medium text-start transition-colors cursor-pointer"
              >
                {isFa ? 'خروجی پرامپت اسپرینت' : 'Export Sprint Prompt'}
              </button>
              <button
                type="button"
                onClick={() => {
                  onToggleLanguage();
                  setMenuOpen(false);
                }}
                className="w-full py-2 px-3 rounded-lg bg-white/5 hover:bg-white/10 text-violet-200/90 text-xs font-medium text-start transition-colors cursor-pointer"
              >
                {isFa ? 'Switch to English (LTR)' : 'تغییر به فارسی (RTL)'}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Center: Windows 11 style pinned workspace icons */}
      <nav
        className="flex items-center gap-1 sm:gap-1.5"
        aria-label={isFa ? 'بخش‌های محیط کار' : 'Workspace views'}
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectView(item.id)}
              className={`relative h-9 px-2.5 sm:px-3.5 rounded-lg flex items-center gap-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
                active
                  ? 'bg-violet-500/22 text-white'
                  : 'text-violet-100/75 hover:bg-white/10 hover:text-white'
              }`}
              title={isFa ? item.labelFa : item.labelEn}
            >
              <Icon className={`w-4 h-4 ${active ? 'text-violet-300' : 'text-violet-200/70'}`} />
              <span className="hidden md:inline">{isFa ? item.labelFa : item.labelEn}</span>
              {active && (
                <span
                  aria-hidden="true"
                  className="absolute bottom-1 left-1/2 -translate-x-1/2 w-4 h-[2.5px] rounded-full bg-violet-400"
                />
              )}
            </button>
          );
        })}
      </nav>

      {/* Right: Language & System Tray Clock */}
      <div className="flex items-center gap-1 sm:gap-2 shrink-0">
        <button
          type="button"
          onClick={onToggleLanguage}
          className="h-9 px-2.5 rounded-lg flex items-center gap-1.5 text-xs font-medium text-violet-100/80 hover:bg-white/10 hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
          title={isFa ? 'تغییر زبان' : 'Switch language'}
        >
          <Globe className="w-3.5 h-3.5 text-violet-300" />
          <span>{isFa ? 'FA' : 'EN'}</span>
        </button>

        <div className="hidden sm:flex flex-col items-end justify-center px-2 leading-tight tabular-nums text-[11px] text-violet-100/85">
          <span className="font-medium">{timeString}</span>
          <span className="text-violet-200/60">{dateString}</span>
        </div>
      </div>
    </footer>
  );
}
