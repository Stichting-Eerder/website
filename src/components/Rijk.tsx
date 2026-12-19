import React from 'react';

/**
 * Toont een tekst uit src/content. Woorden tussen **twee sterretjes** worden vet.
 * De tekst wordt nooit als HTML gelezen.
 */
export const Rijk: React.FC<{ tekst: string }> = ({ tekst }) => (
  <>
    {tekst.split(/\*\*(.+?)\*\*/g).map((deel, i) => (i % 2 === 1 ? <strong key={i} className="text-[#3E0110]">{deel}</strong> : deel))}
  </>
);
