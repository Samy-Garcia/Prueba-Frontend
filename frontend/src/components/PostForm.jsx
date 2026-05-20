// PostForm.jsx renderiza el formulario para crear o editar un post.
import { useState, useEffect, useRef } from 'react'

const PostForm = ({ initialData = {}, onSubmit, submitting = false, onClose }) => {
  // Si initialData viene con valores, se rellena el formulario con ellos.
  const [form, setForm] = useState(() => ({
    title: '',
    body: '',
    ...initialData
  }))

  const isEditing = !!initialData?.id // Detecta si estamos editando un post existente.

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit && onSubmit(form) // Llama al manejador pasado desde Posts.jsx
  }

  const overlayRef = useRef(null)

  // Cierra el modal al presionar Escape.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose && onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  // Cierra el modal al hacer click fuera.
  const handleOverlayClick = (e) => {
    if (e.target === overlayRef.current) {
      onClose && onClose()
    }
  }

  return (
    <div
      ref={overlayRef}
      onMouseDown={handleOverlayClick}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 py-6"
      aria-modal="true"
      role="dialog"
    >
      <div className="w-full max-w-2xl rounded-3xl bg-white p-6 shadow-lg ring-1 ring-slate-200">
        
        {/* Encabezado del modal */}
        <div className="flex items-start justify-between">
          <h3 className="text-lg font-medium text-slate-900">
            {isEditing ? 'Editar post' : 'Nuevo post'}
          </h3>
          <button
            type="button"
            onClick={() => onClose && onClose()}
            className="-mr-2 inline-flex items-center justify-center rounded-full p-2 text-slate-500 hover:bg-slate-100"
          >
            ✕
          </button>
        </div>

        {/* Formulario */}
        <form className="mt-4 flex flex-col gap-4" onSubmit={handleSubmit}>
          
          {/* Campo título */}
          <div>
            <label className="block text-sm font-medium text-slate-700">Título</label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Título del post"
              className="mt-1 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-blue-500 focus:bg-white"
              required
            />
          </div>

          {/* Campo body */}
          <div>
            <label className="block text-sm font-medium text-slate-700">Contenido</label>
            <textarea
              name="body"
              value={form.body}
              onChange={handleChange}
              placeholder="Contenido del post"
              className="mt-1 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-blue-500 focus:bg-white"
              rows={4}
              required
            />
          </div>

          {/* Botones */}
          <div className="mt-2 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => onClose && onClose()}
              className="rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Cancelar
            </button>

            <button
              type="submit"
              disabled={submitting}
              className="rounded-2xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:bg-slate-400"
            >
              {submitting ? 'Guardando...' : isEditing ? 'Actualizar post' : 'Guardar post'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default PostForm