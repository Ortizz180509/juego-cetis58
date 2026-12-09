export default function ExitModal({ onCancel, onConfirm }) {
  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-stone-900 border border-stone-600 rounded-2xl max-w-sm w-full p-6 text-center shadow-2xl">
        <h3 className="font-display text-xl font-bold text-white mb-2">¿Salir al menú principal?</h3>
        <p className="text-sm text-stone-300 mb-5">Se perderá el progreso de la revisión actual.</p>
        <div className="grid grid-cols-2 gap-3">
          <button onClick={onCancel} className="py-2.5 rounded-xl bg-stone-700 hover:bg-stone-600 text-white font-semibold text-sm cursor-pointer">
            Seguir jugando
          </button>
          <button onClick={onConfirm} className="py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-semibold text-sm cursor-pointer">
            Salir
          </button>
        </div>
      </div>
    </div>
  );
}
