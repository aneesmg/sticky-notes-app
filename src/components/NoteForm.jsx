import { useState, useRef } from 'react'
import { FiMic } from 'react-icons/fi'

export default function NoteForm({ addNote }) {
  const [text, setText] = useState('')
  const [listening, setListening] = useState(false)
  const recognitionRef = useRef(null)

  function handleSubmit(e) {
    e.preventDefault()
    addNote(text)
    setText('')
  }

  const supported = 'SpeechRecognition' in window || 'webkitSpeechRecognition' in window

  function handleVoiceInput() {
    if (listening) {
      recognitionRef.current?.abort()
      return
    }

    if (!supported) {
      alert('Speech recognition is not supported in this browser.')
      return
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    const recognition = new SpeechRecognition()
    recognition.continuous = true
    recognition.interimResults = false
    recognition.lang = 'en-US'

    recognition.onstart = () => setListening(true)
    recognition.onend = () => setListening(false)
    recognition.onerror = () => { setListening(false); recognitionRef.current = null }

    recognition.onresult = (event) => {
      let newText = ''
      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) {
          newText += (newText ? ' ' : '') + event.results[i][0].transcript
        }
      }
      if (newText) {
        setText((prev) => prev + (prev ? ' ' : '') + newText)
      }
    }

    recognitionRef.current = recognition
    recognition.start()
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-xl mx-auto mb-12">
      <div className="glass rounded-2xl p-4">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write a note..."
          rows={3}
          className="w-full bg-transparent text-gray-200 placeholder-gray-700 resize-none focus:outline-none font-body text-sm leading-relaxed"
        />
        <div className="flex items-center justify-between mt-3">
          <button
            type="button"
            onClick={handleVoiceInput}
            disabled={!supported}
            title={listening ? 'Stop listening' : 'Voice input'}
            className={`px-3 py-2 rounded-xl text-sm transition-all duration-200 border ${
              listening
                ? 'bg-red-500/15 border-red-500/30 text-red-400 animate-pulse-ring'
                : 'border-white/8 text-gray-500 hover:text-gray-300 hover:border-white/20'
            } disabled:opacity-25 disabled:cursor-not-allowed`}
          >
            <FiMic className={listening ? 'inline' : 'inline'} />
          </button>
          <button
            type="submit"
            disabled={!text.trim()}
            className="px-5 py-2 rounded-xl bg-white/8 text-gray-300 text-sm font-body hover:bg-white/15 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200 border border-white/8"
          >
            Add Note
          </button>
        </div>
      </div>
    </form>
  )
}
