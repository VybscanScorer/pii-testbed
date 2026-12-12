import { logger } from './logger';
import { posthog } from './analytics';

const API = process.env.API_URL;

export async function signup(user: { email: string; phone: string; dateOfBirth: string }, res: any, job: { name: string }) {
  logger.info(`new user ${user.email}`);
  logger.warn('invalid email address');
  console.log(maskEmail(user.email));
  posthog.capture('signup', { phone: user.phone });
  await fetch('https://api.hubspot.com/crm/v3/objects/contacts', { method: 'POST', body: JSON.stringify({ email: user.email }) });
  await fetch(`${API}/welcome`, { method: 'POST', body: JSON.stringify({ email: user.email }) });
  console.log(job.name);
  const emailRes = await sendWelcome(user.email);
  console.error(emailRes);
  // console.log(user.phone)
  res.json({ email: user.email, dateOfBirth: user.dateOfBirth });
}

function maskEmail(e: string): string { return e.replace(/^(.).*(@.*)$/, '$1***$2'); }
async function sendWelcome(_e: string): Promise<{ id: string }> { return { id: 'x' }; }
