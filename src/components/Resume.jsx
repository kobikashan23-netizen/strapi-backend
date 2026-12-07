import { experience, education } from '../data'
import SectionHeading from './SectionHeading'
import Timeline from './Timeline'

export default function Resume() {
  return (
    <section className="section" id="resume">
      <div className="container">
        <SectionHeading title="Resume" />
        <div className="resume-wrap">
          <h3>Work Experience</h3>
          <p className="resume-intro">
            Maecenas tempus tellus eget condimentum rhoncus sem quam semper libero sit amet adipiscing sem neque sed ipsum.
          </p>
          <Timeline items={experience} />
          <h3>My Education</h3>
          <p className="resume-intro">
            Maecenas tempus tellus eget condimentum rhoncus sem quam semper libero sit amet adipiscing.
          </p>
          <Timeline items={education} />
        </div>
      </div>
    </section>
  )
}
