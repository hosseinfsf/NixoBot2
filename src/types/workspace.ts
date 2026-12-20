export type Language = 'en' | 'fa';

export type WorkspaceView = 'sprint' | 'decisions' | 'models' | 'patches' | 'blueprint';

export type TaskbarMaterial = 'clear' | 'blur' | 'tint';

export type SprintStatus =
  | 'BLOCKED-NO-LOCAL-ACCESS'
  | 'NEEDS-OWNER-DECISION'
  | 'PARTIALLY-VERIFIED-API';

export type ReviewState = 'pending' | 'reviewed' | 'approved' | 'deferred';

export interface SprintItem {
  id: number;
  titleEn: string;
  titleFa: string;
  status: SprintStatus;
  hasOwnerDecision: boolean;
  decisionId?: number;
  evidenceEn: string;
  evidenceFa: string;
  files: string[];
}

export interface DecisionOption {
  id: string;
  labelEn: string;
  labelFa: string;
  summaryEn: string;
  summaryFa: string;
}

export interface OwnerDecision {
  id: number;
  sprintItemId: number;
  titleEn: string;
  titleFa: string;
  contextEn: string;
  contextFa: string;
  options: DecisionOption[];
  defaultOptionId: string;
}

export interface BansosModel {
  id: string;
  name: string;
  source: 'llm7' | 'zen' | 'kilo' | 'ovh';
  ownedBy: string;
  contextWindow: number;
  maxTokens: number;
  reasoning: boolean;
  input: string[];
  supportsTools: boolean;
  note?: string;
  recommendedChat?: boolean;
  knownIssue?: string;
}

export interface CodePatch {
  id: string;
  filePath: string;
  titleEn: string;
  titleFa: string;
  severity: 'critical' | 'high' | 'medium';
  issueEn: string;
  issueFa: string;
  beforeCode: string;
  afterCode: string;
  downloadName: string;
  verificationCmd: string;
}

export interface ApiVerificationEntry {
  area: string;
  symbols: string[];
  verifiedIn: string;
  notesEn: string;
  notesFa: string;
}

export interface ModuleInfo {
  path: string;
  phase: string;
  descriptionEn: string;
  descriptionFa: string;
  isMvp?: boolean;
}

export interface ManualTestItem {
  id: string;
  titleEn: string;
  titleFa: string;
  detailEn: string;
  detailFa: string;
}

export interface WorkspaceState {
  reviewStates: Record<number, ReviewState>;
  decisionChoices: Record<number, string>;
  decisionNotes: Record<number, string>;
  appliedPatches: Record<string, boolean>;
  manualTests: Record<string, 'pending' | 'passed' | 'failed'>;
  manualNotes: Record<string, string>;
  taskbarMaterial: TaskbarMaterial;
  language: Language;
  promptCopiedCount: number;
}
