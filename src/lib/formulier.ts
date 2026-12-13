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
    // Naar de vaste kopie in public/__forms.html, zodat Netlify het altijd opvangt.
    const res = await fetch('/__forms.html', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ 'form-name': formName, ...velden }).toString(),
    });
    if (!res.ok) console.error('Formulier niet verstuurd:', res.status, res.statusText);
    return res.ok;
  } catch (err) {
    console.error('Formulier niet verstuurd:', err);
    return false;
  }
}
