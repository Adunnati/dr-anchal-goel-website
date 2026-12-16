import profileImage from '../assets/images/dr-anchal-goel-profile.jpg'
import { CLINIC_INFO, QUALIFICATIONS } from '../data/clinicData'

export function AboutDoctorSection() {
  return (
    <section id="about" className="meet-section">
      <div className="wrap about-grid">
        <div className="about-card meet-profile-card">
          <img
            className="meet-profile-photo"
            src={profileImage}
            alt="Dr. Anchal Goel, Obstetrics and Gynaecology specialist"
            loading="lazy"
            decoding="async"
          />
          <h3>{CLINIC_INFO.doctorName}</h3>
          <p className="meet-profile-credentials">
            {CLINIC_INFO.credentialsBullets}
          </p>
          <p className="meet-profile-specialty">{CLINIC_INFO.specialty}</p>
        </div>
        <div className="about-copy meet-copy">
          <div className="eyebrow">Meet {CLINIC_INFO.doctorName}</div>
          <h2>Care that understands every stage of womanhood.</h2>
          <p>
            Dr. Anchal Goel is an Obstetrics &amp; Gynaecology specialist with
            qualifications in MBBS, MS and DNB.
          </p>
          <p>
            Her approach centres on listening to patients, understanding their
            concerns and providing thoughtful guidance through pregnancy,
            childbirth and different stages of women&apos;s reproductive health.
          </p>
          <p>
            From routine gynaecological consultations to pregnancy care and
            surgical procedures, she aims to help women make informed decisions
            about their health.
          </p>
          <div className="meet-education">
            <div className="meet-education-label">
              Education &amp; Qualifications
            </div>
            <div className="meet-qualification-list">
              {QUALIFICATIONS.map((qualification) => (
                <span key={qualification}>{qualification}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
