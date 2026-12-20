import type { BansosModel } from '../types/workspace';

export const BANSOS_DIAGNOSTIC = {
  endpoint: 'http://127.0.0.1:17070/v1/chat/completions',
  testedModel: 'default',
  httpStatus: 400,
  errorBody:
    '{"error":{"message":"The toolcall model requires a non-empty \'tools\' array; it can only respond with a tool choice","type":"upstream_error","status":400}}',
  explanationEn:
    'Even though /v1/models advertises "default" (LLM7 Default, supports_tools: true), the upstream router routed a plain chat request without a "tools" array to a toolcall-only backend model, returning HTTP 400.',
  explanationFa:
    'هرچند مدل default در لیست /v1/models وجود دارد، روتر بالادستی درخواست چت ساده بدون آرایه tools را به یک مدل فقط-ابزار (toolcall) فرستاد و خطای HTTP 400 برگرداند.',
  recommendedEnvSnippet: `BANSOS_BASE_URL=http://127.0.0.1:17070/v1
BANSOS_API_KEY=bansos
BANSOS_MODEL=gemma4:31b
BANSOS_FALLBACK_MODEL=kilo-auto/free
BANSOS_TIMEOUT_SEC=60`,
  powershellProbe: `$headers = @{ Authorization = "Bearer bansos"; "Content-Type" = "application/json" }
foreach ($m in @("gemma4:31b", "gpt-oss:20b", "mistral-Nemo-Instruct-2407", "kilo-auto/free")) {
  $body = @{ model = $m; messages = @(@{ role = "user"; content = "ping" }); max_tokens = 16 } | ConvertTo-Json -Depth 4
  try {
    $res = Invoke-RestMethod -Method Post -Uri "http://127.0.0.1:17070/v1/chat/completions" -Headers $headers -Body $body -TimeoutSec 30
    "$m => OK ($($res.model))"
  } catch {
    "$m => FAIL: $($_.Exception.Message)"
  }
}`,
};

export const BANSOS_MODELS: BansosModel[] = [
  { id: 'gemma4:31b', name: 'gemma4:31b', source: 'llm7', ownedBy: 'llm7', contextWindow: 256000, maxTokens: 16384, reasoning: false, input: ['text', 'image'], supportsTools: true, recommendedChat: true },
  { id: 'gpt-oss:20b', name: 'gpt-oss:20b', source: 'llm7', ownedBy: 'llm7', contextWindow: 128000, maxTokens: 16384, reasoning: false, input: ['text'], supportsTools: true, recommendedChat: true },
  { id: 'mistral-Nemo-Instruct-2407', name: 'Mistral Nemo Instruct', source: 'llm7', ownedBy: 'llm7', contextWindow: 128000, maxTokens: 16384, reasoning: false, input: ['text'], supportsTools: false, recommendedChat: true },
  { id: 'default', name: 'LLM7 Default', source: 'llm7', ownedBy: 'llm7', contextWindow: 128000, maxTokens: 8192, reasoning: false, input: ['text'], supportsTools: true, knownIssue: 'HTTP 400 without tools array' },
  { id: 'fast', name: 'LLM7 Fast', source: 'llm7', ownedBy: 'llm7', contextWindow: 128000, maxTokens: 8192, reasoning: false, input: ['text'], supportsTools: true },
  { id: 'nemotron-3.5-super-vl-free', name: 'Nemotron 3.5 Super VL Free', source: 'zen', ownedBy: 'zen', contextWindow: 1048576, maxTokens: 131072, reasoning: true, input: ['text', 'image'], supportsTools: true },
  { id: 'iceman-free', name: 'Iceman Free', source: 'zen', ownedBy: 'zen', contextWindow: 262144, maxTokens: 131072, reasoning: true, input: ['text'], supportsTools: true },
  { id: 'nemotron-3.5-lightning-free', name: 'Nemotron 3.5 Lightning Free', source: 'zen', ownedBy: 'zen', contextWindow: 262144, maxTokens: 262144, reasoning: true, input: ['text'], supportsTools: true },
  { id: 'deepseek-v4.1-flash-free', name: 'DeepSeek V4.1 Flash 1214 Free', source: 'zen', ownedBy: 'zen', contextWindow: 200000, maxTokens: 32000, reasoning: true, input: ['text', 'image'], supportsTools: true },
  { id: 'flint-v1.1-free', name: 'Flint 1.1 Free', source: 'zen', ownedBy: 'zen', contextWindow: 262144, maxTokens: 262144, reasoning: true, input: ['text'], supportsTools: true },
  { id: 'hy4-flash-free', name: 'Hy4 flash Free', source: 'zen', ownedBy: 'zen', contextWindow: 1048576, maxTokens: 65536, reasoning: true, input: ['text', 'image'], supportsTools: true },
  { id: 'mimo-v2.6-flash-free', name: 'MiMo-V2.6-Flash Free', source: 'zen', ownedBy: 'zen', contextWindow: 200000, maxTokens: 32000, reasoning: true, input: ['text', 'image'], supportsTools: true },
  { id: 'big-pickle', name: 'Big Pickle', source: 'zen', ownedBy: 'zen', contextWindow: 200000, maxTokens: 32000, reasoning: true, input: ['text'], supportsTools: true },
  { id: 'subq-savant-1.4-free', name: 'SubQ Savant 1.4 Free', source: 'zen', ownedBy: 'zen', contextWindow: 4194304, maxTokens: 4194304, reasoning: true, input: ['text', 'image'], supportsTools: true },
  { id: 'muse-ember-1.1-free', name: 'Muse Ember 1.1 Free', source: 'zen', ownedBy: 'zen', contextWindow: 1048576, maxTokens: 270000, reasoning: true, input: ['text', 'image'], supportsTools: true },
  { id: 'kilo-auto/free', name: 'Kilo Auto Free', source: 'kilo', ownedBy: 'kilo', contextWindow: 256000, maxTokens: 10000, reasoning: true, input: ['text'], supportsTools: true, recommendedChat: true },
  { id: 'prime-intellect/intellect-4:free', name: 'Prime Intellect: INTELLECT-4 (free)', source: 'kilo', ownedBy: 'kilo', contextWindow: 1048576, maxTokens: 10000, reasoning: true, input: ['text'], supportsTools: true },
  { id: 'scaledown/toolcall-fast:free', name: 'ScaleDown: Toolcall Fast (free)', source: 'kilo', ownedBy: 'kilo', contextWindow: 100000, maxTokens: 10000, reasoning: false, input: ['text'], supportsTools: true, knownIssue: 'Toolcall model' },
  { id: '~recursive/flint-latest:free', name: 'Recursive: Flint Latest (free)', source: 'kilo', ownedBy: 'kilo', contextWindow: 262144, maxTokens: 10000, reasoning: true, input: ['text'], supportsTools: true },
  { id: 'recursive/flint-v1.1:free', name: 'Recursive: Flint 1.1 (free)', source: 'kilo', ownedBy: 'kilo', contextWindow: 262144, maxTokens: 10000, reasoning: true, input: ['text'], supportsTools: true },
  { id: 'scaledown/toolcall:free', name: 'ScaleDown: Toolcall (free)', source: 'kilo', ownedBy: 'kilo', contextWindow: 1000000, maxTokens: 10000, reasoning: false, input: ['text'], supportsTools: true, knownIssue: 'Toolcall model' },
  { id: 'liquid/lfm-3-1.7b:free', name: 'LiquidAI: LFM3-1.7B (free)', source: 'kilo', ownedBy: 'kilo', contextWindow: 262144, maxTokens: 10000, reasoning: true, input: ['text'], supportsTools: true },
  { id: 'nvidia/nemotron-3.5-super-vl:free', name: 'NVIDIA: Nemotron 3.5 Super VL (free)', source: 'kilo', ownedBy: 'kilo', contextWindow: 1000000, maxTokens: 10000, reasoning: true, input: ['text', 'image'], supportsTools: true },
  { id: 'nvidia/nemotron-3.5-lightning:free', name: 'Nemotron 3.5 Lightning Free', source: 'kilo', ownedBy: 'kilo', contextWindow: 1000000, maxTokens: 65536, reasoning: true, input: ['text'], supportsTools: true },
  { id: 'nvidia/nemotron-3-ultra-550b-a55b:free', name: 'Nemotron 3 Ultra Free', source: 'kilo', ownedBy: 'kilo', contextWindow: 1000000, maxTokens: 65536, reasoning: true, input: ['text'], supportsTools: true },
  { id: 'nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free', name: 'Nemotron 3 Nano Omni Free', source: 'kilo', ownedBy: 'kilo', contextWindow: 256000, maxTokens: 65536, reasoning: true, input: ['text', 'image'], supportsTools: true },
  { id: 'openrouter/free', name: 'OpenRouter Free', source: 'kilo', ownedBy: 'kilo', contextWindow: 200000, maxTokens: 65536, reasoning: true, input: ['text', 'image'], supportsTools: true },
  { id: 'ovh/gpt-oss-120b', name: 'GPT-OSS 120B (OVH)', source: 'ovh', ownedBy: 'ovh', contextWindow: 131072, maxTokens: 32768, reasoning: true, input: ['text'], supportsTools: true },
  { id: 'ovh/gpt-oss-20b', name: 'GPT-OSS 20B (OVH)', source: 'ovh', ownedBy: 'ovh', contextWindow: 131072, maxTokens: 32768, reasoning: true, input: ['text'], supportsTools: true },
  { id: 'ovh/Qwen3.5-397B-A17B', name: 'Qwen3.5 397B A17B (OVH)', source: 'ovh', ownedBy: 'ovh', contextWindow: 262144, maxTokens: 65536, reasoning: true, input: ['text', 'image'], supportsTools: true },
  { id: 'ovh/Qwen3.8-27B', name: 'Qwen3.8 27B (OVH)', source: 'ovh', ownedBy: 'ovh', contextWindow: 262144, maxTokens: 32768, reasoning: true, input: ['text', 'image'], supportsTools: true },
  { id: 'ovh/Qwen3.6-27B', name: 'Qwen3.6 27B (OVH)', source: 'ovh', ownedBy: 'ovh', contextWindow: 262144, maxTokens: 65536, reasoning: true, input: ['text', 'image'], supportsTools: true },
  { id: 'ovh/Qwen3.5-9B', name: 'Qwen3.5 9B (OVH)', source: 'ovh', ownedBy: 'ovh', contextWindow: 262144, maxTokens: 65536, reasoning: true, input: ['text', 'image'], supportsTools: true },
  { id: 'ovh/Mistral-Small-3.2-24B-Instruct-2506', name: 'Mistral Small 3.2 24B (OVH)', source: 'ovh', ownedBy: 'ovh', contextWindow: 131072, maxTokens: 16384, reasoning: false, input: ['text', 'image'], supportsTools: true, recommendedChat: true },
  { id: 'ovh/Meta-Llama-3_3-70B-Instruct', name: 'Llama 3.3 70B (OVH)', source: 'ovh', ownedBy: 'ovh', contextWindow: 131072, maxTokens: 16384, reasoning: false, input: ['text'], supportsTools: true, recommendedChat: true },
  { id: 'ovh/Qwen2.5-VL-72B-Instruct', name: 'Qwen2.5 VL 72B (OVH)', source: 'ovh', ownedBy: 'ovh', contextWindow: 32768, maxTokens: 32768, reasoning: false, input: ['text', 'image'], supportsTools: true },
];
