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
        className={`${color.bg} ${color.border} backdrop-blur-md rounded-2xl p-4 border cursor-pointer break-inside-avoid transition-all duration-200 hover:scale-[1.02] hover:shadow-lg`}
      >
        <div className="flex items-center justify-between mb-2">
          <span className={`text-[10px] uppercase tracking-widest ${color.text} font-heading font-semibold`}>
            {note.color}
          </span>
          <button
            onClick={(e) => { e.stopPropagation(); deleteNote(note.id) }}
            className="text-gray-500 hover:text-red-400 transition-colors text-sm"
          >
            ✕
          </button>
        </div>
        <p className="text-white text-sm font-body leading-relaxed whitespace-pre-wrap break-words">
          {note.text}
        </p>
      </div>
      <NoteModal open={open} onClose={() => setOpen(false)} note={note} />
    </>
  )
}
