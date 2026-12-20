import { BANSOS_DIAGNOSTIC } from '../data/bansosModels';
import { CODE_PATCHES } from '../data/patchesData';
import { OWNER_DECISIONS, SPRINT_ITEMS } from '../data/sprintData';
import type { WorkspaceState } from '../types/workspace';

export function buildHardeningPrompt(state: WorkspaceState): string {
  const decisionLines = OWNER_DECISIONS.map((decision) => {
    const selectedId = state.decisionChoices[decision.id] || decision.defaultOptionId;
    const option = decision.options.find((opt) => opt.id === selectedId) || decision.options[0];
    const customNote = (state.decisionNotes[decision.id] || '').trim();
    const noteSuffix = customNote ? `\n   - Owner note: ${customNote}` : '';
    return `${decision.id}. **Item ${decision.sprintItemId} — ${decision.titleEn}:** ${option.labelEn}\n   - ${option.summaryEn}${noteSuffix}`;
  }).join('\n\n');

  const sprintSummary = SPRINT_ITEMS.map((item) => {
    const rev = state.reviewStates[item.id] || 'pending';
    return `- [ ] #${item.id} (${rev.toUpperCase()}) — ${item.titleEn}`;
  }).join('\n');

  const patchLines = CODE_PATCHES.map((patch) => {
    const done = state.appliedPatches[patch.id] ? 'DONE' : 'TODO';
    return `- [${done === 'DONE' ? 'x' : ' '}] ${patch.filePath}: ${patch.titleEn}\n  Verify: \`${patch.verificationCmd}\``;
  }).join('\n');

  return `# NIXO TELE ASSIST — Hardening Sprint Execution Prompt

Target repository: \`D:\\AI\\Nixo-Tele-Assist\`
Runtime: Python 3.12 · aiogram 3.34.0 · SQLAlchemy 2.0 · SQLite (Postgres-ready) · Windows 11

## Owner Decisions (All 7 Settled)

${decisionLines}

## Known Concrete Bugs From Last Run (Fix First)

${patchLines}

### Bansos Endpoint Note
- Endpoint: \`${BANSOS_DIAGNOSTIC.endpoint}\`
- Issue: \`model="${BANSOS_DIAGNOSTIC.testedModel}"\` returned HTTP ${BANSOS_DIAGNOSTIC.httpStatus}:
  \`${BANSOS_DIAGNOSTIC.errorBody}\`
- Recommended \`BANSOS_MODEL\`: \`gemma4:31b\` (fallback: \`kilo-auto/free\`)

## Full 17-Item Sprint Checklist

${sprintSummary}

## Execution Rules
1. Back up affected files and local DB before schema changes.
2. Write failing pytest tests before applying each fix.
3. Keep all files UTF-8 (no BOM) and avoid mojibake.
4. Do not touch real Telegram Stars funds or leak secrets in logs.
5. Report exact pytest command outputs and remaining manual Telegram checks in \`docs/HARDENING_REPORT.md\`.
`;
}

export function downloadTextFile(filename: string, content: string): void {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
