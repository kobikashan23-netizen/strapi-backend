import Socials from './Socials'

export default function Footer() {
  return (
    <>
      <footer>
        <p>© Copyright <strong>EasyFolio</strong>. All Rights Reserved</p>
        <Socials href="#home" />
        <p className="credit">Designed by <span>BootstrapMade</span></p>
      </footer>
      <a className="back-top" href="#home" aria-label="Back to top">↑</a>
    </>
  )
}
