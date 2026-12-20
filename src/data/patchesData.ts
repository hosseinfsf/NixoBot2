import type { CodePatch } from '../types/workspace';

export const CODE_PATCHES: CodePatch[] = [
  {
    id: 'adapters-import-error',
    filePath: 'app/ai/adapters.py',
    titleEn: 'Fix ImportError: OpenAICompatAdapter & ProviderError',
    titleFa: 'رفع خطای ImportError برای OpenAICompatAdapter و ProviderError',
    severity: 'critical',
    issueEn:
      'pytest collection failed in tests/phase15/test_ai_provider_architecture.py line 13 because app/ai/adapters.py defines OpenAICompatibleAdapter without exporting OpenAICompatAdapter or ProviderError.',
    issueFa:
      'در اجرای pytest، فایل test_ai_provider_architecture.py به دلیل نبودن OpenAICompatAdapter و ProviderError در app/ai/adapters.py متوقف شد.',
    beforeCode: `class OpenAICompatibleAdapter:
    async def generate(self, spec: ProviderSpec, request: AIRequest, *, model: str) -> AIResponse:
        ...

# Missing exports expected by tests/phase15/test_ai_provider_architecture.py:
# - ProviderError
# - OpenAICompatAdapter`,
    afterCode: `class ProviderError(RuntimeError):
    """Normalized provider failure carrying HTTP status and retry classification."""

    def __init__(
        self,
        message: str,
        *,
        status_code: int | None = None,
        retryable: bool = True,
        provider: str = "",
        model: str = "",
    ) -> None:
        super().__init__(message)
        self.status_code = status_code
        self.retryable = retryable
        self.provider = provider
        self.model = model


class OpenAICompatibleAdapter:
    async def generate(self, spec: ProviderSpec, request: AIRequest, *, model: str) -> AIResponse:
        ...


# Backward-compatible alias expected by phase15 architecture tests
OpenAICompatAdapter = OpenAICompatibleAdapter`,
    downloadName: 'adapters_patch.py',
    verificationCmd: 'pytest -v tests\\phase15\\test_ai_provider_architecture.py',
  },
  {
    id: 'airesponse-contract-drift',
    filePath: 'app/ai/types.py & tests/phase15/',
    titleEn: 'Align AIResponse contract (attempts list vs int, mutability)',
    titleFa: 'هم‌ترازی قرارداد AIResponse بین router.py و تست‌های phase15',
    severity: 'high',
    issueEn:
      'Backed-up types.py had frozen=True and attempts: int = 1, while current router.py mutates resp.latency_ms, resp.attempts = list(attempts), and resp.metadata. Also test_ai_provider_architecture.py asserts response.attempts == 2 whereas test_ai_response_contract.py asserts ["mock:m1#try1"].',
    issueFa:
      'نسخه پشتیبان types.py دارای frozen=True و attempts: int بود، اما router.py فعلی فیلدها را تغییر می‌دهد و attempts را لیست می‌نویسد.',
    beforeCode: `# data/backups/patch_bansos_*/app/ai/types.py
@dataclass(frozen=True, slots=True)
class AIResponse:
    text: str
    ...
    attempts: int = 1
    metadata: dict[str, Any] = field(default_factory=dict)

# tests/phase15/test_ai_provider_architecture.py:403
assert response.attempts == 2`,
    afterCode: `# Unified contract in app/ai/types.py (mutable slots dataclass matching router.py)
@dataclass(slots=True)
class AIResponse:
    text: str
    provider: str
    model: str
    tokens_in: int = 0
    tokens_out: int = 0
    cost_usd: float = 0.0
    fallback_used: bool = False
    attempts: list[str] = field(default_factory=list)
    latency_ms: int = 0
    metadata: dict[str, object] = field(default_factory=dict)

# Update tests/phase15/test_ai_provider_architecture.py:403 to:
assert len(response.attempts) == 2`,
    downloadName: 'types_contract_fix.py',
    verificationCmd: 'pytest -v tests\\phase15\\test_ai_response_contract.py tests\\phase15\\test_ai_provider_architecture.py',
  },
  {
    id: 'mojibake-utf8-fix',
    filePath: 'app/telegram/bot/handlers/chat.py',
    titleEn: 'Fix UTF-8 mojibake characters & add scanner script',
    titleFa: 'اصلاح کاراکترهای خراب UTF-8 در chat.py و تست phase8',
    severity: 'medium',
    issueEn:
      'Windows-1252 / UTF-8 double-encoding corrupted the warning emoji in chat.py line 15 and the bullet character in tests/phase8/test_briefing_reports_and_scheduler.py line 22.',
    issueFa:
      'انکودینگ اشتباه باعث خرابی ایموجی هشدار در chat.py و کاراکتر بولت در test_briefing_reports_and_scheduler.py شده است.',
    beforeCode: `# app/telegram/bot/handlers/chat.py
FRIENDLY_UNAVAILABLE = (
    "âš ï¸  I'm temporarily unable to reach any AI provider. Please try again in a few minutes."
)

# tests/phase8/test_briefing_reports_and_scheduler.py
return AIResponse(text="â€¢ Bullet summary from mock AI", provider="mock", model="m1")`,
    afterCode: `# app/telegram/bot/handlers/chat.py (save strictly as UTF-8 without BOM)
FRIENDLY_UNAVAILABLE = (
    "⚠️ I'm temporarily unable to reach any AI provider. Please try again in a few minutes."
)

# tests/phase8/test_briefing_reports_and_scheduler.py
return AIResponse(text="• Bullet summary from mock AI", provider="mock", model="m1")`,
    downloadName: 'scan_mojibake.ps1',
    verificationCmd:
      'Get-ChildItem -Recurse -Include *.py,*.md,*.json | Select-String -Pattern "â€|âš|Ã|ï¸"',
  },
  {
    id: 'bansos-default-model',
    filePath: 'app/config/settings.py',
    titleEn: 'Replace Bansos "default" model & add NoDecode for CSV env vars',
    titleFa: 'تغییر مدل پیش‌فرض Bansos و بررسی NoDecode در settings.py',
    severity: 'high',
    issueEn:
      'Bansos routes model="default" to a toolcall-only model that returns HTTP 400 when tools are omitted. Also check that ai_fallback_providers supports comma-separated env strings via NoDecode.',
    issueFa:
      'مدل default در Bansos خطای HTTP 400 برمی‌گرداند. همچنین استفاده از NoDecode برای متغیرهای CSV بررسی شود.',
    beforeCode: `bansos_model: str = "default"
bansos_fallback_model: str = "kilo-auto/free"

ai_fallback_providers: list[str] = Field(
    default_factory=lambda: ["deepseek", "openrouter", "gemini"]
)`,
    afterCode: `from typing import Annotated, Literal
from pydantic_settings import BaseSettings, NoDecode, SettingsConfigDict

bansos_model: str = "gemma4:31b"
bansos_fallback_model: str = "kilo-auto/free"

ai_fallback_providers: Annotated[list[str], NoDecode] = Field(
    default_factory=lambda: ["deepseek", "openrouter", "gemini"]
)`,
    downloadName: 'settings_bansos_fix.py',
    verificationCmd: 'python -c "from app.config.settings import Settings; print(Settings(ai_fallback_providers=\'groq,gemini\').ai_fallback_providers)"',
  },
];
