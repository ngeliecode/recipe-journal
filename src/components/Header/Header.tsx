import { Link, useLocation } from 'react-router'
import NavLinks from '../NavLinks'
import './Header.css'

const Header = () => {
  const location = useLocation()

  return (
    <header
      className={location.pathname === '/recipes' ? 'recipes-header' : ''}
    >
      <Link to="/" className="logo" aria-label="Go to homepage">
        Recipe Journal
      </Link>

      <nav>
        <NavLinks />
      </nav>

      <button
        className="menu-toggle"
        type="button"
        aria-label="Open menu"
        aria-expanded="false"
      >
        <i className="bi bi-list" aria-hidden="true"></i>
      </button>
    </header>
  )
}

export default Header
