import { useState } from 'react'
import { useMetronome } from './hooks/useMetronome'
import { useStore } from './hooks/useStore'
import { MetronomeControls } from './components/MetronomeControls'
import { SongForm } from './components/SongForm'
import { SongList } from './components/SongList'
import { PlaylistPanel } from './components/PlaylistPanel'

function MetronomeIcon({ size = 22, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 22 22 2 22" />
      <line x1="12" y1="9" x2="15" y2="17" />
      <circle cx="12" cy="7" r="1.2" fill={color} stroke="none" />
    </svg>
  )
}

function MusicIcon({ size = 22, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 18V5l12-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="18" cy="16" r="3" />
    </svg>
  )
}

function ListIcon({ size = 22, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <line x1="8" y1="6" x2="21" y2="6" />
      <line x1="8" y1="12" x2="21" y2="12" />
      <line x1="8" y1="18" x2="21" y2="18" />
      <line x1="3" y1="6" x2="3.01" y2="6" />
      <line x1="3" y1="12" x2="3.01" y2="12" />
      <line x1="3" y1="18" x2="3.01" y2="18" />
    </svg>
  )
}

const TABS = [
  { id: 'metronome', label: 'Metrônomo', Icon: MetronomeIcon },
  { id: 'songs', label: 'Músicas', Icon: MusicIcon },
  { id: 'playlists', label: 'Playlists', Icon: ListIcon },
]

export default function App() {
  const [tab, setTab] = useState('metronome')
  const metronome = useMetronome()
  const store = useStore()

  const loadSong = (song) => {
    metronome.setBpm(song.bpm)
    metronome.setBeatsPerMeasure(song.timeSignature ?? 4)
    setTab('metronome')
  }

  return (
    <div className="min-h-svh flex flex-col max-w-md mx-auto pb-[80px]">
      <header className="px-6 pt-10 pb-6 flex items-center gap-3">
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
          style={{ background: 'var(--gold)', color: '#0b0a08' }}
        >
          <MetronomeIcon size={18} color="#0b0a08" />
        </div>
        <div>
          <h1
            className="text-xl font-bold leading-none tracking-tight"
            style={{ color: 'var(--ink)', fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Metrônomo
          </h1>
          <p className="text-[10px] tracking-[0.25em] uppercase mt-0.5" style={{ color: 'var(--fade)' }}>
            Pro
          </p>
        </div>
      </header>

      <main className="flex-1 px-4">
        {tab === 'metronome' && <MetronomeControls metronome={metronome} />}

        {tab === 'songs' && (
          <div className="flex flex-col gap-4">
            <section className="rounded-2xl p-5" style={{ background: 'var(--surface)', border: '1px solid var(--rim)' }}>
              <SongForm
                onAdd={store.addSong}
                currentBpm={metronome.bpm}
                currentTimeSignature={metronome.beatsPerMeasure}
              />
            </section>
            <section className="rounded-2xl p-5" style={{ background: 'var(--surface)', border: '1px solid var(--rim)' }}>
              <p className="text-[10px] uppercase tracking-[0.25em] font-semibold mb-4" style={{ color: 'var(--fade)' }}>
                Salvas · {store.songs.length}
              </p>
              <SongList
                songs={store.songs}
                onDelete={store.deleteSong}
                onLoad={loadSong}
                onUpdate={store.updateSong}
              />
            </section>
          </div>
        )}

        {tab === 'playlists' && (
          <section className="rounded-2xl p-5" style={{ background: 'var(--surface)', border: '1px solid var(--rim)' }}>
            <PlaylistPanel
              playlists={store.playlists}
              songs={store.songs}
              onAddPlaylist={store.addPlaylist}
              onDeletePlaylist={store.deletePlaylist}
              onLoad={loadSong}
              onAddSong={store.addSongToPlaylist}
              onRemoveSong={store.removeSongFromPlaylist}
            />
          </section>
        )}
      </main>

      {/* Bottom navigation */}
      <nav
        className="fixed bottom-0 left-0 right-0 border-t"
        style={{ background: 'var(--bg)', borderColor: 'var(--rim)' }}
      >
        <div className="max-w-md mx-auto flex">
          {TABS.map(({ id, label, Icon }) => {
            const active = tab === id
            return (
              <button
                key={id}
                onClick={() => setTab(id)}
                className="flex-1 flex flex-col items-center gap-1 py-3 transition-colors"
                style={{ color: active ? 'var(--gold)' : 'var(--fade)' }}
              >
                <Icon size={20} color={active ? 'var(--gold)' : 'var(--fade)'} />
                <span className="text-[10px] font-semibold tracking-wide">{label}</span>
                {active && (
                  <span
                    className="absolute bottom-0 w-8 h-[2px] rounded-full"
                    style={{ background: 'var(--gold)' }}
                  />
                )}
              </button>
            )
          })}
        </div>
      </nav>
    </div>
  )
}
