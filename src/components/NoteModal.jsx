import { noteColors } from '../utils/noteHelpers'

export default function NoteModal({ open, onClose, note }) {
  if (!open) return null

  const color = noteColors.find((c) => c.name === note.color) || noteColors[0]

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`${color.bg} ${color.border} backdrop-blur-md rounded-2xl p-6 border max-w-lg w-full shadow-2xl`}
      >
        <div className="flex items-center justify-between mb-4">
          <div className={`w-2 h-2 rounded-full ${color.dot}`} />
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-300 transition-colors text-lg leading-none"
          >
            ✕
          </button>
        </div>
        <p className="text-gray-200 text-base font-body leading-relaxed whitespace-pre-wrap break-words">
          {note.text}
        </p>
      </div>
    </div>
  )
}
