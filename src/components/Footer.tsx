import whatsappIcon from '../assets/images/whatsapp-icon.png'
import {
  CLINIC_INFO,
  INSTAGRAM_URL,
  NAV_LINKS,
  WHATSAPP_BASE_URL,
} from '../data/clinicData'
import {
  FacebookIcon,
  FooterBrandHeartIcon,
  InstagramIcon,
  LinkedInIcon,
  LocationPinIcon,
  SimpleCalendarIcon,
  YouTubeIcon,
} from './Icons'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {

  return (
    <footer id="footer" className="site-footer">
      <div className="wrap footer-main">
        <div className="footer-brand">
          <div className="footer-brand-mark" aria-hidden="true">
            <FooterBrandHeartIcon />
          </div>
          <div>
            <h3>{CLINIC_INFO.doctorName}</h3>
            <p className="footer-role">{CLINIC_INFO.specialty}</p>
          </div>
          <p className="footer-description">
            Compassionate, thoughtful care for women through pregnancy,
            motherhood and every stage of life.
          </p>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>

        <div className="footer-opd">
          <h4>OPD Details</h4>
          <div className="footer-info-row">
            <span className="footer-info-icon" aria-hidden="true">
              <SimpleCalendarIcon />
            </span>
            <p>
              <strong>{CLINIC_INFO.opdDays}</strong>
              <span>{CLINIC_INFO.opdHours}</span>
            </p>
          </div>
          <div className="footer-info-row">
            <span className="footer-info-icon" aria-hidden="true">
              <LocationPinIcon />
            </span>
            <p>
              <strong>{CLINIC_INFO.hospitalShort}</strong>
              <span>{CLINIC_INFO.location}</span>
            </p>
          </div>
        </div>

        <div className="footer-connect">
          <h4>Connect</h4>
          <a
            className="footer-whatsapp"
            href={WHATSAPP_BASE_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={whatsappIcon} alt="" aria-hidden="true" /> Chat on
            WhatsApp
          </a>
          <div className="footer-social-icons" aria-label="Social media">
            <a
              className="footer-social-icon"
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <InstagramIcon />
            </a>
            <span
              className="footer-social-icon"
              role="img"
              aria-label="Facebook"
            >
              <FacebookIcon />
            </span>
            <span
              className="footer-social-icon"
              role="img"
              aria-label="LinkedIn"
            >
              <LinkedInIcon />
            </span>
            <span
              className="footer-social-icon"
              role="img"
              aria-label="YouTube"
            >
              <YouTubeIcon />
            </span>
          </div>
        </div>
      </div>

      <div className="wrap footer-bottom">
        <span>
          © <span id="year">{CURRENT_YEAR}</span> {CLINIC_INFO.doctorName}. All
          rights reserved.
        </span>
        <span className="footer-disclaimer">
          This website provides general information and is not a substitute for
          medical advice.
        </span>
      </div>
    </footer>
  )
}
