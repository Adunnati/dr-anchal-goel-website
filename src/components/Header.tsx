import { useCallback, useEffect, useRef, useState } from 'react'
import { CLINIC_INFO, NAV_LINKS } from '../data/clinicData'
import {
  CalendarCheckIcon,
  DrawerHospitalIcon,
  HeartPulseIcon,
  SimpleCalendarIcon,
} from './Icons'

function BrandLogo({ onClick }: { onClick?: () => void }) {
  return (
    <a
      className="brand header-brand"
      href="#hero"
      aria-label="Dr. Anchal Goel - Home"
      onClick={onClick}
    >
      <span className="brand-emblem" aria-hidden="true">
        <HeartPulseIcon />
      </span>
      <span className="brand-copy">
        <strong>{CLINIC_INFO.doctorName}</strong>
        <small>{CLINIC_INFO.roleLabel}</small>
      </span>
    </a>
  )
}

export function Header() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const navRef = useRef<HTMLElement | null>(null)
  const toggleRef = useRef<HTMLButtonElement | null>(null)

  const closeDrawer = useCallback(() => {
    setIsDrawerOpen(false)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('mobile-drawer-active', isDrawerOpen)
    return () => {
      document.body.classList.remove('mobile-drawer-active')
    }
  }, [isDrawerOpen])

  useEffect(() => {
    if (!isDrawerOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeDrawer()
      }
    }

    const handleDocumentClick = (event: MouseEvent) => {
      const target = event.target as Node | null
      if (
        target &&
        navRef.current &&
        toggleRef.current &&
        !navRef.current.contains(target) &&
        !toggleRef.current.contains(target)
      ) {
        closeDrawer()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('click', handleDocumentClick)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('click', handleDocumentClick)
    }
  }, [isDrawerOpen, closeDrawer])

  return (
    <header id="header" className="site-header">
      <div className="wrap nav">
        <BrandLogo />
        <nav
          ref={navRef}
          className={`navlinks${isDrawerOpen ? ' is-open' : ''}`}
          id="primary-navigation"
          aria-label="Main navigation"
        >
          <div className="mobile-drawer-head">
            <BrandLogo onClick={closeDrawer} />
            <button
              className="mobile-drawer-close"
              type="button"
              aria-label="Close navigation menu"
              onClick={closeDrawer}
            >
              ×
            </button>
          </div>
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              className={link.className}
              href={link.href}
              onClick={closeDrawer}
            >
              {link.label}
            </a>
          ))}
          <a
            className="btn header-book-btn"
            href="#appointment"
            onClick={closeDrawer}
          >
            <CalendarCheckIcon /> Book an Appointment
          </a>
          <div
            className="mobile-drawer-details"
            aria-label="Hospital and OPD information"
          >
            <div className="mobile-drawer-detail">
              <DrawerHospitalIcon />
              <span>
                <strong>{CLINIC_INFO.hospitalShort}</strong>
                <br />
                {CLINIC_INFO.location}
              </span>
            </div>
            <div className="mobile-drawer-detail">
              <SimpleCalendarIcon />
              <span>
                <strong>OPD Timings:</strong>
                <br />
                {CLINIC_INFO.opdSummaryShort}
              </span>
            </div>
          </div>
        </nav>
        <button
          ref={toggleRef}
          className="mobile-menu-toggle"
          type="button"
          aria-label={
            isDrawerOpen ? 'Close navigation menu' : 'Open navigation menu'
          }
          aria-expanded={isDrawerOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsDrawerOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
