import { useState } from 'react'
import { useParams, useNavigate } from 'react-router'
import RecipeActions from '../../components/RecipeActions'
import {
  useRecipe,
  useUpdateRecipe,
  useDeleteRecipe,
} from '../../hooks/useRecipes'
import './Recipe.css'

const Recipe = () => {
  const { id } = useParams()
  const { recipe, setRecipe, loading, error } = useRecipe(id)
  const {
    updateRecipe,
    loading: updating,
    error: updateError,
  } = useUpdateRecipe()

  const [newTitle, setNewTitle] = useState('')
  const [newSubtitle, setNewSubtitle] = useState('')

  const navigate = useNavigate()
  const { deleteRecipe } = useDeleteRecipe()

  if (loading) return <p>Loading...</p>
  if (error) return <p>{error}</p>
  if (!recipe) return <p>Recipe not found</p>

  const handleDelete = async () => {
    if (!id) return

    const deleted = await deleteRecipe(id)

    if (deleted) {
      navigate('/recipes')
    }
  }

  // handle update title
  const handleUpdate = async () => {
    if (!id) return

    const updatedRecipe = await updateRecipe(id, {
      title: newTitle.trim() || recipe.title,
      subtitle: newSubtitle.trim() || recipe.subtitle || '',
    })

    if (updatedRecipe) {
      setNewTitle(updatedRecipe.title)
      setNewSubtitle(updatedRecipe.subtitle ?? '')
      setRecipe(updatedRecipe)
    }
  }

  const handleCategoryChange = async (
    category: 'Favorite' | 'Archived' | '',
  ) => {
    if (!id) return

    const updatedRecipe = await updateRecipe(id, {
      category: category,
    })

    if (updatedRecipe) {
      setRecipe(updatedRecipe)
    }
  }

  const handleStatusChange = async (status: 'Want to make' | 'Made') => {
    if (!id) return

    const updatedRecipe = await updateRecipe(id, { status })

    if (updatedRecipe) {
      setRecipe(updatedRecipe)
    }
  }

  return (
    <section className="recipe">
      <div className="recipe-info">
        <h1>{newTitle || recipe.title}</h1>
        <p>{recipe.subtitle}</p>
        <p>Category: {recipe.category}</p>
      </div>

      <div className="recipe-actions">
        <RecipeActions
          category={recipe.category}
          onCategoryChange={handleCategoryChange}
          onDelete={handleDelete}
        />
      </div>

      <div className="form-field">
        <label>Status</label>

        <div className="status-options">
          <label>
            <input
              type="radio"
              name="status"
              value="Want to make"
              checked={recipe.status === 'Want to make'}
              onChange={() => handleStatusChange('Want to make')}
            />
            Want to make
          </label>

          <label>
            <input
              type="radio"
              name="status"
              value="Made"
              checked={recipe.status === 'Made'}
              onChange={() => handleStatusChange('Made')}
            />
            Made
          </label>
        </div>
      </div>

      <div className="recipe-edit">
        <div className="form-field">
          <label htmlFor="newTitle">New recipe name</label>
          <input
            type="text"
            id="newTitle"
            value={newTitle || recipe.title}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="Enter new recipe name"
          />
        </div>
        <div className="form-field">
          <label htmlFor="newSubtitle">New main ingredients</label>
          <textarea
            id="newSubtitle"
            value={newSubtitle || recipe.subtitle || ''}
            onChange={(e) => setNewSubtitle(e.target.value)}
            placeholder="Enter main ingredients"
          />
        </div>
        <button
          className="button-primary"
          onClick={handleUpdate}
          disabled={updating}
        >
          {updating ? 'Updating...' : 'Update recipe'}
        </button>
      </div>

      {updateError && <p>{updateError}</p>}
    </section>
  )
}

export default Recipe
