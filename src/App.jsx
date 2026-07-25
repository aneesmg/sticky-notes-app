import { useCallback } from 'react'
import { useLocalStorage } from './hooks/useLocalStorage'
import { createNote, noteColors } from './utils/noteHelpers'
import NoteForm from './components/NoteForm'
import NotesGrid from './components/NotesGrid'

function getRandomColor() {
  return noteColors[Math.floor(Math.random() * noteColors.length)].name
}

const STORAGE_KEY = 'sticky-notes-app'

function EmptyState() {
  return (
    <div className="text-center mt-28">
      <div className="w-14 h-14 mx-auto mb-5 rounded-2xl border border-dashed border-white/8 flex items-center justify-center">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="text-gray-600">
          <path d="M12 5v14M5 12h14" />
        </svg>
      </div>
      <h2 className="font-heading text-base text-gray-500 mb-1">No notes yet</h2>
      <p className="font-body text-sm text-gray-700">Write or speak a note to get started</p>
    </div>
  )
}

function App() {
  const [notes, setNotes] = useLocalStorage(STORAGE_KEY, [])

  const addNote = useCallback((text) => {
    const trimmed = text.trim()
    if (!trimmed) return
    setNotes((prev) => [createNote(trimmed, getRandomColor()), ...prev])
  }, [setNotes])

  const deleteNote = useCallback((id) => {
    setNotes((prev) => prev.filter((note) => note.id !== id))
  }, [setNotes])

  const count = notes.length
  const label = count === 1 ? '1 note' : `${count} notes`

  return (
    <div className="min-h-screen p-4 sm:p-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-white/90 tracking-tight">
            Sticky Notes
          </h1>
          <span className="font-body text-xs text-gray-600">{label}</span>
        </div>
        <NoteForm addNote={addNote} />
        {notes.length === 0 ? <EmptyState /> : <NotesGrid notes={notes} deleteNote={deleteNote} />}
      </div>
    </div>
  )
}

export default App
