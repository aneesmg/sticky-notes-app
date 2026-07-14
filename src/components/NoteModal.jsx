import { noteColors } from '../utils/noteHelpers'

export default function NoteModal({ open, onClose, note }) {
  if (!open) return null

  const color = noteColors.find((c) => c.name === note.color) || noteColors[0]

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`${color.bg} ${color.border} backdrop-blur-md rounded-2xl p-6 border max-w-lg w-full shadow-xl`}
      >
        <div className="flex items-center justify-between mb-3">
          <span className={`text-xs uppercase tracking-widest ${color.text} font-heading font-semibold`}>
            {note.color}
          </span>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-white transition-colors text-lg"
          >
            ✕
          </button>
        </div>
        <p className="text-white text-base font-body leading-relaxed whitespace-pre-wrap break-words">
          {note.text}
        </p>
      </div>
    </div>
  )
}
