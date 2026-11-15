import { Link } from 'react-router'

const NavLinks = () => {
  return (
    <>
      <Link to="/recipes">Recipes</Link>
      <Link to="/recipes/add">Add recipe</Link>
    </>
  )
}

export default NavLinks
