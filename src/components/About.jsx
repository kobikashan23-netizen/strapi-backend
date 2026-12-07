import { aboutDetails, skills } from '../data'
import SectionHeading from './SectionHeading'

export default function About() {
  return (
    <section className="section alt" id="about">
      <div className="container">
        <SectionHeading
          title="About"
          text="Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur vel illum qui dolorem"
        />
        <div className="about-grid">
          <img className="about-photo" src="/assets/2nd image.webp" alt="Eliot Johnson portrait" />
          <div className="about-copy">
            <p className="eyebrow">About Me</p>
            <h3>UI/UX Designer &amp; Web Developer</h3>
            <p>
              Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia
              consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.
            </p>
            <p className="bold-line">Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet</p>
            <div className="details">
              {aboutDetails.map((d) => (
                <div className="detail" key={d.label}>
                  <span>{d.label}</span>
                  <strong>{d.value}</strong>
                </div>
              ))}
            </div>
            <div className="signature">
              <img src="/assets/signature-1.webp" alt="Eliot Johnson signature" />
              <div>
                <strong>Eliot Johnson</strong>
                <span>Adipiscing Elit, Lorem Ipsum</span>
              </div>
            </div>
          </div>
        </div>
        <div className="skills">
          {skills.map((s) => (
            <article className="skill-card" key={s.name}>
              <h4>{s.name}</h4>
              <p>{s.text}</p>
              <span className="skill-value">{s.value}%</span>
              <div className="track"><span style={{ width: `${s.value}%` }} /></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
