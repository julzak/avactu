// Diag ad hoc : claude-opus-5-5 accepte-t-il les paramètres de la synthèse (effort high, cache system, 16384) ?
import Anthropic from '@anthropic-ai/sdk';
import { MODELS } from '../config/models.js';
const r = await new Anthropic().messages.create({
  model: MODELS.synthesis, max_tokens: 16384,
  system: [{ type: 'text', text: 'Réponds en JSON strict.', cache_control: { type: 'ephemeral' } }],
  messages: [{ role: 'user', content: 'Renvoie {"ok": true}' }],
  output_config: { effort: 'high' },
} as Anthropic.MessageCreateParamsNonStreaming);
console.log(r.model, r.stop_reason, r.content.map((b) => b.type).join(','), JSON.stringify(r.content.find((b) => b.type === 'text')));
