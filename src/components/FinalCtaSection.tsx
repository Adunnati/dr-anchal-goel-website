import { CalendarCheckIcon } from './Icons'

export function FinalCtaSection() {
  return (
    <div className="final-cta">
      <h2>Your health deserves thoughtful care.</h2>
      <p>Request an appointment with Dr. Anchal Goel in Mathura.</p>
      <div className="hero-cta-actions footer-final-actions">
        <a className="btn hero-book-btn" href="#appointment">
          <span className="footer-appointment-cta-content">
            <CalendarCheckIcon />
            <span>Book an Appointment</span>
          </span>
        </a>
      </div>
    </div>
  )
}
