import { useEffect, useMemo, useRef, useState } from 'react'
import {
  CLINIC_INFO,
  CONSULTATION_REASONS,
  TIME_SLOTS,
} from '../data/clinicData'
import {
  flushLeadOnUnload,
  resolveGeoAddress,
  submitLead,
} from '../repositories/leadRepository'
import type { AppointmentFormData, CreateLeadPayload } from '../types'
import {
  getLocalTodayIsoDate,
  isWeekday,
  normalizeIndianMobile,
  validateAppointmentForm,
} from '../utils/formValidation'
import { getDeviceType, getTrackingDetails, splitName } from '../utils/tracking'
import {
  ClockIcon,
  EasyAppointmentIcon,
  OpdLocationPinIcon,
  PersonalisedCareIcon,
  ShieldCheckIcon,
} from './Icons'

const INITIAL_FORM_DATA: AppointmentFormData = {
  name: '',
  phone: '',
  email: '',
  reason: '',
  date: '',
  timeSlot: '',
}

const SUCCESS_MESSAGE =
  'Thank you! Your appointment request has been received. Our team will contact you shortly to confirm your slot.'

interface FormStatus {
  type: 'success' | 'error'
  text: string
}

export function AppointmentSection() {
  const minDate = useMemo(() => getLocalTodayIsoDate(), [])
  const formRef = useRef<HTMLFormElement | null>(null)
  const unloadCleanupRef = useRef<(() => void) | null>(null)

  const [formData, setFormData] =
    useState<AppointmentFormData>(INITIAL_FORM_DATA)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [invalidField, setInvalidField] = useState<
    keyof AppointmentFormData | null
  >(null)
  const [formStatus, setFormStatus] = useState<FormStatus | null>(null)

  useEffect(() => {
    getTrackingDetails()
    return () => {
      unloadCleanupRef.current?.()
      unloadCleanupRef.current = null
    }
  }, [])

  const updateField = (field: keyof AppointmentFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (formStatus) setFormStatus(null)
    if (invalidField === field) setInvalidField(null)
  }

  const handlePhoneChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const cleaned = normalizeIndianMobile(event.target.value).slice(0, 10)
    updateField('phone', cleaned)
  }

  const handleDateChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value
    if (value && !isWeekday(value)) {
      setFormData((prev) => ({ ...prev, date: '' }))
      setInvalidField('date')
      setFormStatus({
        type: 'error',
        text: 'Please choose a Monday to Friday date for the listed OPD schedule.',
      })
      return
    }
    updateField('date', value)
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (isSubmitting) return

    const validationError = validateAppointmentForm(formData)
    if (validationError) {
      setInvalidField(validationError.field)
      setFormStatus({ type: 'error', text: validationError.message })
      const target = formRef.current?.elements.namedItem(validationError.field)
      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLSelectElement
      ) {
        target.focus()
      }
      return
    }

    const name = formData.name.trim()
    const phone = normalizeIndianMobile(formData.phone)
    const email = formData.email.trim()
    const { reason, date, timeSlot } = formData

    setInvalidField(null)
    setFormStatus(null)
    setIsSubmitting(true)

    const trackingDetails = getTrackingDetails()
    const { firstName, lastName } = splitName(name)
    const basePayload: CreateLeadPayload = {
      firstName,
      ...(lastName ? { lastName } : {}),
      email,
      phone,
      reason,
      date,
      timeSlot,
      trackingKey: trackingDetails.trackingKey,
      source: trackingDetails.source,
      utmMedium: trackingDetails.utmMedium,
      utmCampaign: trackingDetails.utmCampaign,
      pageUrl: trackingDetails.pageUrl,
      geoLocation: 'Location not available',
      deviceType: getDeviceType(),
    }

    let leadDispatched = false
    const flushIfNeeded = () => {
      if (leadDispatched) return
      leadDispatched = true
      flushLeadOnUnload(basePayload)
    }

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        flushIfNeeded()
      }
    }

    window.addEventListener('pagehide', flushIfNeeded)
    document.addEventListener('visibilitychange', handleVisibilityChange)
    const cleanupUnloadListeners = () => {
      window.removeEventListener('pagehide', flushIfNeeded)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      if (unloadCleanupRef.current === cleanupUnloadListeners) {
        unloadCleanupRef.current = null
      }
    }
    unloadCleanupRef.current = cleanupUnloadListeners

    try {
      let geoLocation = 'Location not available'
      try {
        geoLocation = await resolveGeoAddress(4000)
      } finally {
        cleanupUnloadListeners()
      }

      if (leadDispatched) {
        setFormData(INITIAL_FORM_DATA)
        setFormStatus({ type: 'success', text: SUCCESS_MESSAGE })
        return
      }

      leadDispatched = true
      await submitLead({
        ...basePayload,
        geoLocation,
      })

      setFormData(INITIAL_FORM_DATA)
      setFormStatus({ type: 'success', text: SUCCESS_MESSAGE })
    } catch (error) {
      const msg =
        error instanceof Error && error.message
          ? error.message
          : 'Could not submit your appointment request. Please try again.'
      setFormStatus({ type: 'error', text: msg })
    } finally {
      cleanupUnloadListeners()
      setIsSubmitting(false)
    }
  }

  return (
    <section className="booking appointment-section" id="appointment">
      <div className="wrap">
        <div className="appointment-main">
          <div className="booking-copy appointment-copy">
            <div className="eyebrow">Book an Appointment</div>
            <h2>
              Consult with
              <br />
              {CLINIC_INFO.doctorName}.
            </h2>
            <p>
              Book a consultation for pregnancy care, gynaecological concerns or
              surgical advice. Our team will help you with a convenient
              appointment.
            </p>
            <div className="appointment-benefits">
              <div className="appointment-benefit">
                <span className="benefit-icon" aria-hidden="true">
                  <EasyAppointmentIcon />
                </span>
                <strong>
                  Easy
                  <br />
                  Appointment
                </strong>
              </div>
              <div className="appointment-benefit">
                <span className="benefit-icon" aria-hidden="true">
                  <PersonalisedCareIcon />
                </span>
                <strong>
                  Personalised
                  <br />
                  Care
                </strong>
              </div>
              <div className="appointment-benefit">
                <span className="benefit-icon" aria-hidden="true">
                  <ShieldCheckIcon />
                </span>
                <strong>
                  Confidential
                  <br />
                  &amp; Supportive
                </strong>
              </div>
            </div>
          </div>

          <div className="form-card appointment-form-card">
            <h3>Request an Appointment</h3>
            <p>
              Share a few details and our team will get in touch to confirm your
              appointment.
            </p>
            <form
              ref={formRef}
              id="appointmentForm"
              onSubmit={handleSubmit}
              noValidate
            >
              <div className="appointment-fields">
                <div className="field">
                  <label htmlFor="name">Your name *</label>
                  <input
                    id="name"
                    name="name"
                    autoComplete="name"
                    maxLength={100}
                    required
                    placeholder="Enter your full name"
                    className={invalidField === 'name' ? 'is-error' : undefined}
                    aria-invalid={invalidField === 'name'}
                    value={formData.name}
                    onChange={(e) => updateField('name', e.target.value)}
                  />
                </div>
                <div className="field">
                  <label htmlFor="phone">Mobile number *</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    inputMode="numeric"
                    pattern="[6-9][0-9]{9}"
                    maxLength={14}
                    autoComplete="tel"
                    required
                    placeholder="Enter 10-digit number"
                    className={invalidField === 'phone' ? 'is-error' : undefined}
                    aria-invalid={invalidField === 'phone'}
                    value={formData.phone}
                    onChange={handlePhoneChange}
                  />
                </div>
                <div className="field">
                  <label htmlFor="email">Email (Optional)</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    maxLength={254}
                    autoComplete="email"
                    placeholder="Enter your email address"
                    className={invalidField === 'email' ? 'is-error' : undefined}
                    aria-invalid={invalidField === 'email'}
                    value={formData.email}
                    onChange={(e) => updateField('email', e.target.value)}
                  />
                </div>
                <div className="field">
                  <label htmlFor="reason">Consultation for *</label>
                  <select
                    id="reason"
                    name="reason"
                    required
                    className={
                      invalidField === 'reason' ? 'is-error' : undefined
                    }
                    aria-invalid={invalidField === 'reason'}
                    value={formData.reason}
                    onChange={(e) => updateField('reason', e.target.value)}
                  >
                    <option value="">Select an option</option>
                    {CONSULTATION_REASONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="date">Preferred date *</label>
                  <input
                    id="date"
                    name="date"
                    type="date"
                    required
                    min={minDate}
                    aria-describedby="dateHelp"
                    className={invalidField === 'date' ? 'is-error' : undefined}
                    aria-invalid={invalidField === 'date'}
                    value={formData.date}
                    onChange={handleDateChange}
                  />
                  <small id="dateHelp" className="field-help">
                    Monday to Friday, subject to confirmation.
                  </small>
                </div>
                <div className="field">
                  <label htmlFor="timeSlot">Preferred time slot *</label>
                  <select
                    id="timeSlot"
                    name="timeSlot"
                    required
                    className={
                      invalidField === 'timeSlot' ? 'is-error' : undefined
                    }
                    aria-invalid={invalidField === 'timeSlot'}
                    value={formData.timeSlot}
                    onChange={(e) => updateField('timeSlot', e.target.value)}
                  >
                    <option value="">Select a time slot</option>
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <button
                className="btn"
                type="submit"
                disabled={isSubmitting}
                aria-busy={isSubmitting}
              >
                {isSubmitting ? 'Sending...' : 'Request an Appointment'}
              </button>
              <div
                id="formMessage"
                role={formStatus?.type === 'error' ? 'alert' : 'status'}
                aria-live="polite"
                className={
                  formStatus
                    ? formStatus.type === 'error'
                      ? 'form-message-error'
                      : 'form-message-success'
                    : undefined
                }
              >
                {formStatus?.text ?? ''}
              </div>
            </form>
          </div>
        </div>

        <div className="opd-contact-strip" id="hospital">
          <div className="opd-intro">
            <div className="eyebrow">OPD &amp; Contact Details</div>
            <h3 className="opd-intro-heading-two-lines">
              Visit Us at Sarvodaya
              <br />
              Hospital, Mathura.
            </h3>
          </div>
          <div className="opd-detail">
            <span className="opd-icon" aria-hidden="true">
              <ClockIcon />
            </span>
            <div>
              <strong>OPD Schedule</strong>
              <span>{CLINIC_INFO.opdDays}</span>
              <span>{CLINIC_INFO.opdHours}</span>
            </div>
          </div>
          <div className="opd-detail">
            <span className="opd-icon" aria-hidden="true">
              <OpdLocationPinIcon />
            </span>
            <div>
              <strong>Hospital Address</strong>
              <span>{CLINIC_INFO.hospitalShort},</span>
              <span>{CLINIC_INFO.location}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
