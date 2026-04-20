import { useState } from 'react'
import { ListMusic, Plus, Trash2, Play, ChevronDown, ChevronRight, X, GripVertical } from 'lucide-react'

function PlaylistSongItem({ song, onLoad, onRemove }) {
  return (
    <div
      className="flex items-center gap-2 rounded-lg px-3 py-2 group"
      style={{ background: 'var(--bg)', border: '1px solid var(--rim)' }}
    >
      <GripVertical size={14} style={{ color: 'var(--rim)' }} />
      <div className="flex-1 min-w-0">
        <p className="text-xs font-semibold truncate" style={{ color: 'var(--ink)' }}>{song.name}</p>
        <p className="text-xs tabular-nums" style={{ color: 'var(--fade)' }}>{song.bpm} BPM</p>
      </div>
      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={() => onLoad(song)}
          className="w-6 h-6 rounded flex items-center justify-center"
          style={{ background: 'var(--surface)', border: '1px solid var(--rim)' }}
        >
          <Play size={10} fill="currentColor" className="ml-0.5" style={{ color: 'var(--gold)' }} />
        </button>
        <button
          onClick={() => onRemove(song.id)}
          className="w-6 h-6 rounded flex items-center justify-center"
          style={{ background: 'var(--danger-bg)', border: '1px solid var(--danger-rim)' }}
        >
          <X size={10} style={{ color: 'var(--danger)' }} />
        </button>
      </div>
    </div>
  )
}

function PlaylistItem({ playlist, songs, allSongs, onDelete, onLoad, onAddSong, onRemoveSong }) {
  const [open, setOpen] = useState(false)
  const [adding, setAdding] = useState(false)

  const playlistSongs = playlist.songIds
    .map((id) => songs.find((s) => s.id === id))
    .filter(Boolean)

  const available = allSongs.filter((s) => !playlist.songIds.includes(s.id))

  return (
    <div className="rounded-xl overflow-hidden" style={{ background: 'var(--surface-2)', border: '1px solid var(--rim)' }}>
      <div className="flex items-center gap-3 px-4 py-3">
        <button onClick={() => setOpen((v) => !v)} className="flex items-center gap-2 flex-1 min-w-0 text-left">
          {open
            ? <ChevronDown size={15} style={{ color: 'var(--fade)' }} className="shrink-0" />
            : <ChevronRight size={15} style={{ color: 'var(--fade)' }} className="shrink-0" />
          }
          <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: 'var(--surface)' }}>
            <ListMusic size={14} style={{ color: 'var(--fade)' }} />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold truncate" style={{ color: 'var(--ink)' }}>{playlist.name}</p>
            <p className="text-xs" style={{ color: 'var(--fade)' }}>{playlistSongs.length} músicas</p>
          </div>
        </button>
        <div className="flex gap-1.5 shrink-0">
          {playlistSongs.length > 0 && (
            <button
              onClick={() => onLoad(playlistSongs[0])}
              className="w-7 h-7 rounded-lg flex items-center justify-center"
              style={{ background: 'var(--surface)', border: '1px solid var(--rim)' }}
              title="Tocar primeira"
            >
              <Play size={12} fill="currentColor" className="ml-0.5" style={{ color: 'var(--gold)' }} />
            </button>
          )}
          <button
            onClick={() => onDelete(playlist.id)}
            className="w-7 h-7 rounded-lg flex items-center justify-center"
            style={{ background: 'var(--danger-bg)', border: '1px solid var(--danger-rim)' }}
          >
            <Trash2 size={12} style={{ color: 'var(--danger)' }} />
          </button>
        </div>
      </div>

      {open && (
        <div className="px-4 pb-4 flex flex-col gap-2 border-t pt-3" style={{ borderColor: 'var(--rim)' }}>
          {playlistSongs.length === 0 && (
            <p className="text-xs text-center py-2" style={{ color: 'var(--fade)' }}>Playlist vazia</p>
          )}
          {playlistSongs.map((song) => (
            <PlaylistSongItem
              key={song.id}
              song={song}
              onLoad={onLoad}
              onRemove={(id) => onRemoveSong(playlist.id, id)}
            />
          ))}
          {adding && available.length > 0 && (
            <select
              autoFocus
              size={Math.min(available.length, 5)}
              className="rounded-lg text-sm p-1"
              style={{ background: 'var(--surface)', border: '1px solid var(--rim)', color: 'var(--ink)' }}
              onChange={(e) => {
                if (e.target.value) {
                  onAddSong(playlist.id, e.target.value)
                  setAdding(false)
                }
              }}
              onBlur={() => setAdding(false)}
            >
              <option value="">— escolha —</option>
              {available.map((s) => (
                <option key={s.id} value={s.id}>{s.name} ({s.bpm} BPM)</option>
              ))}
            </select>
          )}
          <button
            onClick={() => setAdding((v) => !v)}
            className="flex items-center gap-1.5 text-xs transition-colors mt-1"
            style={{ color: 'var(--fade)' }}
            disabled={available.length === 0}
          >
            <Plus size={13} />
            Adicionar música
          </button>
        </div>
      )}
    </div>
  )
}

export function PlaylistPanel({ playlists, songs, onAddPlaylist, onDeletePlaylist, onLoad, onAddSong, onRemoveSong }) {
  const [newName, setNewName] = useState('')

  const create = (e) => {
    e.preventDefault()
    if (!newName.trim()) return
    onAddPlaylist(newName)
    setNewName('')
  }

  return (
    <div className="flex flex-col gap-4">
      <form onSubmit={create} className="flex gap-2">
        <input
          type="text"
          placeholder="Nome da playlist..."
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          maxLength={40}
          className="flex-1 rounded-xl px-4 py-2.5 text-sm transition-colors"
          style={{ background: 'var(--surface-2)', border: '1px solid var(--rim)', color: 'var(--ink)' }}
        />
        <button
          type="submit"
          className="rounded-xl px-4 py-2.5 text-sm font-bold flex items-center gap-1.5 transition-all active:scale-95 shrink-0"
          style={{ background: 'var(--gold)', color: '#0b0a08' }}
        >
          <Plus size={15} />
          Criar
        </button>
      </form>

      {playlists.length === 0 ? (
        <div className="text-center py-8" style={{ color: 'var(--fade)' }}>
          <ListMusic size={28} className="mx-auto mb-2 opacity-30" />
          <p className="text-sm">Nenhuma playlist criada</p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {playlists.map((pl) => (
            <PlaylistItem
              key={pl.id}
              playlist={pl}
              songs={songs}
              allSongs={songs}
              onDelete={onDeletePlaylist}
              onLoad={onLoad}
              onAddSong={onAddSong}
              onRemoveSong={onRemoveSong}
            />
          ))}
        </div>
      )}
    </div>
  )
}
