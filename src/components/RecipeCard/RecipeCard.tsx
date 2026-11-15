import { Link } from 'react-router'
import type { Recipe } from '../../types/Recipe'
import './RecipeCard.css'

type RecipeCardProps = {
  recipe: Recipe
}

const RecipeCard = ({ recipe }: RecipeCardProps) => {
  return (
    <Link to={`/recipes/${recipe.id}`}>
      <article className="recipe-card" key={recipe.id}>
        {recipe.imageUrl && <img src={recipe.imageUrl} alt={recipe.title} />}

        <div className="recipe-card-content">
          <h2>{recipe.title}</h2>
          <p>{recipe.subtitle}</p>
        </div>
      </article>
    </Link>
  )
}

export default RecipeCard
