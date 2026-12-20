import { useMemo, useState } from 'react';
import { AlertTriangle, Check, Copy, Search } from 'lucide-react';
import { BANSOS_DIAGNOSTIC, BANSOS_MODELS } from '../data/bansosModels';
import type { Language } from '../types/workspace';

interface ModelsViewProps {
  language: Language;
}

type SourceFilter = 'all' | 'llm7' | 'zen' | 'kilo' | 'ovh';
type CapFilter = 'all' | 'recommended' | 'image' | 'no-reasoning';
type SortKey = 'default' | 'context' | 'maxTokens';

function formatNumber(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(n % 1_000_000 === 0 ? 0 : 1)}M`;
  return `${Math.round(n / 1000)}K`;
}

export function ModelsView({ language }: ModelsViewProps) {
  const isFa = language === 'fa';
  const [source, setSource] = useState<SourceFilter>('all');
  const [cap, setCap] = useState<CapFilter>('all');
  const [sortBy, setSortBy] = useState<SortKey>('default');
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyText = async (id: string, text: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedId(id);
    window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1600);
  };

  const models = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = BANSOS_MODELS.filter((m) => {
      if (source !== 'all' && m.source !== source) return false;
      if (cap === 'recommended' && !m.recommendedChat) return false;
      if (cap === 'image' && !m.input.includes('image')) return false;
      if (cap === 'no-reasoning' && m.reasoning) return false;
      if (!q) return true;
      return (
        m.id.toLowerCase().includes(q) ||
        m.name.toLowerCase().includes(q) ||
        m.source.toLowerCase().includes(q)
      );
    });

    if (sortBy === 'context') {
      return [...list].sort((a, b) => b.contextWindow - a.contextWindow);
    }
    if (sortBy === 'maxTokens') {
      return [...list].sort((a, b) => b.maxTokens - a.maxTokens);
    }
    return list;
  }, [source, cap, query, sortBy]);

  return (
    <div className="space-y-6">
      {/* Real HTTP 400 Diagnostic Card */}
      <div className="acrylic-surface rounded-xl p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-amber-300 text-xs font-medium">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>
                {isFa
                  ? 'علت واقعی خطای HTTP 400 روی مدل default در Bansos'
                  : 'Root cause of HTTP 400 on Bansos model="default"'}
              </span>
            </div>
            <p className="text-xs text-violet-100/80 leading-relaxed max-w-3xl">
              {isFa ? BANSOS_DIAGNOSTIC.explanationFa : BANSOS_DIAGNOSTIC.explanationEn}
            </p>
          </div>
          <button
            type="button"
            onClick={() => copyText('env', BANSOS_DIAGNOSTIC.recommendedEnvSnippet)}
            className="h-9 px-3.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-xs font-medium inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer self-start"
          >
            {copiedId === 'env' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{isFa ? 'کپی تنظیمات .env پیشنهادی' : 'Copy recommended .env'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3" dir="ltr">
          <div className="rounded-lg bg-black/35 border border-violet-200/10 p-3">
            <div className="text-[11px] text-violet-200/55 mb-1.5 font-mono">
              POST {BANSOS_DIAGNOSTIC.endpoint} · HTTP {BANSOS_DIAGNOSTIC.httpStatus}
            </div>
            <pre className="text-[11px] font-mono text-amber-200/90 whitespace-pre-wrap break-all leading-relaxed">
              {BANSOS_DIAGNOSTIC.errorBody}
            </pre>
          </div>
          <div className="rounded-lg bg-black/35 border border-violet-200/10 p-3 flex flex-col justify-between gap-2">
            <div>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="text-[11px] text-violet-200/55 font-mono">
                  PowerShell probe script
                </span>
                <button
                  type="button"
                  onClick={() => copyText('probe', BANSOS_DIAGNOSTIC.powershellProbe)}
                  className="text-[11px] text-violet-300 hover:text-white inline-flex items-center gap-1 cursor-pointer"
                >
                  {copiedId === 'probe' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedId === 'probe' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <pre className="text-[11px] font-mono text-violet-100/85 overflow-x-auto nixo-scroll leading-relaxed">
                {BANSOS_DIAGNOSTIC.recommendedEnvSnippet}
              </pre>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 p-1 rounded-xl bg-black/25 border border-violet-200/10">
            {(['all', 'llm7', 'zen', 'kilo', 'ovh'] as SourceFilter[]).map((src) => (
              <button
                key={src}
                type="button"
                onClick={() => setSource(src)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  source === src
                    ? 'bg-violet-500/30 text-white'
                    : 'text-violet-200/70 hover:text-white hover:bg-white/5'
                }`}
              >
                {src === 'all' ? (isFa ? 'همه منابع' : 'All sources') : src}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 p-1 rounded-xl bg-black/25 border border-violet-200/10">
            {([
              { id: 'all', label: isFa ? 'همه' : 'All' },
              { id: 'recommended', label: isFa ? 'پیشنهادی چت' : 'Chat safe' },
              { id: 'image', label: isFa ? 'تصویر' : 'Vision' },
              { id: 'no-reasoning', label: isFa ? 'سریع (غیرتحلیلی)' : 'Fast non-reasoning' },
            ] as { id: CapFilter; label: string }[]).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setCap(item.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  cap === item.id
                    ? 'bg-violet-500/30 text-white'
                    : 'text-violet-200/70 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative flex-1 sm:w-56">
            <Search className="w-3.5 h-3.5 text-violet-200/50 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={isFa ? 'جستجوی نام مدل...' : 'Search model ID...'}
              className="w-full h-9 ps-9 pe-3 rounded-lg bg-black/25 border border-violet-200/12 text-xs text-white placeholder:text-violet-200/40 focus:outline-none focus:ring-2 focus:ring-violet-400/60"
            />
          </div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortKey)}
            aria-label={isFa ? 'مرتب‌سازی' : 'Sort models'}
            className="h-9 px-2.5 rounded-lg bg-black/35 border border-violet-200/15 text-xs text-violet-100 focus:outline-none focus:ring-2 focus:ring-violet-400/60 cursor-pointer"
          >
            <option value="default" className="bg-[#160f24]">{isFa ? 'ترتیب API' : 'API order'}</option>
            <option value="context" className="bg-[#160f24]">{isFa ? 'بیشترین Context' : 'Context window'}</option>
            <option value="maxTokens" className="bg-[#160f24]">{isFa ? 'بیشترین Max tokens' : 'Max tokens'}</option>
          </select>
        </div>
      </div>

      {/* Table of all 36 real models */}
      <div className="acrylic-surface rounded-xl overflow-hidden">
        <div className="px-4 py-2.5 border-b border-violet-200/10 flex items-center justify-between text-[11px] text-violet-200/60">
          <span>
            {isFa
              ? `${models.length} از ${BANSOS_MODELS.length} مدل واقعی ثبت‌شده از /v1/models`
              : `${models.length} of ${BANSOS_MODELS.length} live models parsed from /v1/models`}
          </span>
        </div>
        <div className="overflow-x-auto nixo-scroll">
          <table className="w-full border-collapse min-w-[780px]">
            <thead>
              <tr className="border-b border-violet-200/10 text-[11px] font-medium text-violet-200/60">
                <th className="py-2.5 px-4 text-start">{isFa ? 'مدل' : 'Model ID'}</th>
                <th className="py-2.5 px-4 text-start">{isFa ? 'منبع' : 'Source'}</th>
                <th className="py-2.5 px-4 text-end">Context</th>
                <th className="py-2.5 px-4 text-end">Max tokens</th>
                <th className="py-2.5 px-4 text-start">{isFa ? 'قابلیت‌ها' : 'Capabilities'}</th>
                <th className="py-2.5 px-4 text-end w-24">{isFa ? 'کپی' : 'Copy'}</th>
              </tr>
            </thead>
            <tbody>
              {models.map((m) => (
                <tr
                  key={m.id}
                  className="border-b border-violet-200/7 last:border-b-0 hover:bg-white/[0.03] transition-colors text-xs"
                >
                  <td className="py-2.5 px-4">
                    <div className="font-mono text-white" dir="ltr">{m.id}</div>
                    <div className="text-[11px] text-violet-200/55 mt-0.5 flex items-center gap-2 flex-wrap">
                      <span>{m.name}</span>
                      {m.recommendedChat && (
                        <span className="text-emerald-300">
                          · {isFa ? 'پیشنهادی برای چت' : 'Recommended chat'}
                        </span>
                      )}
                      {m.knownIssue && (
                        <span className="text-amber-300">· {m.knownIssue}</span>
                      )}
                    </div>
                  </td>
                  <td className="py-2.5 px-4 text-violet-200/75 font-mono">{m.source}</td>
                  <td className="py-2.5 px-4 text-end font-mono text-violet-100 tabular-nums">
                    {formatNumber(m.contextWindow)}
                  </td>
                  <td className="py-2.5 px-4 text-end font-mono text-violet-200/80 tabular-nums">
                    {formatNumber(m.maxTokens)}
                  </td>
                  <td className="py-2.5 px-4 text-violet-200/70">
                    {[
                      m.input.join('/'),
                      m.reasoning ? 'reasoning' : 'standard',
                      m.supportsTools ? 'tools' : 'no-tools',
                    ].join(' · ')}
                  </td>
                  <td className="py-2.5 px-4 text-end">
                    <button
                      type="button"
                      onClick={() => copyText(m.id, m.id)}
                      className="inline-flex items-center gap-1 text-violet-300 hover:text-white transition-colors cursor-pointer"
                    >
                      {copiedId === m.id ? (
                        <Check className="w-3.5 h-3.5 text-emerald-300" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      <span>{copiedId === m.id ? (isFa ? 'شد' : 'Done') : (isFa ? 'ID' : 'ID')}</span>
                    </button>
                  </td>
                </tr>
              ))}
              {models.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-10 px-4 text-center text-sm text-violet-200/60">
                    {isFa ? 'مدلی یافت نشد.' : 'No matching models found.'}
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
