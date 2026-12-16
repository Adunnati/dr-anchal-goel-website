import whatsappIcon from '../assets/images/whatsapp-icon.png'
import { WHATSAPP_APPOINTMENT_URL } from '../data/clinicData'

interface MobileStickyCtaProps {
  isVisible: boolean
}

export function MobileStickyCta({ isVisible }: MobileStickyCtaProps) {
  return (
    <div
      className={`mobile-cta${isVisible ? ' is-visible' : ''}`}
      aria-label="Quick appointment actions"
    >
      <a className="btn mobile-book" href="#appointment">
        Book Appointment
      </a>
      <a
        className="btn mobile-whatsapp"
        href={WHATSAPP_APPOINTMENT_URL}
        target="_blank"
        rel="noopener noreferrer"
      >
        <img src={whatsappIcon} alt="" aria-hidden="true" /> WhatsApp
      </a>
    </div>
  )
}
