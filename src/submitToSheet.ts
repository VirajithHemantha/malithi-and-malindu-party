import { GOOGLE_SCRIPT_URL } from './config';

/** Resolves only once the Apps Script confirms the row was saved. */
export async function submitToSheet(sheet: 'RSVP' | 'Wishes', fields: Record<string, string>) {
  if (!GOOGLE_SCRIPT_URL) throw new Error('GOOGLE_SCRIPT_URL is not set in src/config.ts');

  const response = await fetch(GOOGLE_SCRIPT_URL, {
    method: 'POST',
    body: new URLSearchParams({ sheet, ...fields }),
  });
  const data = await response.json();
  if (data.result !== 'success') throw new Error(data.error || 'Could not save');
}
