import NoteCard from './NoteCard'

export default function NotesGrid({ notes, deleteNote }) {
  return (
    <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
      {notes.map((note) => (
        <NoteCard key={note.id} note={note} deleteNote={deleteNote} />
      ))}
    </div>
  )
}
