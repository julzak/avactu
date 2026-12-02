export const MODELS = {
  synthesis: process.env.SYNTHESIS_MODEL || "claude-opus-5-5",
  synthesisFallback: process.env.SYNTHESIS_FALLBACK_MODEL || "claude-opus-5-5",
} as const;
