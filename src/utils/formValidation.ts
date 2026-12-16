import type { AppointmentFormData, AppointmentValidationError } from '../types'

const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/
const REPEATED_DIGITS_REGEX = /(\d)\1{7,}/
const REPEATED_PAIR_REGEX = /^(\d{2})\1{4}$/
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const KNOWN_DUMMY_NUMBERS = new Set([
  '9988776655',
  '9876598765',
  '9999900000',
  '8888800000',
  '7777700000',
  '6666600000',
])

export function normalizeIndianMobile(rawPhone: string): string {
  const digits = rawPhone.replace(/\D/g, '')
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2)
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1)
  }
  return digits
}

function hasLongSequentialRun(digits: string, minRunLength = 8): boolean {
  let ascRun = 1
  let descRun = 1

  for (let i = 1; i < digits.length; i += 1) {
    const prev = Number(digits[i - 1])
    const curr = Number(digits[i])

    ascRun = curr === (prev + 1) % 10 ? ascRun + 1 : 1
    descRun = prev === (curr + 1) % 10 ? descRun + 1 : 1

    if (ascRun >= minRunLength || descRun >= minRunLength) {
      return true
    }
  }

  return false
}

export function isValidIndianMobile(rawPhone: string): boolean {
  const normalized = normalizeIndianMobile(rawPhone)
  if (!INDIAN_MOBILE_REGEX.test(normalized)) {
    return false
  }
  if (REPEATED_DIGITS_REGEX.test(normalized)) {
    return false
  }
  if (REPEATED_PAIR_REGEX.test(normalized)) {
    return false
  }
  if (KNOWN_DUMMY_NUMBERS.has(normalized)) {
    return false
  }
  if (hasLongSequentialRun(normalized)) {
    return false
  }
  return true
}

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
  const rawPhone = data.phone.trim()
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

  if (!rawPhone) {
    return { field: 'phone', message: 'Please enter your mobile number.' }
  }
  if (!isValidIndianMobile(rawPhone)) {
    return {
      field: 'phone',
      message: 'Please enter a valid 10-digit Indian mobile number.',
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
