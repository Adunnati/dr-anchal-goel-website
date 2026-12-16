import type { AppointmentFormData, AppointmentValidationError } from '../types'

const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function getLocalTodayIsoDate(): string {
  const today = new Date()
  return new Date(today.getTime() - today.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10)
}

export function isWeekday(value: string): boolean {
  if (!value) return true
  const day = new Date(`${value}T12:00:00`).getDay()
  return day >= 1 && day <= 5
}

export function validateAppointmentForm(
  data: AppointmentFormData,
): AppointmentValidationError | null {
  const name = data.name.trim()
  const phone = data.phone.trim()
  const email = data.email.trim()

  if (!name) {
    return { field: 'name', message: 'Please enter your full name.' }
  }
  if (name.length < 2) {
    return {
      field: 'name',
      message: 'Please enter at least 2 characters for your name.',
    }
  }

  if (!phone) {
    return { field: 'phone', message: 'Please enter your mobile number.' }
  }
  if (!INDIAN_MOBILE_REGEX.test(phone)) {
    return {
      field: 'phone',
      message: 'Please enter a valid 10-digit mobile number.',
    }
  }

  if (email && !EMAIL_REGEX.test(email)) {
    return {
      field: 'email',
      message: 'Please enter a valid email address or leave it blank.',
    }
  }

  if (!data.reason) {
    return {
      field: 'reason',
      message: 'Please select a consultation type.',
    }
  }

  if (!data.date) {
    return {
      field: 'date',
      message: 'Please choose your preferred appointment date.',
    }
  }
  if (data.date < getLocalTodayIsoDate()) {
    return {
      field: 'date',
      message: 'Please choose today or an upcoming date.',
    }
  }
  if (!isWeekday(data.date)) {
    return {
      field: 'date',
      message: 'Please choose a Monday to Friday date for the listed OPD schedule.',
    }
  }

  if (!data.timeSlot) {
    return {
      field: 'timeSlot',
      message: 'Please select a preferred time slot.',
    }
  }

  return null
}
