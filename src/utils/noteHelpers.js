let nextId = 1

export const noteColors = [
  { name: 'sunrise', bg: 'bg-amber-900/50', border: 'border-amber-600/30', text: 'text-amber-300', dot: 'bg-amber-500' },
  { name: 'emerald', bg: 'bg-emerald-900/50', border: 'border-emerald-600/30', text: 'text-emerald-300', dot: 'bg-emerald-500' },
  { name: 'ocean', bg: 'bg-sky-900/50', border: 'border-sky-600/30', text: 'text-sky-300', dot: 'bg-sky-500' },
  { name: 'blush', bg: 'bg-rose-900/50', border: 'border-rose-600/30', text: 'text-rose-300', dot: 'bg-rose-500' },
  { name: 'violet', bg: 'bg-violet-900/50', border: 'border-violet-600/30', text: 'text-violet-300', dot: 'bg-violet-500' },
  { name: 'rust', bg: 'bg-orange-900/50', border: 'border-orange-600/30', text: 'text-orange-300', dot: 'bg-orange-500' },
]

export function createNote(text, colorName) {
  return {
    id: String(nextId++),
    text,
    color: colorName,
    createdAt: Date.now(),
  }
}
