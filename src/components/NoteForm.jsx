import { useState } from 'react'

export default function NoteForm({ addNote }) {
  const [text, setText] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    addNote(text)
    setText('')
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto mb-10">
      <div className="glass rounded-2xl p-4">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write a note..."
          rows={3}
          className="w-full bg-transparent text-white placeholder-gray-500 resize-none focus:outline-none font-body text-sm"
        />
        <div className="flex justify-end mt-2">
          <button
            type="submit"
            disabled={!text.trim()}
            className="px-5 py-2 rounded-xl bg-white/10 text-white text-sm font-body hover:bg-white/20 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 border border-white/10"
          >
            Add Note
          </button>
        </div>
      </div>
    </form>
  )
}
