import { useState } from 'react'
import { noteColors } from '../utils/noteHelpers'
import NoteModal from './NoteModal'

export default function NoteCard({ note, deleteNote }) {
  const [open, setOpen] = useState(false)
  const color = noteColors.find((c) => c.name === note.color) || noteColors[0]

  return (
    <>
      <div
        onClick={() => setOpen(true)}
        className={`${color.bg} ${color.border} backdrop-blur-md rounded-2xl p-4 border cursor-pointer break-inside-avoid transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl animate-fade-in`}
      >
        <div className="flex items-center justify-between mb-3">
          <div className={`w-2 h-2 rounded-full ${color.dot}`} />
          <button
            onClick={(e) => { e.stopPropagation(); deleteNote(note.id) }}
            className="text-gray-600 hover:text-red-400 transition-colors text-sm leading-none"
          >
            ✕
          </button>
        </div>
        <p className="text-gray-200 text-sm font-body leading-relaxed whitespace-pre-wrap break-words">
          {note.text}
        </p>
      </div>
      <NoteModal open={open} onClose={() => setOpen(false)} note={note} />
    </>
  )
}
