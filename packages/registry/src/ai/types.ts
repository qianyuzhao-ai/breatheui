/**
 * BreatheUI Protocol-Agnostic AI Component Contracts (`@breatheui/ai-types`)
 *
 * Pure TypeScript interfaces decoupling complex AI UI components from any specific
 * backend runtime or SDK (compatible with Vercel AI SDK, OpenAI Responses, LangGraph,
 * Gemini Live, custom SSE, or Tauri / Electron IPC).
 */

/* -------------------------------------------------------------------------- */
/* 1. Core AI Lifecycle, Models & Token Metering                              */
/* -------------------------------------------------------------------------- */

export type AiStreamStatus =
  | "idle"
  | "submitted"
  | "thinking"
  | "streaming"
  | "tool-running"
  | "awaiting-approval"
  | "completed"
  | "error"
  | "cancelled";

export interface AiTokenUsage {
  inputTokens: number;
  outputTokens: number;
  reasoningTokens?: number;
  cachedInputTokens?: number;
  totalTokens?: number;
  maxContextTokens?: number;
}

export interface AiModelOption {
  id: string;
  label: string;
  provider?: string;
  badge?: string;
  description?: string;
  supportsVision?: boolean;
  supportsReasoning?: boolean;
  contextWindow?: number;
}

/* -------------------------------------------------------------------------- */
/* 2. Agentic Reasoning, Tool Calls, HITL Approval & Subagent Orchestration   */
/* -------------------------------------------------------------------------- */

export type ReasoningStepStatus = "thinking" | "completed" | "cancelled";

export interface ReasoningStep {
  id: string;
  title?: string;
  content: string;
  status: ReasoningStepStatus;
  durationMs?: number;
}

export type ToolCallStatus =
  | "pending"
  | "running"
  | "awaiting-approval"
  | "approved"
  | "rejected"
  | "completed"
  | "error";

export interface ToolCallRecord<
  TInput = Record<string, unknown>,
  TOutput = unknown,
> {
  id: string;
  toolName: string;
  title?: string;
  status: ToolCallStatus;
  input: TInput;
  output?: TOutput;
  errorText?: string;
  startedAt?: string;
  durationMs?: number;
}

export type ApprovalRiskLevel = "low" | "medium" | "high" | "critical";

export interface HitlApprovalRequest<TInput = Record<string, unknown>> {
  id: string;
  title: string;
  description?: string;
  toolName?: string;
  riskLevel?: ApprovalRiskLevel;
  payload: TInput;
  /** Whether the user may edit `payload` inline before approving. */
  editable?: boolean;
  expiresAt?: string;
}

export interface HitlApprovalDecision<TInput = Record<string, unknown>> {
  requestId: string;
  approved: boolean;
  modifiedPayload?: TInput;
  reason?: string;
}

export type SubagentNodeStatus =
  | "queued"
  | "running"
  | "blocked"
  | "completed"
  | "failed"
  | "cancelled";

export interface SubagentTaskNode {
  id: string;
  role: string;
  objective: string;
  status: SubagentNodeStatus;
  /** Optional parallel execution wave index (1-based). */
  wave?: number;
  parentId?: string;
  /** Normalized completion progress from 0 to 100. */
  progress?: number;
  summary?: string;
  tokenUsage?: AiTokenUsage;
  durationMs?: number;
  children?: SubagentTaskNode[];
}

/* -------------------------------------------------------------------------- */
/* 3. Multimodal Context Assembly, Slash Skills & Grounding Citations         */
/* -------------------------------------------------------------------------- */

export type ContextSourceKind =
  | "file"
  | "symbol"
  | "doc"
  | "url"
  | "memory"
  | "snippet"
  | "image"
  | "audio";

export interface ContextItem {
  id: string;
  kind: ContextSourceKind;
  label: string;
  subtitle?: string;
  preview?: string;
  estimatedTokens?: number;
  removable?: boolean;
  metadata?: Record<string, unknown>;
}

export interface SlashCommandItem {
  id: string;
  /** Trigger keyword without leading slash, e.g. `"plan"` or `"review"`. */
  command: string;
  label: string;
  description?: string;
  group?: string;
  shortcut?: string;
}

export type ContextBudgetCategory =
  | "system"
  | "memory"
  | "context"
  | "history"
  | "output-reserve";

export interface ContextBudgetSegment {
  id: string;
  category: ContextBudgetCategory;
  label: string;
  tokens: number;
}

export interface GroundingCitation {
  id: string;
  index: number | string;
  title: string;
  sourceLabel?: string;
  url?: string;
  excerpt?: string;
  confidence?: number;
}

/* -------------------------------------------------------------------------- */
/* 4. Artifact Workbench & Streaming Code Diffs                               */
/* -------------------------------------------------------------------------- */

export type ArtifactKind =
  | "code"
  | "markdown"
  | "html"
  | "svg"
  | "mermaid"
  | "json"
  | "diff";

export interface ArtifactVersion {
  id: string;
  versionLabel: string;
  createdAt?: string;
  summary?: string;
  content: string;
  language?: string;
}

export interface ArtifactDocument {
  id: string;
  title: string;
  kind: ArtifactKind;
  status: "streaming" | "ready" | "error";
  activeVersionId: string;
  versions: ArtifactVersion[];
}

export type DiffHunkDecision = "pending" | "accepted" | "rejected";

export interface StreamingDiffHunk {
  id: string;
  header: string;
  oldStart: number;
  newStart: number;
  additions: number;
  deletions: number;
  /** Unified diff body for this hunk. */
  patch: string;
  decision?: DiffHunkDecision;
}

export interface StreamingFileDiff {
  id: string;
  filePath: string;
  language?: string;
  status: "added" | "modified" | "deleted" | "renamed";
  isStreaming?: boolean;
  hunks: StreamingDiffHunk[];
}

/* -------------------------------------------------------------------------- */
/* 5. Voice & Ambient AI Interactions                                         */
/* -------------------------------------------------------------------------- */

export type VoiceSessionState =
  | "idle"
  | "listening"
  | "processing"
  | "speaking"
  | "muted"
  | "error";

export type VoiceInputMode = "push-to-talk" | "vad-auto" | "toggle";

export interface TranscriptSegment {
  id: string;
  rawText: string;
  polishedText?: string;
  isFinal: boolean;
  timestampMs?: number;
}
