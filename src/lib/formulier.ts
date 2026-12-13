/**
 * Verstuurt een formulier naar Netlify Forms.
 * Netlify vangt de inzending op en stuurt een e-mail naar het ingestelde adres
 * (Netlify → Forms → Form notifications).
 */
export async function verstuurFormulier(
  formName: string,
  velden: Record<string, string>,
): Promise<boolean> {
  try {
    const res = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ 'form-name': formName, ...velden }).toString(),
    });
    return res.ok;
  } catch {
    return false;
  }
}
