import { Link } from 'react-router'
import './Home.css'

const Home = () => {
  return (
    <section className="hero">
      <h1>
        Good food, worth <br />
        remembering.
      </h1>
      <p>Build a personal collection of recipes you love.</p>
      <div className="hero-actions">
        <Link to="/recipes/add" className="button-primary">
          Add a recipe
        </Link>
        <Link to="/recipes" className="button-secondary">
          Recipe collection
        </Link>
      </div>
    </section>
  )
}

export default Home
