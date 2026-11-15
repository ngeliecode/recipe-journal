type RecipeActionsProps = {
  category: 'Favorite' | 'Archived' | ''
  onCategoryChange: (category: 'Favorite' | 'Archived' | '') => void
  onDelete: () => void
}

const RecipeActions = ({
  category,
  onCategoryChange,
  onDelete,
}: RecipeActionsProps) => {
  return (
    <div>
      <button
        onClick={() =>
          onCategoryChange(category === 'Favorite' ? '' : 'Favorite')
        }
        className={
          category === 'Favorite' ? 'button-primary active' : 'button-primary'
        }
      >
        Favorite
      </button>

      <button
        onClick={() =>
          onCategoryChange(category === 'Archived' ? '' : 'Archived')
        }
        className={
          category === 'Archived' ? 'button-primary active' : 'button-secondary'
        }
      >
        Archived
      </button>

      <button className="button-primary" onClick={onDelete}>
        Delete
      </button>
    </div>
  )
}
export default RecipeActions
