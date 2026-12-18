import { FaChevronDown } from 'react-icons/fa';
import type { FaqItem } from '@/i18n/faq';

type Props = {
  id?: string;
  badge: string;
  headline: string;
  subline?: string;
  items: FaqItem[];
};

/**
 * Visible FAQ section. Uses native <details>/<summary>, so every answer is in the server-rendered
 * HTML and readable by crawlers and AI assistants without JavaScript.
 */
export default function Faq({ id = 'faq', badge, headline, subline, items }: Props) {
  return (
    <section id={id} className="py-16 lg:py-28 bg-midnight relative overflow-hidden" aria-labelledby={`${id}-heading`}>
      <div className="absolute top-0 left-0 w-64 sm:w-96 h-64 sm:h-96 bg-silver/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-10 lg:mb-14">
          <div className="inline-block px-5 py-2 glass-card mb-5">
            <span className="text-silver text-xs sm:text-sm font-medium tracking-widest uppercase">{badge}</span>
          </div>
          <h2
            id={`${id}-heading`}
            className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-gradient mb-4 leading-tight"
          >
            {headline}
          </h2>
          {subline && <p className="text-silver/70 text-sm sm:text-base lg:text-lg leading-relaxed">{subline}</p>}
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {items.map((item) => (
            <details key={item.q} className="glass-card group">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none p-5 sm:p-6 [&::-webkit-details-marker]:hidden">
                <h3 className="text-silver font-display font-semibold text-base sm:text-lg">{item.q}</h3>
                <FaChevronDown
                  className="text-platinum flex-shrink-0 transition-transform duration-300 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="px-5 sm:px-6 pb-5 sm:pb-6 -mt-1 text-silver/75 text-sm sm:text-base leading-relaxed">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
