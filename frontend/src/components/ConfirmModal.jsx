// ConfirmModal.jsx muestra un modal de confirmación antes de eliminar un post.
const ConfirmModal = ({ title, message, isOpen, isDangerous, onConfirm, onCancel }) => {
  // Si no está abierto, no renderiza nada.
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-lg ring-1 ring-slate-200">
        
        {/* Título del modal */}
        <h3 className="text-lg font-medium text-slate-900">{title}</h3>
        
        {/* Mensaje de confirmación */}
        <p className="mt-2 text-sm text-slate-600">{message}</p>

        {/* Botones de acción */}
        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={onCancel}
            className="rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Cancelar
          </button>

          <button
            onClick={onConfirm}
            className={`rounded-2xl px-4 py-2 text-sm font-semibold text-white transition ${
              isDangerous
                ? 'bg-red-600 hover:bg-red-500'
                : 'bg-blue-600 hover:bg-blue-500'
            }`}
          >
            Confirmar
          </button>
        </div>
      </div>
    </div>
  )
}

export default ConfirmModal