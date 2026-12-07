import { navLinks, dropdownLinks } from '../data'
import Socials from './Socials'

export default function Header({ activeId }) {
  const cls = (id) => (activeId === id ? 'active' : undefined)

  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        <a className="brand" href="#home">EasyFolio</a>
        <ul className="nav-links">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a className={cls(l.href.slice(1))} href={l.href}>{l.label}</a>
            </li>
          ))}
          <li className="dropdown">
            <a href="#services">Dropdown</a>
            <ul className="dropdown-menu">
              {dropdownLinks.map((l) => (
                <li key={l.href}><a href={l.href}>{l.label}</a></li>
              ))}
            </ul>
          </li>
          <li>
            <a className={cls('contact')} href="#contact">Contact</a>
          </li>
        </ul>
        <Socials href="#contact" />
      </nav>
    </header>
  )
}
