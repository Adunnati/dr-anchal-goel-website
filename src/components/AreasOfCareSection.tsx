import { CARE_AREAS } from '../data/clinicData'
import { CareAreaIcon } from './Icons'

export function AreasOfCareSection() {
  return (
    <section className="services care-section" id="care">
      <div className="wrap">
        <div className="section-head">
          <div className="eyebrow">Areas of Care</div>
          <h2>Pregnancy, Women&apos;s Health &amp; Surgical Care.</h2>
          <p>
            Thoughtful care across pregnancy, gynaecological health and selected
            surgical procedures.
          </p>
        </div>
        <div className="cards care-cards">
          {CARE_AREAS.map((area) => (
            <article
              key={area.num}
              className={`service care-card ${area.themeClass}`}
            >
              <div className="care-card-top">
                <span className="num">{area.num}</span>
                <span className="care-icon" aria-hidden="true">
                  <CareAreaIcon variant={area.icon} />
                </span>
              </div>
              <h3>{area.title}</h3>
              <p>{area.description}</p>
              <ul>
                {area.procedures.map((procedure) => (
                  <li key={procedure}>{procedure}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
