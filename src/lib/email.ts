import { workerEnv } from './cloudflare';

// Use the Email Sending binding on Cloudflare and the REST API on Vercel.
// Returns false when sending is not configured (local dev), so the caller can
// fall back to showing the link.

export async function sendEmail(msg: { to: string; subject: string; text: string; html: string }): Promise<boolean> {
  const from = process.env.EMAIL_FROM ?? 'silas@rhyneer.com';
  const name = 'Alaria Codex';
  const env = workerEnv();
  if (env) {
    await env.EMAIL.send({ ...msg, from: { email: from, name } });
    return true;
  }

  const token = process.env.CLOUDFLARE_EMAIL_TOKEN;
  const account = process.env.CLOUDFLARE_ACCOUNT_ID;
  if (!token || !account) return false;
  const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${account}/email/sending/send`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...msg, from: { address: from, name } }),
  });
  const j = (await res.json().catch(() => null)) as { success?: boolean; errors?: { message: string }[] } | null;
  if (!res.ok || !j?.success) {
    throw new Error(`Email send failed: ${j?.errors?.map((e) => e.message).join('; ') || res.status}`);
  }
  return true;
}
