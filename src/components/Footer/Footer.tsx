import NavLinks from '../NavLinks'
import './Footer.css'

const Footer = () => {
  return (
    <footer>
      <div className="footer-brand">
        <h2>FOOD JOURNAL</h2>
        <p>Good food, worth remembering.</p>
      </div>

      <div className="footer-explore">
        <h3>Explore</h3>
        <nav>
          <NavLinks />
        </nav>
      </div>

      <div className="footer-creator">
        <h3>The creator</h3>
        <p>Designed & developed by Angelie</p>
        <a href="#" target="_blank" rel="noreferrer">
          Visit portfolio ↗
        </a>
      </div>

      <p>© 2026 Food Journal</p>
    </footer>
  )
}

export default Footer
