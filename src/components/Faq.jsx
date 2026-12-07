import { faqs } from '../data'
import SectionHeading from './SectionHeading'

export default function Faq() {
  return (
    <section className="section" id="faq">
      <div className="container">
        <SectionHeading title="Frequently Asked Questions" />
        <div className="faq-list">
          {faqs.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
