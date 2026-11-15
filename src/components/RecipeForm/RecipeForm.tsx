import { useState } from 'react'
import './RecipeForm.css'

type RecipeFormProps = {
  onSubmit: (
    e: React.SubmitEvent<HTMLFormElement>,
    formData: { title: string; status: 'Want to make' | 'Made' },
  ) => void
  loading: boolean
}

const RecipeForm = ({ onSubmit, loading }: RecipeFormProps) => {
  const [formData, setFormData] = useState<{
    title: string
    subtitle: string
    status: 'Want to make' | 'Made'
  }>({
    title: '',
    subtitle: '',
    status: 'Want to make',
  })

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <form className="recipe-form" onSubmit={(e) => onSubmit(e, formData)}>
      <div className="form-field">
        <label htmlFor="title">Recipe name *</label>
        <input
          type="text"
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="e.g. Creamy Carbonara"
          required
        />
      </div>

      <div className="form-field">
        <label htmlFor="subtitle">Main ingredients *</label>
        <textarea
          id="subtitle"
          name="subtitle"
          value={formData.subtitle}
          onChange={handleChange}
          placeholder="e.g. Pasta, eggs and parmesan"
          required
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
              checked={formData.status === 'Want to make'}
              onChange={handleChange}
            />
            Want to make
          </label>

          <label>
            <input
              type="radio"
              name="status"
              value="Made"
              checked={formData.status === 'Made'}
              onChange={handleChange}
            />
            Made
          </label>
        </div>
      </div>

      <button className="button-primary" type="submit" disabled={loading}>
        Add to collection
      </button>
    </form>
  )
}

export default RecipeForm
