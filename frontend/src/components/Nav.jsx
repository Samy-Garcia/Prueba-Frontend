// Nav.jsx define la barra de navegación visible en todas las páginas.
import { Link } from 'react-router-dom'

const Nav = () => {
  return (
    <nav className="bg-black text-white shadow-md">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="text-lg font-bold">Publicaciones</div>

        {/* Enlaces de navegación */}
        <ul className="flex space-x-4">
          <li>
            <Link to="/" className="hover:text-gray-200">
              Home
            </Link>
          </li>
          <li>
            <Link to="/posts" className="hover:text-gray-200">
              Posts
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Nav