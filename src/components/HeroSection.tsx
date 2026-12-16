import type { RefObject } from 'react'
import heroImage from '../assets/images/dr-anchal-goel-hero-crop.jpg'
import whatsappIcon from '../assets/images/whatsapp-icon.png'
import { CLINIC_INFO, WHATSAPP_APPOINTMENT_URL } from '../data/clinicData'
import { CalendarCheckIcon, HeartPulseIcon } from './Icons'

interface HeroSectionProps {
  ctaRowRef: RefObject<HTMLDivElement | null>
}

export function HeroSection({ ctaRowRef }: HeroSectionProps) {
  return (
    <section id="hero" className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <div className="hero-kicker">
            Women&apos;s Health · Pregnancy · Motherhood
          </div>
          <h1>
            <span className="heading-lavender">
              Women&apos;s Health &amp; Motherhood,
            </span>
            <span className="heading-rose">All Under One Roof.</span>
          </h1>
          <p>
            Thoughtful care through pregnancy, motherhood and every stage of
            your reproductive health. Feel heard, informed and supported at
            every step.
          </p>

          <div ref={ctaRowRef} className="actions hero-cta-actions">
            <a className="btn hero-book-btn" href="#appointment">
              <CalendarCheckIcon /> Book an Appointment
            </a>
            <a
              className="btn btn-whatsapp hero-whatsapp-btn"
              href={WHATSAPP_APPOINTMENT_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                className="whatsapp-cta-icon"
                src={whatsappIcon}
                alt=""
                aria-hidden="true"
              />{' '}
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-photo">
            <img
              src={heroImage}
              alt={CLINIC_INFO.doctorName}
              loading="eager"
              fetchPriority="high"
            />
          </div>
          <div className="hero-note">
            <span className="hero-note-mark" aria-hidden="true">
              <HeartPulseIcon />
            </span>
            <span className="hero-note-copy">
              <strong>{CLINIC_INFO.doctorName}</strong>
              <small>{CLINIC_INFO.credentialsShort}</small>
              <small>{CLINIC_INFO.specialty}</small>
            </span>
          </div>
          <div className="hero-orbit hero-orbit-one" />
          <div className="hero-orbit hero-orbit-two" />
        </div>
      </div>
    </section>
  )
}
