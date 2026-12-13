import { verstuurFormulier } from '../lib/formulier';
import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Copy,
  ImageIcon,
  Mail,
  Share2,
} from 'lucide-react';
import {
  type ActionCampaign,
  type FaqItem,
  type NewsItem,
  type PageRoute,
  type ResearchProjectSlot,
  SITE_META,
  type TeamMemberSlot,
} from '../data/eerderData';

/* === Resilient Image Container === */
interface ResilientImageProps {
  src: string;
  alt: string;
  aspectClass?: string;
  fallbackLabel?: string;
  className?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  aspectClass = 'aspect-[4/3]',
  fallbackLabel,
  className = '',
}) => {
  const [errored, setErrored] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-[#EAE0E3] to-[#EFE7E8] border border-[#5B0117]/10 ${aspectClass} ${className}`}
    >
      {!errored && (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setErrored(true)}
          className="h-full w-full object-cover block"
        />
      )}
      {errored && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-6 text-center text-[#5E454C]">
          <ImageIcon className="h-7 w-7 opacity-50" />
          <span className="text-sm font-medium">{fallbackLabel || alt}</span>
        </div>
      )}
    </div>
  );
};

/* === Reusable Action Campaign Card === */
interface ActionCampaignCardProps {
  campaign: ActionCampaign;
  onSelect: (campaignId: ActionCampaign['id']) => void;
}

export const ActionCampaignCard: React.FC<ActionCampaignCardProps> = ({ campaign, onSelect }) => {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-[#5B0117]/12 bg-white transition-transform hover:-translate-y-0.5">
      <ResilientImage
        src={campaign.image}
        alt={campaign.imageAlt}
        aspectClass="aspect-[16/10]"
        className="rounded-none border-x-0 border-t-0"
      />
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-2 flex items-center gap-2 text-xs font-medium text-[#5E454C]">
          <span className="font-mono-tabular text-[#5B0117]">Actie {campaign.letter}</span>
          <span aria-hidden="true">·</span>
          <span>{campaign.statusLabel}</span>
        </div>
        <h3 className="font-serif-display text-2xl font-medium text-[#3E0110] mb-2.5">
          {campaign.title}
        </h3>
        <p className="text-[15px] leading-relaxed text-[#5E454C] mb-6">{campaign.summary}</p>
        <div className="mt-auto">
          <button
            type="button"
            onClick={() => onSelect(campaign.id)}
            className="inline-flex w-full items-center justify-between gap-2 rounded-xl border border-[#5B0117]/20 bg-[#F5EEF0] px-4 py-3 text-sm font-semibold text-[#3E0110] transition-colors hover:bg-[#5B0117] hover:text-[#FAF8F7] min-h-[44px]"
          >
            <span className="truncate">{campaign.ctaLabel}</span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </button>
        </div>
      </div>
    </article>
  );
};

/* === Reusable Research Project Card === */
interface ResearchProjectCardProps {
  project: ResearchProjectSlot;
}

export const ResearchProjectCard: React.FC<ResearchProjectCardProps> = ({ project }) => {
  const statusText =
    project.status === 'in-voorbereiding'
      ? 'Onderzoeksproject in voorbereiding'
      : project.status === 'actief'
        ? 'Lopend onderzoek'
        : 'Afgerond onderzoek';

  return (
    <article className="rounded-2xl border border-[#5B0117]/12 bg-white p-6 sm:p-8">
      <div className="mb-3 flex flex-wrap items-center gap-2 text-xs font-medium text-[#8E1432]">
        <span>{statusText}</span>
        <span aria-hidden="true">·</span>
        <span className="text-[#5E454C]">Transparant projectoverzicht</span>
      </div>
      <h3 className="font-serif-display text-2xl font-medium text-[#3E0110] mb-4">
        {project.name}
      </h3>
      <dl className="divide-y divide-[#5B0117]/10 border-t border-b border-[#5B0117]/10 text-sm">
        <div className="grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-2 py-3.5">
          <dt className="text-[#5E454C] font-medium">Onderzoekers &amp; instelling</dt>
          <dd className="text-[#3E0110]">{project.researchersAndInstitution}</dd>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-2 py-3.5">
          <dt className="text-[#5E454C] font-medium">Doel van het onderzoek</dt>
          <dd className="text-[#3E0110] leading-relaxed">{project.goal}</dd>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-2 py-3.5">
          <dt className="text-[#5E454C] font-medium">Benodigd bedrag</dt>
          <dd className="font-mono-tabular text-[#3E0110]">{project.requiredAmount}</dd>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-2 py-3.5">
          <dt className="text-[#5E454C] font-medium">Toegezegde financiering</dt>
          <dd className="font-mono-tabular text-[#3E0110]">{project.committedFunding}</dd>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-2 py-3.5">
          <dt className="text-[#5E454C] font-medium">Voortgang en resultaten</dt>
          <dd className="text-[#3E0110] leading-relaxed">{project.progressAndResults}</dd>
        </div>
      </dl>
    </article>
  );
};

/* === Reusable Team Member Card === */
interface TeamMemberCardProps {
  member: TeamMemberSlot;
}

export const TeamMemberCard: React.FC<TeamMemberCardProps> = ({ member }) => {
  return (
    <article className="flex flex-col justify-between rounded-2xl border border-[#5B0117]/12 bg-white p-7 sm:p-8">
      <div>
        <div className="mb-4 h-px w-10 bg-[#8E1432]" aria-hidden="true" />
        <p className="text-xs font-semibold uppercase tracking-wider text-[#8E1432] mb-2">
          {member.role}
        </p>
        <h3 className="font-serif-display text-2xl sm:text-[1.7rem] font-medium text-[#3E0110] leading-snug">
          {member.name}
        </h3>
      </div>
      {member.bio && (
        <p className="text-sm leading-relaxed text-[#5E454C] mt-4">{member.bio}</p>
      )}
    </article>
  );
};

/* === Reusable News Article Card === */
interface NewsArticleCardProps {
  item: NewsItem;
  onReadMore: (item: NewsItem) => void;
}

export const NewsArticleCard: React.FC<NewsArticleCardProps> = ({ item, onReadMore }) => {
  return (
    <article className="flex flex-col rounded-2xl border border-[#5B0117]/12 bg-white p-6">
      <div className="mb-3 flex flex-wrap items-center gap-2 text-xs font-medium text-[#5E454C]">
        <span className="text-[#8E1432]">{item.category}</span>
        <span aria-hidden="true">·</span>
        <span>{item.dateLabel}</span>
      </div>
      <h3 className="font-serif-display text-xl font-medium text-[#3E0110] mb-3 leading-snug">
        {item.title}
      </h3>
      <p className="text-sm leading-relaxed text-[#5E454C] mb-5">{item.excerpt}</p>
      <button
        type="button"
        onClick={() => onReadMore(item)}
        className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-[#5B0117] hover:text-[#8E1432] self-start py-1"
      >
        <span>Lees bericht</span>
        <ArrowRight className="h-4 w-4" />
      </button>
    </article>
  );
};

/* === Honest Action & Donation Tracker === */
interface ActionDonationTrackerProps {
  onDonateClick: () => void;
}

export const ActionDonationTracker: React.FC<ActionDonationTrackerProps> = ({ onDonateClick }) => {
  return (
    <div className="rounded-2xl border border-[#5B0117]/12 bg-white p-6 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#5B0117]/10 pb-6">
        <div>
          <p className="text-xs font-medium text-[#8E1432] mb-1">
            Actie- en donatieteller · Transparante stand
          </p>
          <h3 className="font-serif-display text-2xl sm:text-3xl font-medium text-[#3E0110]">
            Live voortgang zodra betaalintegratie actief is
          </h3>
        </div>
        <button
          type="button"
          onClick={onDonateClick}
          className="rounded-full bg-[#5B0117] px-5 py-2.5 text-sm font-semibold text-[#FAF8F7] hover:bg-[#730621] transition-colors min-h-[42px] whitespace-nowrap"
        >
          Draag bij aan EERDER
        </button>
      </div>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="rounded-xl bg-[#F5EEF0] p-5 border border-[#5B0117]/10">
          <p className="text-xs font-medium text-[#5E454C] mb-1">Ingezameld bedrag</p>
          <p className="font-mono-tabular text-3xl font-medium text-[#3E0110]">€ 0</p>
          <p className="mt-2 text-xs text-[#5E454C]">
            Gekoppeld zodra iDEAL / betaalprovider actief is (geen fictieve bedragen).
          </p>
        </div>
        <div className="rounded-xl bg-[#F5EEF0] p-5 border border-[#5B0117]/10">
          <p className="text-xs font-medium text-[#5E454C] mb-1">Geregistreerde acties</p>
          <p className="font-mono-tabular text-3xl font-medium text-[#3E0110]">0</p>
          <p className="mt-2 text-xs text-[#5E454C]">
            Actiemogelijkheden zijn momenteel in ontwikkeling. Eigen ideeën zijn welkom via Contact.
          </p>
        </div>
        <div className="rounded-xl bg-[#F5EEF0] p-5 border border-[#5B0117]/10">
          <p className="text-xs font-medium text-[#5E454C] mb-1">Onderzoeksdoel</p>
          <p className="font-mono-tabular text-lg font-medium text-[#3E0110]">[Wordt vastgesteld]</p>
          <p className="mt-2 text-xs text-[#5E454C]">
            Onderzoeksprojecten zijn in voorbereiding en worden hier direct gekoppeld.
          </p>
        </div>
      </div>
    </div>
  );
};

/* === Reusable FAQ Accordion === */
interface FaqAccordionProps {
  items: FaqItem[];
}

export const FaqAccordion: React.FC<FaqAccordionProps> = ({ items }) => {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="divide-y divide-[#5B0117]/12 border-t border-b border-[#5B0117]/12">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 py-5 text-left min-h-[56px] group"
            >
              <span className="text-base sm:text-lg font-medium text-[#3E0110] group-hover:text-[#8E1432] transition-colors">
                {item.question}
              </span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-[#5E454C] transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div className="pb-5 pr-8 text-[15px] leading-relaxed text-[#5E454C]">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

/* === Social Share Bar === */
interface ShareBarProps {
  title?: string;
  description?: string;
}

export const ShareBar: React.FC<ShareBarProps> = ({
  title = 'Stichting EERDER — Sommige dingen wil je EERDER weten',
  description = 'Steun wetenschappelijk onderzoek naar eerdere ontdekking van eierstokkanker.',
}) => {
  const [copied, setCopied] = useState(false);

  const shareUrl = typeof window !== 'undefined' ? window.location.href : 'https://stichtingeerder.nl';
  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedText = encodeURIComponent(`${title} — ${description}`);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title, text: description, url: shareUrl });
      } catch {
        // User cancelled share sheet
      }
    } else {
      handleCopy();
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <button
        type="button"
        onClick={handleNativeShare}
        className="inline-flex items-center gap-2 rounded-lg border border-[#5B0117]/15 bg-white px-3.5 py-2 text-xs font-semibold text-[#3E0110] hover:bg-[#F5EEF0] min-h-[40px]"
      >
        <Share2 className="h-3.5 w-3.5" />
        <span>Deel pagina</span>
      </button>
      <a
        href={`https://wa.me/?text=${encodedText}%20${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center rounded-lg border border-[#5B0117]/15 bg-white px-3.5 py-2 text-xs font-medium text-[#3E0110] hover:bg-[#F5EEF0] min-h-[40px]"
      >
        WhatsApp
      </a>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center rounded-lg border border-[#5B0117]/15 bg-white px-3.5 py-2 text-xs font-medium text-[#3E0110] hover:bg-[#F5EEF0] min-h-[40px]"
      >
        LinkedIn
      </a>
      <a
        href={`mailto:?subject=${encodeURIComponent(title)}&body=${encodedText}%0A%0A${encodedUrl}`}
        className="inline-flex items-center gap-1.5 rounded-lg border border-[#5B0117]/15 bg-white px-3.5 py-2 text-xs font-medium text-[#3E0110] hover:bg-[#F5EEF0] min-h-[40px]"
      >
        <Mail className="h-3.5 w-3.5" />
        <span>E-mail</span>
      </a>
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-1.5 rounded-lg border border-[#5B0117]/15 bg-white px-3.5 py-2 text-xs font-medium text-[#3E0110] hover:bg-[#F5EEF0] min-h-[40px]"
      >
        {copied ? <Check className="h-3.5 w-3.5 text-[#8E1432]" /> : <Copy className="h-3.5 w-3.5" />}
        <span>{copied ? 'Link gekopieerd' : 'Kopieer link'}</span>
      </button>
    </div>
  );
};

/* === Newsletter Signup with Explicit Consent === */
interface NewsletterSignupProps {
  compact?: boolean;
  onOpenPrivacy?: (page: PageRoute) => void;
}

export const NewsletterSignup: React.FC<NewsletterSignupProps> = ({
  compact = false,
  onOpenPrivacy,
}) => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [botField, setBotField] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Vul een geldig e-mailadres in.');
      return;
    }
    if (!consent) {
      setError('Geef expliciet toestemming om berichten van Stichting EERDER te mogen ontvangen.');
      return;
    }
    setError('');
    const ok = await verstuurFormulier('nieuwsbrief', {
      naam: name,
      email,
      toestemming: 'ja',
      'bot-field': botField,
    });
    if (ok) {
      setSubmitted(true);
    } else {
      setError('Het aanmelden is niet gelukt. Probeer het later opnieuw.');
    }
  };

  if (submitted) {
    return (
      <div className="rounded-xl border border-[#8E1432]/30 bg-[#F5E9EC] p-5 text-sm text-[#3E0110]">
        <p className="font-semibold mb-1">Aanmelding ontvangen</p>
        <p className="text-[#4A2A33] leading-relaxed">
          Bedankt{name ? `, ${name}` : ''}. We hebben uw aanmelding voor de nieuwsbrief ({email})
          ontvangen. {SITE_META.foundationName} stuurt alleen berichten als er echt iets te delen valt.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setEmail('');
            setName('');
            setConsent(false);
          }}
          className="mt-3 text-xs font-semibold underline underline-offset-4 text-[#5B0117]"
        >
          Nog een adres invoeren
        </button>
      </div>
    );
  }

  return (
    <form
      name="nieuwsbrief"
      method="POST"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={handleSubmit}
      noValidate
      className="space-y-3"
    >
      <input type="hidden" name="form-name" value="nieuwsbrief" />
      <p hidden>
        <label>
          Niet invullen:{' '}
          <input name="bot-field" value={botField} onChange={(e) => setBotField(e.target.value)} />
        </label>
      </p>
      {!compact && (
        <div>
          <label htmlFor="nl-name" className="block text-xs font-medium text-[#5E454C] mb-1">
            Naam (optioneel)
          </label>
          <input
            id="nl-name"
            name="naam"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Voornaam of organisatie"
            className="w-full rounded-xl border border-[#5B0117]/20 bg-white px-3.5 py-2.5 text-sm text-[#3E0110] min-h-[44px]"
          />
        </div>
      )}
      <div>
        <label htmlFor={compact ? 'nl-email-footer' : 'nl-email'} className="sr-only">
          E-mailadres voor nieuwsbrief
        </label>
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            id={compact ? 'nl-email-footer' : 'nl-email'}
            name="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Uw e-mailadres"
            className="flex-1 rounded-xl border border-[#5B0117]/20 bg-white px-3.5 py-2.5 text-sm text-[#3E0110] min-h-[44px]"
            required
          />
          <button
            type="submit"
            className="rounded-xl bg-[#8E1432] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#730621] transition-colors min-h-[44px] whitespace-nowrap"
          >
            Inschrijven
          </button>
        </div>
      </div>

      <label className="flex items-start gap-2.5 text-xs leading-relaxed cursor-pointer">
        <input
          type="checkbox"
          name="toestemming"
          value="ja"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-[#5B0117]/30 accent-[#8E1432]"
        />
        <span className={compact ? 'text-[#F2DEE2]' : 'text-[#5E454C]'}>
          Ja, ik geef expliciet toestemming om nieuwsbrieven en updates over acties en onderzoek van
          Stichting EERDER te ontvangen.{' '}
          {onOpenPrivacy && (
            <button
              type="button"
              onClick={() => onOpenPrivacy('privacy')}
              className="underline underline-offset-2 font-medium"
            >
              Privacyverklaring
            </button>
          )}
        </span>
      </label>

      {error && (
        <p role="alert" className="text-xs font-medium text-red-700 bg-red-50 rounded-lg px-3 py-2 border border-red-200">
          {error}
        </p>
      )}
    </form>
  );
};
