import { navigate } from '../lib/navigate';
import { verstuurFormulier } from '../lib/formulier';
import React, { useState } from 'react';
import {
  type PageRoute,
  SITE_META,
} from '../data/eerderData';

interface ContactAndLegalPageProps {
  mode: 'contact' | 'privacy' | 'cookies';
  onNavigate?: (page: PageRoute) => void;
}

export const ContactAndLegalPage: React.FC<ContactAndLegalPageProps> = ({ mode, onNavigate = navigate }) => {
  const [topic, setTopic] = useState('Algemene vragen');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [botField, setBotField] = useState('');

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Vul alstublieft uw naam in.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Vul een geldig e-mailadres in.');
      return;
    }
    if (!message.trim()) {
      setError('Vul alstublieft een kort bericht in.');
      return;
    }
    setError('');
    setSending(true);
    const ok = await verstuurFormulier('contact', {
      onderwerp: topic,
      naam: name,
      email,
      bericht: message,
      'bot-field': botField,
    });
    setSending(false);
    if (ok) {
      setSent(true);
    } else {
      setError('Het versturen is niet gelukt. Probeer het later opnieuw of mail ons rechtstreeks.');
    }
  };

  if (mode === 'privacy') {
    return (
      <div className="bg-[#FAF8F7] py-16 sm:py-20">
        <div className="mx-auto max-w-[820px] px-4 sm:px-8 space-y-6">
          <p className="text-sm font-semibold text-[#8E1432]">Juridisch &amp; AVG</p>
          <h1 className="font-serif-display text-4xl font-medium text-[#3E0110]">
            Privacyverklaring Stichting EERDER
          </h1>
          <div className="rounded-2xl border border-[#5B0117]/12 bg-white p-8 space-y-5 text-sm sm:text-base leading-relaxed text-[#4A2A33]">
            <p>
              Stichting EERDER respecteert de privacy van alle bezoekers, donateurs, actievoerders
              en samenwerkingspartners en verwerkt persoonsgegevens zorgvuldig volgens de Algemene
              Verordening Gegevensbescherming (AVG).
            </p>
            <h2 className="font-serif-display text-xl font-medium text-[#3E0110]">
              Welke gegevens verwerken wij?
            </h2>
            <p>
              Alleen gegevens die u zelf invult via een contact-, actie- of donatieformulier of
              waarvoor u expliciet toestemming geeft (zoals bij inschrijving voor de nieuwsbrief).
            </p>
            <h2 className="font-serif-display text-xl font-medium text-[#3E0110]">
              Contactgegevens functionaris gegevensbescherming / bestuur
            </h2>
            <p className="font-mono-tabular text-xs bg-[#F5EEF0] p-4 rounded-xl border border-[#5B0117]/10">
              {SITE_META.foundationName} · {SITE_META.kvkPlaceholder} · {SITE_META.emailPlaceholder}
            </p>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="text-sm font-semibold text-[#5B0117] underline underline-offset-4"
            >
              Vragen over uw privacy? Neem contact op
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (mode === 'cookies') {
    return (
      <div className="bg-[#FAF8F7] py-16 sm:py-20">
        <div className="mx-auto max-w-[820px] px-4 sm:px-8 space-y-6">
          <p className="text-sm font-semibold text-[#8E1432]">Transparantie</p>
          <h1 className="font-serif-display text-4xl font-medium text-[#3E0110]">
            Cookiebeleid Stichting EERDER
          </h1>
          <div className="rounded-2xl border border-[#5B0117]/12 bg-white p-8 space-y-5 text-sm sm:text-base leading-relaxed text-[#4A2A33]">
            <p>
              Deze website is ontworpen met maximale aandacht voor privacy. Er worden geen
              advertentie- of trackingcookies geplaatst zonder voorafgaande toestemming.
            </p>
            <p>
              Indien op een later moment privacyvriendelijke statistieken of externe
              betaalproviders worden toegevoegd, wordt dit cookiebeleid daarop aangepast en waar
              wettelijk vereist voorzien van een duidelijke keuze.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF8F7]">
      <section className="bg-[#F5EEF0] border-b border-[#5B0117]/10 py-16 sm:py-20">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-8">
          <p className="text-sm font-semibold text-[#8E1432] mb-3">Contact</p>
          <h1 className="font-serif-display text-4xl sm:text-5xl font-medium tracking-tight text-[#3E0110] max-w-3xl text-balance leading-[1.08]">
            Stel een vraag, deel een idee of werk samen.
          </h1>
          <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#4A2A33]">
            Voor algemene vragen, sponsoring, persverzoeken, onderzoeksvoorstellen en deelname aan
            acties.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-[#5B0117]/12 bg-white p-7 space-y-4">
              <h2 className="font-serif-display text-2xl font-medium text-[#3E0110]">
                Gegevens Stichting EERDER
              </h2>
              <dl className="divide-y divide-[#5B0117]/10 text-sm">
                <div className="py-3">
                  <dt className="text-xs text-[#5E454C]">E-mailadres</dt>
                  <dd className="font-medium text-[#3E0110] mt-0.5">{SITE_META.emailPlaceholder}</dd>
                </div>
                <div className="py-3">
                  <dt className="text-xs text-[#5E454C]">Telefoon</dt>
                  <dd className="font-medium text-[#3E0110] mt-0.5">{SITE_META.phonePlaceholder}</dd>
                </div>
                <div className="py-3">
                  <dt className="text-xs text-[#5E454C]">Vestigingsadres</dt>
                  <dd className="font-medium text-[#3E0110] mt-0.5">{SITE_META.addressPlaceholder}</dd>
                </div>
                <div className="py-3">
                  <dt className="text-xs text-[#5E454C]">KvK &amp; ANBI</dt>
                  <dd className="font-mono-tabular text-xs text-[#3E0110] mt-0.5 space-y-1">
                    <p>{SITE_META.kvkPlaceholder}</p>
                    <p>{SITE_META.rsinPlaceholder}</p>
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl border border-[#5B0117]/12 bg-white p-7 sm:p-9">
            <h2 className="font-serif-display text-2xl font-medium text-[#3E0110] mb-6">
              Contactformulier
            </h2>
            {sent ? (
              <div className="rounded-xl bg-[#F5E9EC] border border-[#8E1432]/25 p-6 text-sm text-[#3E0110]">
                <p className="font-semibold mb-1">Bericht geregistreerd (voorbereidingsmodus)</p>
                <p className="text-[#4A2A33] mb-4">
                  Bedankt {name}. Uw bericht onder het onderwerp “{topic}” is klaargezet. Zodra de
                  e-mailkoppeling van Stichting EERDER geactiveerd is, wordt uw bericht direct
                  verzonden.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setName('');
                    setEmail('');
                    setMessage('');
                  }}
                  className="text-xs font-semibold underline"
                >
                  Nieuw bericht opstellen
                </button>
              </div>
            ) : (
              <form
                name="contact"
                method="POST"
                data-netlify="true"
                netlify-honeypot="bot-field"
                onSubmit={handleContactSubmit}
                noValidate
                className="space-y-4"
              >
                <input type="hidden" name="form-name" value="contact" />
                <p hidden>
                  <label>
                    Niet invullen:{' '}
                    <input name="bot-field" value={botField} onChange={(e) => setBotField(e.target.value)} />
                  </label>
                </p>
                <div>
                  <label htmlFor="contact-topic" className="block text-xs font-medium text-[#5E454C] mb-1">
                    Onderwerp
                  </label>
                  <select
                    id="contact-topic"
                    name="onderwerp"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full rounded-xl border border-[#5B0117]/20 px-3.5 py-2.5 text-sm bg-white min-h-[44px]"
                  >
                    <option value="Algemene vragen">Algemene vragen</option>
                    <option value="Idee voor een actie">Idee voor een actie delen</option>
                    <option value="Sponsoring">Sponsoring &amp; zakelijke samenwerking</option>
                    <option value="Pers">Pers &amp; media</option>
                    <option value="Onderzoeksvoorstellen">Onderzoeksvoorstellen</option>
                    <option value="Deelname aan acties">Deelname aan acties</option>
                  </select>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-medium text-[#5E454C] mb-1">
                      Naam *
                    </label>
                    <input
                      id="contact-name"
                      name="naam"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Uw naam"
                      className="w-full rounded-xl border border-[#5B0117]/20 px-3.5 py-2.5 text-sm min-h-[44px]"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-medium text-[#5E454C] mb-1">
                      E-mailadres *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="naam@voorbeeld.nl"
                      className="w-full rounded-xl border border-[#5B0117]/20 px-3.5 py-2.5 text-sm min-h-[44px]"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="contact-msg" className="block text-xs font-medium text-[#5E454C] mb-1">
                    Bericht *
                  </label>
                  <textarea
                    id="contact-msg"
                    name="bericht"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Waarmee kunnen wij helpen?"
                    className="w-full rounded-xl border border-[#5B0117]/20 px-3.5 py-2.5 text-sm"
                  />
                </div>
                {error && <p role="alert" className="text-xs text-red-700">{error}</p>}
                <button
                  type="submit"
                  disabled={sending}
                  className="rounded-full bg-[#5B0117] px-7 py-3.5 text-sm font-semibold text-[#FAF8F7] hover:bg-[#730621] min-h-[46px]"
                >
                  {sending ? 'Bezig met versturen…' : 'Verstuur bericht'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
