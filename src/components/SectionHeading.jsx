import { sectionIntro } from '../data'

export default function SectionHeading({ title, text = sectionIntro }) {
  return (
    <header className="section-heading">
      <h2>{title}</h2>
      <p>{text}</p>
    </header>
  )
}
