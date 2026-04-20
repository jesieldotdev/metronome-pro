import { useState } from 'react'
import { Plus } from 'lucide-react'

export function SongForm({ onAdd, currentBpm, currentTimeSignature }) {
  const [name, setName] = useState('')
  const [bpm, setBpm] = useState(currentBpm)
  const [ts, setTs] = useState(currentTimeSignature)

  const submit = (e) => {
    e.preventDefault()
    if (!name.trim()) return
    onAdd(name, Number(bpm), Number(ts))
    setName('')
    setBpm(currentBpm)
    setTs(currentTimeSignature)
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-3">
      <p className="text-[10px] uppercase tracking-widest font-semibold" style={{ color: 'var(--fade)' }}>
        Nova música
      </p>
      <input
        type="text"
        placeholder="Nome da música..."
        value={name}
        onChange={(e) => setName(e.target.value)}
        maxLength={60}
        className="rounded-xl px-4 py-3 text-sm transition-colors"
        style={{
          background: 'var(--surface-2)',
          border: '1px solid var(--rim)',
          color: 'var(--ink)',
        }}
      />
      <div className="flex gap-2">
        <div className="flex-1 relative">
          <input
            type="number"
            min={20} max={300}
            value={bpm}
            onChange={(e) => setBpm(e.target.value)}
            className="w-full rounded-xl px-4 py-3 text-sm transition-colors"
            style={{
              background: 'var(--surface-2)',
              border: '1px solid var(--rim)',
              color: 'var(--ink)',
            }}
          />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs" style={{ color: 'var(--fade)' }}>
            BPM
          </span>
        </div>
        <select
          value={ts}
          onChange={(e) => setTs(e.target.value)}
          className="rounded-xl px-3 py-3 text-sm cursor-pointer"
          style={{
            background: 'var(--surface-2)',
            border: '1px solid var(--rim)',
            color: 'var(--ink)',
          }}
        >
          {[2, 3, 4, 5, 6, 7, 8].map((n) => (
            <option key={n} value={n}>{n}/4</option>
          ))}
        </select>
        <button
          type="submit"
          className="rounded-xl px-4 py-3 text-sm font-bold flex items-center gap-1.5 transition-all active:scale-95"
          style={{ background: 'var(--gold)', color: '#0b0a08' }}
        >
          <Plus size={15} />
          Salvar
        </button>
      </div>
    </form>
  )
}
