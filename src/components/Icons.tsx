import type {
  CareIconVariant,
  FaqIconVariant,
  TrustIconVariant,
} from '../data/clinicData'

interface IconProps {
  className?: string
}

export function HeartPulseIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.8 8.8c0 5-8.8 10.1-8.8 10.1S3.2 13.8 3.2 8.8a4.8 4.8 0 0 1 8.8-2.6 4.8 4.8 0 0 1 8.8 2.6Z" />
      <path d="M6.8 11.2h3l1.4-2.4 2.1 4.5 1.5-2.1h2.4" />
    </svg>
  )
}

export function FooterBrandHeartIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="100%"
      height="100%"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20.8 8.8c0 5.2-8.8 11-8.8 11S3.2 14 3.2 8.8A4.8 4.8 0 0 1 12 6.1a4.8 4.8 0 0 1 8.8 2.7Z" />
      <path d="M6.8 11.8h3l1.4-2.2 2.1 4 1.4-2h2.5" />
    </svg>
  )
}

export function CalendarCheckIcon({
  className = 'appointment-icon',
}: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M7 3v4m10-4v4M3 10h18m-9 5 2 2 4-4" />
    </svg>
  )
}

export function HospitalBuildingIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6M8 9h1m6 0h1m-7 3h1m6 0h1" />
    </svg>
  )
}

export function DrawerHospitalIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 21h18M5 21V7l7-4 7 4v14M9 9h1m4 0h1M9 13h1m4 0h1M10 21v-4h4v4" />
    </svg>
  )
}

export function LocationPinIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  )
}

export function OpdLocationPinIcon({ className = 'appointment-icon' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
      <circle cx="12" cy="10" r="2.3" />
    </svg>
  )
}

export function TopbarCalendarIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M7 3v4m10-4v4M3 10h18M8 14h3m-3 3h3m3-3h2" />
    </svg>
  )
}

export function SimpleCalendarIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M7 3v4m10-4v4M3 10h18" />
    </svg>
  )
}

export function ClockIcon({ className = 'appointment-icon' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7v5l3.5 2" />
    </svg>
  )
}

export function ShieldCheckIcon({ className = 'appointment-icon' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3 19 6v5.2c0 4.6-3 7.7-7 9.8-4-2.1-7-5.2-7-9.8V6l7-3Z" />
      <path d="m8.7 12.2 2.1 2.1 4.6-4.7" />
    </svg>
  )
}

export function PersonalisedCareIcon({
  className = 'appointment-icon',
}: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.8 8.7c0 5.2-8.8 10.2-8.8 10.2S3.2 13.9 3.2 8.7A4.7 4.7 0 0 1 12 6.1a4.7 4.7 0 0 1 8.8 2.6Z" />
      <path d="M4.5 12h4l1.5-2.5 2.2 5 1.6-2.5h5.7" />
    </svg>
  )
}

export function EasyAppointmentIcon({
  className = 'appointment-icon',
}: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3.5" y="5" width="17" height="15" rx="2" />
      <path d="M7.5 3.5v3M16.5 3.5v3M3.5 9h17M8 14l2.5 2.5L16.5 11" />
    </svg>
  )
}

export function TrustIcon({ variant }: { variant: TrustIconVariant }) {
  switch (variant) {
    case 'experience':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M9 6V4.8A1.8 1.8 0 0 1 10.8 3h2.4A1.8 1.8 0 0 1 15 4.8V6M4 8.2A2.2 2.2 0 0 1 6.2 6h11.6A2.2 2.2 0 0 1 20 8.2v9.6a2.2 2.2 0 0 1-2.2 2.2H6.2A2.2 2.2 0 0 1 4 17.8zM4 11h16M10 11v2h4v-2" />
        </svg>
      )
    case 'deliveries':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20.8 8.8c0 5.2-8.8 11.2-8.8 11.2S3.2 14 3.2 8.8A4.8 4.8 0 0 1 12 6.1a4.8 4.8 0 0 1 8.8 2.7Z" />
          <path d="M3.5 12h4l2-3.5 3 7 2-3.5h6" />
        </svg>
      )
    case 'rating':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
        </svg>
      )
  }
}

export function CareAreaIcon({ variant }: { variant: CareIconVariant }) {
  switch (variant) {
    case 'pregnancy':
      return (
        <svg viewBox="0 0 48 48" role="img" aria-hidden="true">
          <circle cx="18" cy="7.5" r="4.2" />
          <path d="M16.4 12.3c-3.3 2.1-5 5.4-4.7 9.3l.8 7.5c.3 3.1 2.3 5.4 5.2 6.1l2.8.6" />
          <path d="M21.1 13.4c2 2.4 4.2 3.2 7.3 3.8 6.4 1.2 10.5 6.3 9.1 12.1-1.2 5.1-6.2 8-12.1 7.2l-6.4-1" />
          <path d="M13.2 21.5 8.8 27l-2 8.1M19.5 37.1l-.8 4M29.3 38.2l3.1 2.3 4.2.5" />
          <path d="M26.5 24.2c-1.1-1.3-3.1-.6-3.1 1 0 1.4 3.1 3.2 3.1 3.2s3.1-1.8 3.1-3.2c0-1.6-2-2.3-3.1-1Z" />
        </svg>
      )
    case 'laparoscopy':
      return (
        <svg viewBox="0 0 48 48" role="img" aria-hidden="true">
          <path d="m11 8 25 31M8 11l6-6 6 6-6 6zM34 37l6-6 3 3-6 6z" />
          <path d="m34 8-6 6M39 13l-6 6M9 39l6-6M5 35l6-6" />
          <path d="m21 20 4-4M24 24l4-4" />
        </svg>
      )
    case 'fibroid':
      return (
        <svg viewBox="0 0 48 48" role="img" aria-hidden="true">
          <path d="M24 18.5c-3.2-4.5-7.6-6.1-10.8-3.7-3.1 2.4-2.9 6.8-.3 9.3 2.3 2.2 5.9 2.5 8.5.9l2.6-1.5 2.6 1.5c2.6 1.6 6.2 1.3 8.5-.9 2.6-2.5 2.8-6.9-.3-9.3-3.2-2.4-7.6-.8-10.8 3.7Z" />
          <path d="M24 23.5v9.1M19.8 32.6c.3 3.8 1.8 6.1 4.2 6.1s3.9-2.3 4.2-6.1M13.5 16.4 8 11.2M34.5 16.4l5.5-5.2" />
          <circle cx="31.5" cy="20.2" r="3.1" />
        </svg>
      )
    case 'ovarian':
      return (
        <svg viewBox="0 0 48 48" role="img" aria-hidden="true">
          <path d="M15 17.5c-3.5-2.7-7.8-.2-7.8 4.2 0 4 3.4 6.7 7.2 5.8 3.2-.8 4.8-3.6 4.3-6.5-.3-1.4-1.5-2.7-3.7-3.5ZM33 17.5c3.5-2.7 7.8-.2 7.8 4.2 0 4-3.4 6.7-7.2 5.8-3.2-.8-4.8-3.6-4.3-6.5.3-1.4 1.5-2.7 3.7-3.5Z" />
          <path d="M16 18.2 21 14M32 18.2 27 14M24 14v16" />
          <circle cx="11.5" cy="22" r="5.1" />
          <path d="M20 30c.5 3.3 1.9 5.2 4 5.2s3.5-1.9 4-5.2" />
          <path d="M9.8 20.3c.9-1.3 2.7-1.5 3.8-.4" />
        </svg>
      )
    case 'reproductive':
      return (
        <svg viewBox="0 0 48 48" role="img" aria-hidden="true">
          <path d="M7 13.5c5.1 0 7.4 2.2 10.1 5.1 1.7 1.8 3.5 2.8 6.9 2.8M41 13.5c-5.1 0-7.4 2.2-10.1 5.1-1.7 1.8-3.5 2.8-6.9 2.8" />
          <circle cx="7" cy="13.5" r="3.2" />
          <circle cx="41" cy="13.5" r="3.2" />
          <path d="M19 21.4c1.1 2.3 2.8 3.5 5 3.5s3.9-1.2 5-3.5M24 25v8.4M20.2 33.4c.4 3 1.7 4.7 3.8 4.7s3.4-1.7 3.8-4.7" />
          <path d="M18.5 15.7h11M24 11.5v8.4" />
          <path d="m21 12.8 3-3 3 3" />
        </svg>
      )
    case 'mtp':
      return (
        <svg viewBox="0 0 48 48" role="img" aria-hidden="true">
          <rect x="11" y="10" width="26" height="32" rx="3.5" />
          <path d="M18 10V7.5A3.5 3.5 0 0 1 21.5 4h5A3.5 3.5 0 0 1 30 7.5V10M24 18v14M17 25h14" />
        </svg>
      )
  }
}

export function FaqItemIcon({ variant }: { variant: FaqIconVariant }) {
  switch (variant) {
    case 'book':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3.5" y="5" width="17" height="15" rx="2" />
          <path d="M7.5 3v4M16.5 3v4M3.5 9h17M8 13h3M8 16h3M14 13h3M14 16h3" />
        </svg>
      )
    case 'location':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20 10.2c0 5.1-8 11-8 11s-8-5.9-8-11a8 8 0 1 1 16 0Z" />
          <circle cx="12" cy="10" r="2.6" />
        </svg>
      )
    case 'timings':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3.5 2" />
        </svg>
      )
    case 'records':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 3.5h9l3 3V20H6z" />
          <path d="M15 3.5V7h3M9 11h6M9 14h6M9 17h4" />
        </svg>
      )
    case 'timeSlot':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3.5" y="5" width="17" height="15" rx="2" />
          <path d="M8 3v4M16 3v4M3.5 9h17" />
          <circle cx="15.5" cy="15" r="3.1" />
          <path d="M15.5 13.4V15l1.2.8" />
        </svg>
      )
    case 'confirm':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2.8 20 12l-8 9.2L4 12 12 2.8Z" />
          <path d="m8.5 12 2.2 2.2 4.8-5" />
        </svg>
      )
  }
}

export function FaqChatArt() {
  return (
    <svg
      className="faq-chat-art"
      viewBox="0 0 180 150"
      role="img"
      aria-label="Overlapping chat bubbles with a question mark"
    >
      <path
        className="bubble-back"
        d="M91 19h49a23 23 0 0 1 23 23v20a23 23 0 0 1-23 23h-9l-15 13 2-13H91a23 23 0 0 1-23-23V42a23 23 0 0 1 23-23Z"
      />
      <path
        className="bubble-front"
        d="M27 43h75a27 27 0 0 1 27 27v27a27 27 0 0 1-27 27H57l-20 16 3-16h-13a27 27 0 0 1-27-27V70a27 27 0 0 1 27-27Z"
      />
      <text className="question-mark" x="65" y="105" textAnchor="middle">
        ?
      </text>
    </svg>
  )
}

export function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle
        cx="12"
        cy="12"
        r="4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle cx="18" cy="6" r="1.2" />
    </svg>
  )
}

export function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M13.5 21v-8h2.8l.4-3.1h-3.2V8c0-.9.3-1.5 1.6-1.5h1.7V3.7c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2H7.3V13h2.8v8z" />
    </svg>
  )
}

export function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5.2 8.6H2.1V21h3.1zM3.7 3a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6ZM21.9 13.9c0-3.7-2-5.4-4.7-5.4a4.1 4.1 0 0 0-3.7 2v-1.7h-3.1V21h3.1v-6.1c0-1.6.3-3.1 2.3-3.1s2 1.8 2 3.2V21h3.1z" />
    </svg>
  )
}

export function YouTubeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M23.2 7a3 3 0 0 0-2.1-2.1C19.2 4.4 12 4.4 12 4.4s-7.2 0-9.1.5A3 3 0 0 0 .8 7 31 31 0 0 0 .3 12a31 31 0 0 0 .5 5 3 3 0 0 0 2.1 2.1c1.9.5 9.1.5 9.1.5s7.2 0 9.1-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-5 31 31 0 0 0-.5-5ZM9.6 15.8V8.2l6.5 3.8z" />
    </svg>
  )
}
