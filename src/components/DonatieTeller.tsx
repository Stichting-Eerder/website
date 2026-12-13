import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';

export interface DonatieTellerProps {
  totalAmount: number;
  activeParticipants: number;
  targetAmount?: number | null;
  isLiveConnected?: boolean;
  lastUpdatedLabel?: string;
  onDonateClick: () => void;
  onActionClick?: () => void;
}

const formatEuro = (value: number) =>
  new Intl.NumberFormat('nl-NL', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(Math.round(value));

const formatCount = (value: number) =>
  new Intl.NumberFormat('nl-NL', {
    maximumFractionDigits: 0,
  }).format(Math.round(value));

export const DonatieTeller: React.FC<DonatieTellerProps> = ({
  totalAmount,
  activeParticipants,
  targetAmount = null,
  isLiveConnected = false,
  lastUpdatedLabel,
  onDonateClick,
  onActionClick,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prevValuesRef = useRef({ amount: 0, participants: 0 });
  const [hasEntered, setHasEntered] = useState(false);
  const [displayedAmount, setDisplayedAmount] = useState(0);
  const [displayedParticipants, setDisplayedParticipants] = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !('IntersectionObserver' in window)) {
      setHasEntered(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasEntered) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const startAmount = prevValuesRef.current.amount;
    const startParticipants = prevValuesRef.current.participants;

    if (
      prefersReduced ||
      (startAmount === totalAmount && startParticipants === activeParticipants)
    ) {
      setDisplayedAmount(totalAmount);
      setDisplayedParticipants(activeParticipants);
      prevValuesRef.current = { amount: totalAmount, participants: activeParticipants };
      return;
    }

    const duration = 720;
    let startTime = 0;
    let rafId = 0;

    const tick = (now: number) => {
      if (!startTime) startTime = now;
      const elapsed = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - elapsed, 3);

      const nextAmount = startAmount + (totalAmount - startAmount) * eased;
      const nextParticipants =
        startParticipants + (activeParticipants - startParticipants) * eased;

      setDisplayedAmount(nextAmount);
      setDisplayedParticipants(nextParticipants);

      if (elapsed < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        prevValuesRef.current = { amount: totalAmount, participants: activeParticipants };
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [hasEntered, totalAmount, activeParticipants]);

  const progressPct =
    targetAmount && targetAmount > 0
      ? Math.min(100, Math.round((totalAmount / targetAmount) * 100))
      : null;

  return (
    <section
      ref={containerRef}
      aria-label="Donatieteller Stichting EERDER"
      className="rounded-2xl border border-[#5B0117]/12 bg-white p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#5B0117]/10 pb-6">
        <div className="max-w-xl">
          <p className="text-xs font-semibold text-[#8E1432] mb-1.5">
            Actie- en donatieteller ·{' '}
            {isLiveConnected ? 'Actuele stand' : 'Klaar voor live koppeling'}
          </p>
          <h3 className="font-serif-display text-2xl sm:text-3xl font-medium text-[#3E0110]">
            Samen bouwen aan middelen voor vroegdetectie
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {onActionClick && (
            <button
              type="button"
              onClick={onActionClick}
              className="rounded-full border border-[#5B0117]/20 bg-[#F5EEF0] px-4 py-2.5 text-sm font-semibold text-[#3E0110] hover:bg-[#ECE0E3] transition-colors min-h-[44px] whitespace-nowrap"
            >
              Start of bekijk acties
            </button>
          )}
          <button
            type="button"
            onClick={onDonateClick}
            className="inline-flex items-center gap-2 rounded-full bg-[#5B0117] px-5 py-2.5 text-sm font-semibold text-[#FAF8F7] hover:bg-[#730621] transition-colors min-h-[44px] whitespace-nowrap"
          >
            <span>Doneer nu</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
        {/* Totaalbedrag opgehaalde donaties */}
        <div className="rounded-xl border border-[#5B0117]/10 bg-[#F5EEF0] p-6 flex flex-col justify-between">
          <div className="mb-3">
            <span className="text-sm font-medium text-[#5E454C]">
              Totaal opgehaalde donaties
            </span>
          </div>
          <p
            aria-live="polite"
            className="font-mono-tabular tabular-nums text-4xl sm:text-5xl font-medium tracking-tight text-[#3E0110]"
          >
            {formatEuro(displayedAmount)}
          </p>
          <p className="mt-3 text-xs leading-relaxed text-[#5E454C]">
            {isLiveConnected
              ? lastUpdatedLabel || 'Rechtstreeks bijgewerkt vanuit ontvangen bijdragen.'
              : 'Live totaal zodra de betaalintegratie gekoppeld is (geen fictieve bedragen).'}
          </p>
        </div>

        {/* Aantal actieve deelnemers */}
        <div className="rounded-xl border border-[#5B0117]/10 bg-[#F5EEF0] p-6 flex flex-col justify-between">
          <div className="mb-3">
            <span className="text-sm font-medium text-[#5E454C]">
              Actieve deelnemers &amp; actievoerders
            </span>
          </div>
          <p
            aria-live="polite"
            className="font-mono-tabular tabular-nums text-4xl sm:text-5xl font-medium tracking-tight text-[#3E0110]"
          >
            {formatCount(displayedParticipants)}
          </p>
          <p className="mt-3 text-xs leading-relaxed text-[#5E454C]">
            {isLiveConnected
              ? 'Personen, teams en bedrijven die momenteel in actie zijn voor Stichting EERDER.'
              : 'Aantal deelnemende actievoerders en bedrijven zodra campagnes van start gaan.'}
          </p>
        </div>
      </div>

      {/* Optionele voortgangsbalk richting streefbedrag */}
      <div className="mt-5 rounded-xl border border-[#5B0117]/10 bg-[#FAF8F7] p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm mb-2">
          <span className="font-medium text-[#4A2A33]">
            {targetAmount && targetAmount > 0
              ? `Voortgang richting onderzoeksdoel (${formatEuro(targetAmount)})`
              : 'Onderzoeksdoel: wordt gekoppeld zodra eerste onderzoeksproject is geselecteerd'}
          </span>
          <span className="font-mono-tabular tabular-nums font-semibold text-[#3E0110]">
            {progressPct !== null ? `${progressPct}%` : 'In voorbereiding'}
          </span>
        </div>
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#ECE0E3]">
          <div
            className="h-full rounded-full bg-[#8E1432] transition-[width] duration-500"
            style={{ width: `${progressPct ?? 0}%` }}
          />
        </div>
      </div>
    </section>
  );
};
