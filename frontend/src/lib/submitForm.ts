// Web3Forms access key. Public by design: it can only deliver to the inbox it was
// registered with (set at https://web3forms.com, not in this code).
export const WEB3FORMS_ACCESS_KEY = '89f8cc17-ba3c-4b22-9a46-de056f13bdb1';

const ENDPOINT = 'https://api.web3forms.com/submit';

// Fields used only for client-side checks; never sent.
const LOCAL_ONLY_FIELDS = new Set(['captcha', 'captchaInput']);

export const SUBMIT_ERROR_MESSAGE =
  "Couldn't send right now. Please try again, or call / WhatsApp us directly.";

export async function submitForm(subject: string, fields: Record<string, string>): Promise<void> {
  const payload: Record<string, string> = {
    access_key: WEB3FORMS_ACCESS_KEY,
    subject,
    from_name: 'The World School Website',
  };
  for (const [key, value] of Object.entries(fields)) {
    if (!LOCAL_ONLY_FIELDS.has(key) && value.trim()) payload[key] = value.trim();
  }
  // Web3Forms uses a field named "email" as the reply-to address.

  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  });
  const json = (await res.json().catch(() => ({}))) as { success?: boolean; message?: string };
  if (!res.ok || !json.success) {
    throw new Error(json.message || `Form submission failed (${res.status})`);
  }
}
