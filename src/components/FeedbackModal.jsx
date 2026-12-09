/* data: { icon, iconCls, badge, badgeCls, title, explanation, points, pointsCls, nextLabel } */
export default function FeedbackModal({ data, onNext }) {
  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-stone-900 border-2 border-amber-600/80 rounded-3xl max-w-lg w-full p-6 shadow-2xl">
        <div className="flex items-center gap-3 mb-4">
          <div className={data.iconCls}>{data.icon}</div>
          <div>
            <span className={data.badgeCls}>{data.badge}</span>
            <h3 className="font-display text-2xl font-bold text-white mt-1">{data.title}</h3>
          </div>
        </div>

        <div className="bg-black/45 border border-stone-700 rounded-2xl p-4 mb-4">
          <span className="text-xs font-bold uppercase text-amber-400 block mb-1">Explicación de la evidencia:</span>
          <p className="text-sm text-stone-200 leading-relaxed">{data.explanation}</p>
        </div>

        <div className="flex items-center justify-between bg-stone-800/90 rounded-xl px-4 py-3 mb-5 border border-stone-700">
          <span className="text-sm text-stone-300 font-medium">Cambio en este turno:</span>
          <span className={data.pointsCls}>{data.points}</span>
        </div>

        <button
          onClick={onNext}
          className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-stone-950 font-display font-bold text-lg shadow-lg transition cursor-pointer"
        >
          {data.nextLabel}
        </button>
      </div>
    </div>
  );
}
