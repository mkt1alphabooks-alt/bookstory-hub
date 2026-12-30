import Anthropic from '@anthropic-ai/sdk';
import faq from '@/data/tro-ly/faq.json';
import { dungHuongDan, dungCauHoi, kiemTra, LUOC_DO } from './nhacViec';

const HUONG_DAN = dungHuongDan(faq);

export async function soanTraLoi(dauVao) {
  const client = new Anthropic({ timeout: 40_000, maxRetries: 1 });
  const res = await client.beta.messages.create({
    model: process.env.TRO_LY_MODEL || 'claude-opus-5-6',
    max_tokens: 6000,
    betas: ['server-side-fallback-2026-07-01'],
    fallbacks: 'default',
    system: [{ type: 'text', text: HUONG_DAN, cache_control: { type: 'ephemeral' } }],
    output_config: { effort: 'low', format: { type: 'json_schema', schema: LUOC_DO } },
    messages: [{ role: 'user', content: dungCauHoi(dauVao) }],
  });
  if (res.stop_reason !== 'end_turn') throw new Error(`Không có câu trả lời dùng được: ${res.stop_reason}`);
  const text = res.content.filter((b) => b.type === 'text').map((b) => b.text).join('');
  return kiemTra(JSON.parse(text), dauVao.kenh);
}
