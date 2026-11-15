import { Link } from 'react-router'
import { useRecipes } from '../../hooks/useRecipes'
import { useLocalStorage } from '../../hooks/useLocalStorage'
import RecipeCard from '../../components/RecipeCard/RecipeCard'
import './Recipes.css'

const Recipes = () => {
  const [activeFilter, setActiveFilter] = useLocalStorage(
    'recipe-filter',
    'All',
  )

  const { recipes, loading, error } = useRecipes()

  if (loading) return <p>Loading...</p>
  if (error) return <p>{error}</p>
  if (!recipes.length) return <p>No recipes found</p>

  const filters = ['All', 'Want to make', 'Favourites', 'Archived', 'Made']

  const filteredRecipes = recipes.filter((recipe) => {
    if (activeFilter === 'All') return true
    if (activeFilter === 'Favourites') return recipe.category === 'Favorite'
    if (activeFilter === 'Archived') return recipe.category === 'Archived'

    return recipe.status === activeFilter
  })

  return (
    <section className="recipes">
      <div className="recipes-intro">
        <h1>Recipe collection</h1>
        <p>This is your recipe collection. Filter recipes.</p>
        <Link to="/recipes/add" className="button-primary">
          + Add a recipe
        </Link>
      </div>

      <div className="recipes-content">
        <div className="filters">
          {filters.map((filter) => (
            <button
              key={filter}
              className={
                activeFilter === filter
                  ? 'button-tertiary active'
                  : 'button-tertiary'
              }
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <ul className="recipe-grid">
          {filteredRecipes.map((recipe) => (
            <li>
              <RecipeCard key={recipe.id} recipe={recipe} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Recipes
