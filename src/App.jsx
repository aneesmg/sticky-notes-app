import { useCallback } from 'react'
import { useLocalStorage } from './hooks/useLocalStorage'
import { createNote, noteColors } from './utils/noteHelpers'
import NoteForm from './components/NoteForm'
import NotesGrid from './components/NotesGrid'

function getRandomColor() {
  return noteColors[Math.floor(Math.random() * noteColors.length)].name
}

function EmptyState() {
  return (
    <div className="glass rounded-2xl p-10 max-w-md mx-auto mt-16 text-center">
      <div className="text-5xl mb-4 opacity-50">
        <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="mx-auto text-gray-500">
          <path d="M15.5 3H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2V8.5L15.5 3Z" />
          <path d="M15 3v6h6" />
          <path d="M10 16s2 2 4 0 4-4 4-4" />
        </svg>
      </div>
      <h2 className="font-heading text-lg text-gray-300 mb-2">No notes yet</h2>
      <p className="font-body text-sm text-gray-500">
        Write your first note above and it will appear here.
      </p>
    </div>
  )
}

function App() {
  const [notes, setNotes] = useLocalStorage('sticky-notes', [])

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
        <div className="flex items-center justify-center gap-3 mb-8">
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-white">
            Sticky Notes
          </h1>
          <span className="font-body text-xs text-gray-500 bg-white/5 px-3 py-1 rounded-full border border-white/10">
            {label}
          </span>
        </div>
        <NoteForm addNote={addNote} />
        {notes.length === 0 ? <EmptyState /> : <NotesGrid notes={notes} deleteNote={deleteNote} />}
      </div>
    </div>
  )
}

export default App
