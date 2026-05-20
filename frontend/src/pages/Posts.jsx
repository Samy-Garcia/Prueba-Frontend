// Posts.jsx muestra la lista de posts y permite crear, editar y eliminar posts.
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Nav from '../components/Nav'
import PostForm from '../components/PostForm'
import ConfirmModal from '../components/ConfirmModal'

const postsquemados = () => [

  {
    id: 1,
    title: "lenovo",
    body: "piola"
  }
]




const Posts = () => {



  // Estados principales
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 5
  const navigate = useNavigate()

  // Estados del formulario
  const [showPostForm, setShowPostForm] = useState(false)
  const [postSubmitting, setPostSubmitting] = useState(false)
  const [postError, setPostError] = useState('')
  const [postSuccess, setPostSuccess] = useState('')
  const [editingPost, setEditingPost] = useState(null)

  // Estados del modal de confirmación
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [postToDelete, setPostToDelete] = useState(null)

  // Filtra posts según el texto de búsqueda
  const filteredPosts = posts.filter((post) => {
    const query = searchTerm.trim().toLowerCase()
    if (!query) return true
    return [post.title, post.body]
      .join(' ')
      .toLowerCase()
      .includes(query)
  })

  // Cálculos de paginación
  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / itemsPerPage))
  const startIndex = (currentPage - 1) * itemsPerPage
  const currentPosts = filteredPosts.slice(startIndex, startIndex + itemsPerPage)

  // GET - Cargar posts al iniciar
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts')
        if (!response.ok) throw new Error('Error al cargar los posts')
        const data = await response.json()
        setPosts(data.map((post) => ({ ...post, source: 'api' })))
      } catch (err) {
        setError(err.message || 'No se pudieron cargar los posts')
      } finally {
        setLoading(false)
      }
    }
    fetchPosts()
  }, [])

  // POST - Crear post
  const handleCreatePost = async (formData) => {
    setPostError('')
    setPostSuccess('')
    setPostSubmitting(true)

    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, userId: 1 })
      })
      if (!response.ok) throw new Error('Error al crear el post')
      const data = await response.json()
      const newPost = { ...data, source: 'local' }
      setPosts((prev) => [newPost, ...prev])
      setPostSuccess('Post creado correctamente.')
      setShowPostForm(false)
      setCurrentPage(1)
    } catch (err) {
      setPostError(err.message || 'No se pudo crear el post')
    } finally {
      setPostSubmitting(false)
    }
  }

  // PUT - Editar post
  const handleUpdatePost = async (formData) => {
    setPostError('')
    setPostSuccess('')
    setPostSubmitting(true)

    const isLocalPost = editingPost?.source !== 'api'

    try {
      if (isLocalPost) {
        // Si es local, actualiza directo sin llamar a la API
        setPosts((prev) =>
          prev.map((p) =>
            p.id === editingPost.id ? { ...p, ...formData } : p
          )
        )
        setPostSuccess('Post actualizado correctamente.')
        setShowPostForm(false)
        setEditingPost(null)
        return
      }

      const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${editingPost.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, userId: 1 })
      })
      if (!response.ok) throw new Error('Error al actualizar el post')
      const data = await response.json()
      setPosts((prev) =>
        prev.map((p) => (p.id === editingPost.id ? { ...data, source: 'api' } : p))
      )
      setPostSuccess('Post actualizado correctamente.')
      setShowPostForm(false)
      setEditingPost(null)
    } catch (err) {
      setPostError(err.message || 'No se pudo actualizar el post')
    } finally {
      setPostSubmitting(false)
    }
  }

  // DELETE - Eliminar post
  const handleDeletePost = (postId) => {
    setPostToDelete(postId)
    setShowDeleteConfirm(true)
  }

  const confirmDeletePost = async () => {
    if (!postToDelete) return
    setPostError('')
    setPostSuccess('')
    setShowDeleteConfirm(false)

    try {
      const post = posts.find((p) => p.id === postToDelete)
      if (post?.source !== 'api') {
        // Si es local, elimina directo sin llamar a la API
        setPosts((prev) => prev.filter((p) => p.id !== postToDelete))
        setPostSuccess('Post eliminado correctamente.')
        setPostToDelete(null)
        return
      }

      const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${postToDelete}`, {
        method: 'DELETE'
      })
      if (!response.ok) throw new Error('Error al eliminar el post')
      setPosts((prev) => prev.filter((p) => p.id !== postToDelete))
      setPostSuccess('Post eliminado correctamente.')
      setPostToDelete(null)
    } catch (err) {
      setPostError(err.message || 'No se pudo eliminar el post')
      setPostToDelete(null)
    }
  }

  const cancelDeletePost = () => {
    setShowDeleteConfirm(false)
    setPostToDelete(null)
  }

  return (
    <div className="min-h-screen bg-red-200">
      <Nav />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-6 space-y-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <h1 className="text-3xl font-semibold text-slate-900">Publicaciones</h1>

            <div className="flex items-center gap-4">
              {/* Contador de posts */}
              <div className="rounded-2xl bg-white px-4 py-3 shadow-sm ring-1 ring-slate-200">
                <p className="text-sm text-slate-500">Total posts</p>
                <p className="mt-1 text-xl font-semibold text-slate-900">{filteredPosts.length}</p>
              </div>

              {/* Botón nuevo post */}
              <button
                type="button"
                onClick={() => {
                  setEditingPost(null)
                  setShowPostForm((s) => !s)
                }}
                className="rounded-2xl bg-black px-4 py-2 text-sm font-semibold text-white transition hover:bg-gray-600"
              >
                Nuevo post
              </button>
            </div>
          </div>

          {/* Buscador */}
          <div className="max-w-xl">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value)
                setCurrentPage(1)
              }}
              placeholder="Buscar por título o contenido"
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>
        </div>

        {/* Mensajes de error y éxito */}
        {postError && <div className="mb-4 rounded-2xl bg-rose-50 px-4 py-3 text-rose-700">{postError}</div>}
        {postSuccess && <div className="mb-4 rounded-2xl bg-emerald-50 px-4 py-3 text-emerald-700">{postSuccess}</div>}

        {/* Formulario modal */}
        {showPostForm && (
          <PostForm
            initialData={editingPost || {}}
            onSubmit={editingPost ? handleUpdatePost : handleCreatePost}
            submitting={postSubmitting}
            onClose={() => {
              setShowPostForm(false)
              setEditingPost(null)
            }}
          />
        )}

        {/* Modal de confirmación de eliminación */}
        <ConfirmModal
          title="Confirmar eliminación"
          message="¿Estás seguro de que deseas eliminar este post? Esta acción no se puede deshacer."
          isOpen={showDeleteConfirm}
          isDangerous={true}
          onConfirm={confirmDeletePost}
          onCancel={cancelDeletePost}
        />

        {/* Tabla de posts */}
        <div className="overflow-hidden rounded-3xl bg-white shadow-lg ring-1 ring-slate-200">
          <div className="border-b border-slate-200 px-6 py-4 bg-slate-100">
            <h2 className="text-lg font-medium text-slate-900">Lista de Posts</h2>
          </div>

          <div className="p-4">
            {loading ? (
              <div className="flex items-center justify-center py-20 text-slate-500">Cargando posts...</div>
            ) : error ? (
              <div className="rounded-2xl bg-rose-50 px-4 py-6 text-rose-700">{error}</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-200 text-left">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="px-6 py-3 text-sm font-semibold uppercase tracking-wide text-slate-500">ID</th>
                      <th className="px-6 py-3 text-sm font-semibold uppercase tracking-wide text-slate-500">Título</th>
                      <th className="px-6 py-3 text-sm font-semibold uppercase tracking-wide text-slate-500">Contenido</th>
                      <th className="px-6 py-3 text-sm font-semibold uppercase tracking-wide text-slate-500">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    {currentPosts.map((post) => (
                      <tr key={post.id} className="hover:bg-slate-50">
                        <td className="px-6 py-4 align-top text-sm text-slate-700">{post.id}</td>
                        <td className="px-6 py-4 align-top text-sm text-slate-700 max-w-xs">{post.title}</td>
                        <td className="px-6 py-4 align-top text-sm text-slate-600 max-w-md">{post.body}</td>
                        <td className="px-6 py-4 align-top text-sm">
                          <div className="flex flex-col gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingPost(post)
                                setShowPostForm(true)
                              }}
                              className="rounded-full bg-black px-3 py-1 text-white transition hover:bg-gray-600"
                            >
                              Editar
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeletePost(post.id)}
                              className="rounded-full bg-red-600 px-3 py-1 text-white transition hover:bg-red-700"
                            >
                              Eliminar
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {/* Paginación */}
                <div className="mt-6 flex flex-col gap-3 rounded-3xl bg-slate-50 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="text-sm text-slate-600">
                    Página {currentPage} de {totalPages}
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                      disabled={currentPage === 1}
                      className="rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"
                    >
                      Anterior
                    </button>
                    {[...Array(totalPages)].map((_, index) => {
                      const page = index + 1
                      return (
                        <button
                          key={page}
                          type="button"
                          onClick={() => setCurrentPage(page)}
                          className={`rounded-2xl px-4 py-2 text-sm font-medium transition ${
                         
                      
                            currentPage === page 
                              ? 'bg-blue-600 text-white shadow-sm'
                              : 'bg-white text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          {page <= 11 ? page : ""}
                        </button>
                      )
                    })}

                    <button
                      type="button"
                      onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                      disabled={currentPage === totalPages}
                      className="rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"
                    >
                      Siguiente
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

export default Posts