import { services } from '../data'
import SectionHeading from './SectionHeading'

export default function Services() {
  return (
    <section className="section" id="services">
      <div className="container">
        <SectionHeading title="Services" />
        <div className="services-layout">
          <div className="service-intro">
            <h3>Consectetur adipiscing elit sed do eiusmod tempor</h3>
            <p>Nulla metus ullamcorper vel tincidunt sed euismod nibh volutpat velit class aptent taciti sociosqu ad litora.</p>
            <a className="small-button" href="#contact">See all services</a>
          </div>
          <div className="service-grid">
            {services.map((s) => (
              <article className="service-card" key={s.title}>
                <span className="service-icon">{s.icon}</span>
                <h4>{s.title}</h4>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
