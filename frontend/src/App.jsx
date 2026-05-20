// App.jsx define el router principal de la aplicación.
// Aquí se asignan las rutas a los componentes correspondientes.
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

import Home from './pages/Home'   // Página de bienvenida
import Posts from './pages/Posts' // Página de administración de posts
import Login from './pages/Login' // Página de inicio de sesión

function App() {
  return (
    <>
      <Router>
        <Routes>
          {/* Ruta para la página de inicio de sesión */}
          <Route path="/" element={<Login />} />

          {/* Ruta para la página principal */}
          <Route path="/home" element={<Home />} />

          {/* Ruta para la página de posts */}
          <Route path="/posts" element={<Posts />} />
        </Routes>
      </Router>
    </>
  )
}

export default App