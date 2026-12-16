import { TRUST_CARDS } from '../data/clinicData'
import { TrustIcon } from './Icons'

export function TrustStrip() {
  return (
    <section className="trust-strip" aria-label="Practice highlights">
      <div className="wrap trust-grid">
        {TRUST_CARDS.map((card) => (
          <article key={card.id} className={`trust-card ${card.variantClass}`}>
            <span className="trust-icon" aria-hidden="true">
              <TrustIcon variant={card.icon} />
            </span>
            <strong className="trust-number">{card.metric}</strong>
            {card.starsLabel ? (
              <>
                <span className="trust-stars" aria-label={card.starsLabel}>
                  ★★★★★
                </span>
                <span className="trust-rating-line">{card.ratingLine}</span>
              </>
            ) : (
              <>
                <span className="trust-line">{card.line}</span>
                <span className="trust-line trust-subline">
                  {card.subline}
                </span>
              </>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}
