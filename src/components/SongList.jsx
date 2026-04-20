import { useState } from 'react'
import { Trash2, Play, Music, Pencil, Check, X } from 'lucide-react'

function SongItem({ song, onDelete, onLoad, onUpdate }) {
  const [editing, setEditing] = useState(false)
  const [name, setName] = useState(song.name)
  const [bpm, setBpm] = useState(song.bpm)

  const save = () => {
    if (!name.trim()) return
    onUpdate(song.id, { name: name.trim(), bpm: Math.min(300, Math.max(20, Number(bpm))) })
    setEditing(false)
  }

  const cancel = () => {
    setName(song.name)
    setBpm(song.bpm)
    setEditing(false)
  }

  return (
    <div
      className="flex items-center gap-3 rounded-xl px-4 py-3 group"
      style={{ background: 'var(--surface-2)', border: '1px solid var(--rim)' }}
    >
      <div
        className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
        style={{ background: 'var(--surface)' }}
      >
        <Music size={14} style={{ color: 'var(--fade)' }} />
      </div>

      {editing ? (
        <div className="flex-1 flex gap-2 items-center">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="flex-1 rounded-lg px-2 py-1 text-sm"
            style={{ background: 'var(--surface)', border: '1px solid var(--rim)', color: 'var(--ink)' }}
            autoFocus
          />
          <input
            type="number"
            value={bpm}
            onChange={(e) => setBpm(e.target.value)}
            min={20} max={300}
            className="w-16 rounded-lg px-2 py-1 text-sm"
            style={{ background: 'var(--surface)', border: '1px solid var(--rim)', color: 'var(--ink)' }}
          />
        </div>
      ) : (
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold truncate" style={{ color: 'var(--ink)' }}>{song.name}</p>
          <p className="text-xs tabular-nums" style={{ color: 'var(--fade)' }}>
            {song.bpm} BPM · {song.timeSignature}/4
          </p>
        </div>
      )}

      <div className="flex gap-1.5 shrink-0">
        {editing ? (
          <>
            <button
              onClick={save}
              className="w-7 h-7 rounded-lg flex items-center justify-center"
              style={{ background: '#152015', border: '1px solid #2a4030' }}
            >
              <Check size={13} style={{ color: '#60c070' }} />
            </button>
            <button
              onClick={cancel}
              className="w-7 h-7 rounded-lg flex items-center justify-center"
              style={{ background: 'var(--danger-bg)', border: '1px solid var(--danger-rim)' }}
            >
              <X size={13} style={{ color: 'var(--danger)' }} />
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => onLoad(song)}
              className="w-7 h-7 rounded-lg flex items-center justify-center transition-opacity"
              style={{ background: 'var(--surface)', border: '1px solid var(--rim)' }}
              title="Carregar"
            >
              <Play size={12} fill="currentColor" className="ml-0.5" style={{ color: 'var(--gold)' }} />
            </button>
            <button
              onClick={() => setEditing(true)}
              className="w-7 h-7 rounded-lg flex items-center justify-center transition-opacity opacity-0 group-hover:opacity-100"
              style={{ background: 'var(--surface)', border: '1px solid var(--rim)' }}
            >
              <Pencil size={12} style={{ color: 'var(--fade)' }} />
            </button>
            <button
              onClick={() => onDelete(song.id)}
              className="w-7 h-7 rounded-lg flex items-center justify-center transition-opacity opacity-0 group-hover:opacity-100"
              style={{ background: 'var(--danger-bg)', border: '1px solid var(--danger-rim)' }}
            >
              <Trash2 size={12} style={{ color: 'var(--danger)' }} />
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export function SongList({ songs, onDelete, onLoad, onUpdate }) {
  if (songs.length === 0) {
    return (
      <div className="text-center py-8" style={{ color: 'var(--fade)' }}>
        <Music size={28} className="mx-auto mb-2 opacity-30" />
        <p className="text-sm">Nenhuma música salva ainda</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-2">
      {songs.map((song) => (
        <SongItem
          key={song.id}
          song={song}
          onDelete={onDelete}
          onLoad={onLoad}
          onUpdate={onUpdate}
        />
      ))}
    </div>
  )
}
