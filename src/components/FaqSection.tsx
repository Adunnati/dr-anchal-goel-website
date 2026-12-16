import { useState } from 'react'
import { FAQ_ITEMS } from '../data/clinicData'
import { FaqChatArt, FaqItemIcon } from './Icons'

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="faq" className="faq-section">
      <div className="wrap faq-layout">
        <div className="faq-intro">
          <div className="eyebrow">Helpful Information</div>
          <h2>Frequently Asked Questions</h2>
          <div className="faq-accent" aria-hidden="true" />
          <p>
            Quick answers to help you plan your consultation with Dr. Anchal
            Goel.
          </p>
          <div className="faq-illustration" aria-hidden="true">
            <div className="faq-illustration-halo" />
            <span className="faq-leaf">✧</span>
            <FaqChatArt />
          </div>
        </div>

        <div className="faq-list" aria-label="Frequently asked questions">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index
            return (
              <details key={item.id} className="faq-item" open={isOpen}>
                <summary
                  onClick={(event) => {
                    event.preventDefault()
                    setOpenIndex((prev) => (prev === index ? null : index))
                  }}
                >
                  <span className="faq-icon" aria-hidden="true">
                    <FaqItemIcon variant={item.icon} />
                  </span>
                  <span className="faq-question">{item.question}</span>
                  <span className="faq-toggle" aria-hidden="true" />
                </summary>
                <div className="faq-answer">
                  <p>{item.answer}</p>
                </div>
              </details>
            )
          })}
        </div>
      </div>
    </section>
  )
}
