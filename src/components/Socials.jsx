import { socials } from '../data'

export default function Socials({ href }) {
  return (
    <div className="socials" aria-label="Social links">
      {socials.map((s) => (
        <a key={s.label} href={href} aria-label={s.label}>
          <span className={s.className} aria-hidden="true">{s.text}</span>
        </a>
      ))}
    </div>
  )
}
