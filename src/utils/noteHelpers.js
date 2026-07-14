let nextId = 1

export const noteColors = [
  { name: 'yellow', bg: 'bg-yellow-400/20', border: 'border-yellow-400/30', text: 'text-yellow-300' },
  { name: 'green', bg: 'bg-green-400/20', border: 'border-green-400/30', text: 'text-green-300' },
  { name: 'blue', bg: 'bg-blue-400/20', border: 'border-blue-400/30', text: 'text-blue-300' },
  { name: 'pink', bg: 'bg-pink-400/20', border: 'border-pink-400/30', text: 'text-pink-300' },
  { name: 'purple', bg: 'bg-purple-400/20', border: 'border-purple-400/30', text: 'text-purple-300' },
  { name: 'orange', bg: 'bg-orange-400/20', border: 'border-orange-400/30', text: 'text-orange-300' },
]

export function createNote(text, colorName) {
  return {
    id: String(nextId++),
    text,
    color: colorName,
    createdAt: Date.now(),
  }
}
