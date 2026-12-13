import { navigate } from '../lib/navigate';
import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  type PageRoute,
  SITE_META,
} from '../data/eerderData';
import { EerderLogo } from '../components/EerderLogo';
import { ShareBar } from '../components/ReusableCards';

interface DoneerPageProps {
  mode: 'doneer' | 'bedankt';
  onNavigate?: (page: PageRoute) => void;
}

const PRESET_AMOUNTS = [15, 25, 50, 100];

export const DoneerPage: React.FC<DoneerPageProps> = ({ mode, onNavigate = navigate }) => {
  const [frequency, setFrequency] = useState<'eenmalig' | 'maandelijks'>('eenmalig');
  const [donorType, setDonorType] = useState<'particulier' | 'zakelijk'>('particulier');
  const [amount, setAmount] = useState<number>(25);
  const [customInput, setCustomInput] = useState<string>('25');
  const [companyName, setCompanyName] = useState('');
  const [donorName, setDonorName] = useState('');
  const [donorEmail, setDonorEmail] = useState('');
  const [error, setError] = useState('');
  const [integrationNotice, setIntegrationNotice] = useState(false);

  const handleAmountSelect = (val: number) => {
    setAmount(val);
    setCustomInput(String(val));
  };

  const handleCustomChange = (val: string) => {
    setCustomInput(val);
    const parsed = Number(val);
    setAmount(Number.isFinite(parsed) && parsed > 0 ? Math.round(parsed) : 0);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || amount < 5) {
      setError('Kies of vul een bedrag van minimaal € 5 in.');
      return;
    }
    if (!donorName.trim()) {
      setError('Vul alstublieft uw naam in.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(donorEmail.trim())) {
      setError('Vul een geldig e-mailadres in.');
      return;
    }
    setError('');
    // Belangrijk: simuleer nooit een geslaagde betaling zolang er geen echte betaalprovider gekoppeld is.
    setIntegrationNotice(true);
  };

  if (mode === 'bedankt') {
    return (
      <div className="bg-[#FAF8F7] py-16 sm:py-24">
        <div className="mx-auto max-w-[780px] px-4 sm:px-8">
          <div className="rounded-2xl border border-[#5B0117]/15 bg-white p-8 sm:p-12">
            <div className="mb-6">
              <EerderLogo variant="dark" />
            </div>
            <p className="text-xs font-semibold text-[#8E1432] mb-3">
              Voorbeeldweergave · Bedankpagina na een voltooide betaling
            </p>
            <h1 className="font-serif-display text-3xl sm:text-5xl font-medium text-[#3E0110] mb-5 leading-tight">
              Dank je wel voor je steun aan Stichting EERDER.
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#4A2A33] mb-6">
              Elke bijdrage helpt om wetenschappelijk onderzoek naar eerdere ontdekking van
              eierstokkanker mogelijk te maken. Samen werken we aan een toekomst waarin minder
              vrouwen te laat horen wat zij eerder hadden willen weten.
            </p>

            <div className="rounded-xl bg-[#F5EEF0] border border-[#5B0117]/10 p-5 text-sm text-[#4A2A33] mb-8">
              <p className="font-semibold text-[#3E0110] mb-1">
                Let op (ontwikkelomgeving):
              </p>
              <p>
                Deze pagina toont het ontwerp van de bedankpagina waar donateurs na een echte
                iDEAL- of automatische incassobetaling op uitkomen. Er is geen betaling
                gesimuleerd.
              </p>
            </div>

            <div className="space-y-3 mb-8">
              <p className="text-sm font-semibold text-[#3E0110]">
                Wil je het bereik nog groter maken? Deel onze missie:
              </p>
              <ShareBar />
            </div>

            <div className="flex flex-wrap gap-3 pt-4 border-t border-[#5B0117]/10">
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="rounded-full bg-[#5B0117] px-6 py-3 text-sm font-semibold text-[#FAF8F7] hover:bg-[#730621] min-h-[44px]"
              >
                Terug naar Home
              </button>
              <button
                type="button"
                onClick={() => onNavigate('doneer')}
                className="rounded-full border border-[#5B0117]/25 px-6 py-3 text-sm font-semibold text-[#3E0110] hover:bg-[#F5EEF0] min-h-[44px]"
              >
                Terug naar Doneren
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF8F7]">
      <section className="bg-[#F5EEF0] border-b border-[#5B0117]/10 py-16 sm:py-20">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-8">
          <p className="text-sm font-semibold text-[#8E1432] mb-3">Doneer</p>
          <h1 className="font-serif-display text-4xl sm:text-5xl font-medium tracking-tight text-[#3E0110] max-w-3xl text-balance leading-[1.08]">
            Jouw bijdrage kan het verschil maken.
          </h1>
          <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#4A2A33]">
            Elke donatie helpt Stichting EERDER om onderzoek naar eerdere ontdekking van
            eierstokkanker te ondersteunen.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Donation Configurator */}
          <div className="lg:col-span-7 rounded-2xl border border-[#5B0117]/12 bg-white p-6 sm:p-9">
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {/* Donor Type: Particulier vs Zakelijk */}
              <div>
                <span className="block text-xs font-semibold text-[#5E454C] mb-2">
                  Ik doneer namens
                </span>
                <div className="grid grid-cols-2 gap-2 rounded-xl bg-[#F5EEF0] p-1 border border-[#5B0117]/10">
                  <button
                    type="button"
                    onClick={() => {
                      setDonorType('particulier');
                      if (amount >= 250) handleAmountSelect(50);
                    }}
                    className={`rounded-lg py-2.5 text-sm font-semibold min-h-[44px] transition-colors ${
                      donorType === 'particulier'
                        ? 'bg-white text-[#3E0110] shadow-sm'
                        : 'text-[#5E454C] hover:text-[#3E0110]'
                    }`}
                  >
                    Particulier
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDonorType('zakelijk');
                      handleAmountSelect(250);
                    }}
                    className={`rounded-lg py-2.5 text-sm font-semibold min-h-[44px] transition-colors ${
                      donorType === 'zakelijk'
                        ? 'bg-white text-[#3E0110] shadow-sm'
                        : 'text-[#5E454C] hover:text-[#3E0110]'
                    }`}
                  >
                    Bedrijf / grotere gift
                  </button>
                </div>
              </div>

              {/* Frequency: Eenmalig vs Maandelijks */}
              <div>
                <span className="block text-xs font-semibold text-[#5E454C] mb-2">
                  Frequentie
                </span>
                <div className="grid grid-cols-2 gap-2 rounded-xl bg-[#F5EEF0] p-1 border border-[#5B0117]/10">
                  <button
                    type="button"
                    onClick={() => setFrequency('eenmalig')}
                    className={`rounded-lg py-2.5 text-sm font-semibold min-h-[44px] transition-colors ${
                      frequency === 'eenmalig'
                        ? 'bg-[#5B0117] text-[#FAF8F7]'
                        : 'text-[#5E454C] hover:text-[#3E0110]'
                    }`}
                  >
                    Eenmalig doneren
                  </button>
                  <button
                    type="button"
                    onClick={() => setFrequency('maandelijks')}
                    className={`rounded-lg py-2.5 text-sm font-semibold min-h-[44px] transition-colors ${
                      frequency === 'maandelijks'
                        ? 'bg-[#5B0117] text-[#FAF8F7]'
                        : 'text-[#5E454C] hover:text-[#3E0110]'
                    }`}
                  >
                    Maandelijks doneren
                  </button>
                </div>
              </div>

              {/* Amount */}
              <div>
                <span className="block text-xs font-semibold text-[#5E454C] mb-2">
                  {donorType === 'zakelijk'
                    ? 'Zakelijke bijdrage (voorbeeldbedragen of eigen bedrag)'
                    : 'Kies een bedrag'}
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-3">
                  {(donorType === 'zakelijk' ? [250, 500, 1000, 2500] : PRESET_AMOUNTS).map(
                    (preset) => {
                      const active = amount === preset;
                      return (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => handleAmountSelect(preset)}
                          className={`rounded-xl border py-3 font-mono-tabular text-base font-medium min-h-[48px] transition-colors ${
                            active
                              ? 'border-[#5B0117] bg-[#5B0117] text-[#FAF8F7]'
                              : 'border-[#5B0117]/15 bg-[#FAF8F7] text-[#3E0110] hover:border-[#8E1432]'
                          }`}
                        >
                          € {preset}
                        </button>
                      );
                    }
                  )}
                </div>
                <label htmlFor="custom-amount" className="block text-xs font-medium text-[#5E454C] mb-1">
                  Of kies een vrij bedrag (EUR)
                </label>
                <input
                  id="custom-amount"
                  type="number"
                  min={5}
                  step={1}
                  value={customInput}
                  onChange={(e) => handleCustomChange(e.target.value)}
                  className="w-full rounded-xl border border-[#5B0117]/20 px-3.5 py-2.5 font-mono-tabular text-base min-h-[46px]"
                />
              </div>

              {/* Donor info */}
              <div className="space-y-4">
                {donorType === 'zakelijk' && (
                  <div>
                    <label htmlFor="donor-company" className="block text-xs font-medium text-[#5E454C] mb-1">
                      Bedrijfsnaam
                    </label>
                    <input
                      id="donor-company"
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="Naam van uw organisatie"
                      className="w-full rounded-xl border border-[#5B0117]/20 px-3.5 py-2.5 text-sm min-h-[44px]"
                    />
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="donor-name" className="block text-xs font-medium text-[#5E454C] mb-1">
                      Naam *
                    </label>
                    <input
                      id="donor-name"
                      type="text"
                      value={donorName}
                      onChange={(e) => setDonorName(e.target.value)}
                      placeholder="Voor- en achternaam"
                      className="w-full rounded-xl border border-[#5B0117]/20 px-3.5 py-2.5 text-sm min-h-[44px]"
                    />
                  </div>
                  <div>
                    <label htmlFor="donor-email" className="block text-xs font-medium text-[#5E454C] mb-1">
                      E-mailadres *
                    </label>
                    <input
                      id="donor-email"
                      type="email"
                      value={donorEmail}
                      onChange={(e) => setDonorEmail(e.target.value)}
                      placeholder="naam@voorbeeld.nl"
                      className="w-full rounded-xl border border-[#5B0117]/20 px-3.5 py-2.5 text-sm min-h-[44px]"
                    />
                  </div>
                </div>
              </div>

              {error && (
                <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full rounded-full bg-[#5B0117] px-6 py-4 text-base font-semibold text-[#FAF8F7] hover:bg-[#730621] transition-colors min-h-[52px]"
              >
                {amount > 0
                  ? `Ga verder met ${frequency === 'maandelijks' ? 'maandelijkse' : 'eenmalige'} donatie van € ${amount}`
                  : 'Ga verder naar betalen'}
              </button>

              {/* Honest Payment Integration Feedback (NO simulated success) */}
              {integrationNotice && (
                <div
                  role="status"
                  className="rounded-xl border border-[#8E1432]/35 bg-[#F5EEF0] p-5 space-y-3"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#3E0110]">
                      Betaalintegratie wordt nog gekoppeld — geen betaling uitgevoerd
                    </p>
                    <p className="text-xs leading-relaxed text-[#4A2A33] mt-1">
                      {SITE_META.paymentIntegrationNote} Uw geselecteerde voorkeur (
                      {frequency}, € {amount}
                      {companyName ? `, namens ${companyName}` : ''}) is niet verwerkt en er
                      is geen geslaagde betaling gesimuleerd.
                    </p>
                    <p className="text-sm leading-relaxed text-[#3E0110] mt-3">
                      <strong>Doneren kan nu al via een overboeking</strong> naar{' '}
                      <span className="font-mono-tabular">{SITE_META.iban}</span> ten name van{' '}
                      {SITE_META.foundationName}, onder vermelding van &ldquo;Gift&rdquo;.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => onNavigate('bedankt')}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-white border border-[#5B0117]/20 px-3.5 py-2 text-xs font-semibold text-[#3E0110] hover:bg-[#ECE0E3]"
                    >
                      <span>Bekijk voorbeeld van de bedankpagina</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('contact')}
                      className="text-xs font-semibold text-[#5B0117] underline underline-offset-4 py-2"
                    >
                      Neem contact op voor een zakelijke gift of factuur
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>

          {/* Right column: Spending transparency & ANBI note */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-[#5B0117]/12 bg-white p-7 space-y-4">
              <h2 className="font-serif-display text-2xl font-medium text-[#3E0110]">
                Besteding van donaties
              </h2>
              <p className="text-sm leading-relaxed text-[#5E454C]">
                Stichting EERDER streeft ernaar om ontvangen donaties zo direct mogelijk ten goede te
                laten komen aan wetenschappelijk onderzoek naar eerdere ontdekking van
                eierstokkanker en noodzakelijke bewustwording.
              </p>
              <dl className="divide-y divide-[#5B0117]/10 border-t border-[#5B0117]/10 text-sm">
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#5E454C]">Doelbesteding</dt>
                  <dd className="font-medium text-[#3E0110] text-right">Onderzoek &amp; voorlichting</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#5E454C]">ANBI-status</dt>
                  <dd className="font-mono-tabular text-xs text-[#3E0110] text-right">
                    {SITE_META.rsinPlaceholder}
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#5E454C]">Jaarcijfers</dt>
                  <dd className="text-xs text-[#3E0110] text-right">
                    Worden openbaar gepubliceerd onder Over ons
                  </dd>
                </div>
              </dl>
            </div>

            <div className="rounded-2xl border border-[#5B0117]/12 bg-[#F5EEF0] p-7 space-y-3">
              <h3 className="font-serif-display text-xl font-medium text-[#3E0110]">
                Liever als bedrijf bijdragen?
              </h3>
              <p className="text-sm leading-relaxed text-[#5E454C]">
                We werken momenteel aan actiemogelijkheden voor bedrijven en teams. Heb je nu al een
                idee voor een samenwerking of sponsoractie?
              </p>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5B0117] hover:text-[#8E1432]"
              >
                <span>Deel je idee via Contact</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
