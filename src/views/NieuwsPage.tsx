import { navigate } from '../lib/navigate';
import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import {
  NEWS_CATEGORIES,
  type NewsCategory,
  type NewsItem,
  type PageRoute,
} from '../data/eerderData';
import {
  NewsArticleCard,
  NewsletterSignup,
  ShareBar,
} from '../components/ReusableCards';

interface NieuwsPageProps {
  items: NewsItem[];
  /** Als dit is ingevuld, toont de pagina dit ene bericht. */
  article?: NewsItem;
  onNavigate?: (page: PageRoute) => void;
}

export const NieuwsPage: React.FC<NieuwsPageProps> = ({ items, article, onNavigate = navigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<NewsCategory>('Alle');
  const [activeArticle] = useState<NewsItem | null>(article ?? null);

  const filteredItems =
    selectedCategory === 'Alle'
      ? items
      : items.filter((item) => item.category === selectedCategory);

  return (
    <div className="bg-[#FAF8F7]">
      <section className="bg-[#F5EEF0] border-b border-[#5B0117]/10 py-14 sm:py-20">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-8">
          <p className="text-sm font-semibold text-[#8E1432] mb-3">Nieuws &amp; updates</p>
          <h1 className="font-serif-display text-4xl sm:text-5xl font-medium tracking-tight text-[#3E0110] max-w-3xl text-balance leading-[1.08]">
            Blijf op de hoogte van iedere stap vooruit.
          </h1>
          <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#4A2A33]">
            Berichten over Stichting EERDER, nieuwe acties, onderzoeksontwikkelingen,
            samenwerkingen, fondsenwerving en verhalen van betrokkenen.
          </p>

          {!activeArticle && (
            <div
              role="group"
              aria-label="Filter nieuwsberichten op categorie"
              className="mt-8 flex flex-wrap gap-2"
            >
              {NEWS_CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors min-h-[40px] whitespace-nowrap ${
                      active
                        ? 'bg-[#5B0117] text-[#FAF8F7]'
                        : 'bg-white text-[#4A2A33] border border-[#5B0117]/15 hover:bg-[#ECE0E3]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-8">
          {activeArticle ? (
            <article className="mx-auto max-w-3xl rounded-2xl border border-[#5B0117]/12 bg-white p-8 sm:p-10">
              <button
                type="button"
                onClick={() => {
                  window.location.href = '/nieuws/';
                }}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#5B0117] hover:text-[#8E1432] mb-6"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Terug naar alle updates</span>
              </button>
              <div className="mb-3 flex flex-wrap items-center gap-2 text-xs font-medium text-[#5E454C]">
                <span className="text-[#8E1432]">{activeArticle.category}</span>
                <span aria-hidden="true">·</span>
                <span>{activeArticle.dateLabel}</span>
              </div>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-medium text-[#3E0110] mb-6">
                {activeArticle.title}
              </h2>
              <div
                className="space-y-4 text-base sm:text-lg leading-relaxed text-[#4A2A33] [&_a]:underline [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_h2]:font-serif-display [&_h2]:text-2xl [&_h3]:font-semibold"
                dangerouslySetInnerHTML={{ __html: activeArticle.bodyHtml }}
              />
              <div className="mt-8 pt-6 border-t border-[#5B0117]/10">
                <p className="text-xs font-medium text-[#5E454C] mb-3">Deel dit bericht</p>
                <ShareBar title={activeArticle.title} description={activeArticle.excerpt} />
              </div>
            </article>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map((item) => (
                <NewsArticleCard
                  key={item.id}
                  item={item}
                  onReadMore={(selected) => {
                    window.location.href = `/nieuws/${selected.id}/`;
                  }}
                />
              ))}
            </div>
          )}

          {/* Nieuwsbriefblok met expliciete toestemming */}
          <div className="mt-16 rounded-2xl border border-[#5B0117]/12 bg-[#F5EEF0] p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold text-[#8E1432] mb-2">Nieuwsbrief</p>
              <h2 className="font-serif-display text-2xl sm:text-3xl font-medium text-[#3E0110] mb-3">
                Ontvang updates van Stichting EERDER
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#5E454C]">
                Wij sturen alleen berichten wanneer er echt iets te delen valt over onderzoek,
                nieuwe acties of resultaten. Inschrijven gebeurt altijd met expliciete toestemming.
              </p>
            </div>
            <div className="lg:col-span-6">
              <NewsletterSignup onOpenPrivacy={onNavigate} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
