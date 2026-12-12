import OpenAI from 'openai';

const client = new OpenAI();

export async function summarize(user: { email: string; bio: string }) {
  return client.chat.completions.create({ model: 'gpt-4o-mini', messages: [{ role: 'user', content: `Summarize ${user.bio} for ${user.email}` }] });
}
