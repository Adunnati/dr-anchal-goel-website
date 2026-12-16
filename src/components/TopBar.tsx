import { CLINIC_INFO } from '../data/clinicData'
import {
  HospitalBuildingIcon,
  LocationPinIcon,
  TopbarCalendarIcon,
} from './Icons'

export function TopBar() {
  return (
    <div className="topbar header-info-bar">
      <div className="wrap">
        <span className="header-info-item">
          <HospitalBuildingIcon className="header-info-svg" />{' '}
          {CLINIC_INFO.hospital}
        </span>
        <span className="header-info-item">
          <LocationPinIcon className="header-info-svg" />{' '}
          {CLINIC_INFO.location}
        </span>
        <span className="header-info-item">
          <TopbarCalendarIcon className="header-info-svg" />{' '}
          {CLINIC_INFO.opdSummary}
        </span>
      </div>
    </div>
  )
}
