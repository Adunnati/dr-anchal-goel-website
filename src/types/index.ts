export type DeviceType = 'Desktop' | 'Mobile' | 'Tablet'

export interface TrackingDetails {
  trackingKey: string
  source: string
  utmMedium: string
  utmCampaign: string
  pageUrl: string
}

export interface AppointmentFormData {
  name: string
  phone: string
  email: string
  reason: string
  date: string
  timeSlot: string
}

export interface AppointmentValidationError {
  field: keyof AppointmentFormData
  message: string
}

export interface CreateLeadPayload {
  firstName: string
  lastName?: string
  email: string
  phone: string
  reason: string
  date: string
  timeSlot: string
  trackingKey: string
  source: string
  utmMedium: string
  utmCampaign: string
  pageUrl: string
  geoLocation: string
  deviceType: DeviceType
}

export interface CreateLeadResponse {
  success: boolean
  message?: string
  error?: string
  data?: unknown
}
