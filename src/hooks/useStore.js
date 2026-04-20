import { useState, useCallback, useEffect, useRef } from 'react'

const STORAGE_KEY = 'metronomo_data'

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { songs: [], playlists: [] }
    const parsed = JSON.parse(raw)
    return {
      songs: Array.isArray(parsed.songs) ? parsed.songs : [],
      playlists: Array.isArray(parsed.playlists) ? parsed.playlists : [],
    }
  } catch (err) {
    console.error('[useStore] Erro ao carregar dados:', err)
    return { songs: [], playlists: [] }
  }
}

function save(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  } catch (err) {
    console.error('[useStore] Erro ao salvar dados:', err)
  }
}

export function useStore() {
  const [data, setData] = useState(load)
  const dataRef = useRef(data)

  useEffect(() => {
    dataRef.current = data
    save(data)
  }, [data])

  useEffect(() => {
    const flush = () => save(dataRef.current)
    window.addEventListener('beforeunload', flush)
    return () => window.removeEventListener('beforeunload', flush)
  }, [])

  const update = useCallback((fn) => {
    setData((prev) => fn(prev))
  }, [])

  const addSong = useCallback((name, bpm, timeSignature = 4) => {
    const song = { id: crypto.randomUUID(), name: name.trim(), bpm, timeSignature, createdAt: Date.now() }
    update((d) => ({ ...d, songs: [...d.songs, song] }))
    return song
  }, [update])

  const updateSong = useCallback((id, patch) => {
    update((d) => ({
      ...d,
      songs: d.songs.map((s) => s.id === id ? { ...s, ...patch } : s),
    }))
  }, [update])

  const deleteSong = useCallback((id) => {
    update((d) => ({
      ...d,
      songs: d.songs.filter((s) => s.id !== id),
      playlists: d.playlists.map((p) => ({
        ...p,
        songIds: p.songIds.filter((sid) => sid !== id),
      })),
    }))
  }, [update])

  const addPlaylist = useCallback((name) => {
    const id = crypto.randomUUID?.() ?? ([1e7]+-1e3+-4e3+-8e3+-1e11).replace(/[018]/g, c => (c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> c / 4).toString(16))
    const playlist = { id, name: name.trim(), songIds: [], createdAt: Date.now() }
    update((d) => ({ ...d, playlists: [...d.playlists, playlist] }))
    return playlist
  }, [update])

  const deletePlaylist = useCallback((id) => {
    update((d) => ({ ...d, playlists: d.playlists.filter((p) => p.id !== id) }))
  }, [update])

  const addSongToPlaylist = useCallback((playlistId, songId) => {
    update((d) => ({
      ...d,
      playlists: d.playlists.map((p) =>
        p.id === playlistId && !p.songIds.includes(songId)
          ? { ...p, songIds: [...p.songIds, songId] }
          : p
      ),
    }))
  }, [update])

  const removeSongFromPlaylist = useCallback((playlistId, songId) => {
    update((d) => ({
      ...d,
      playlists: d.playlists.map((p) =>
        p.id === playlistId
          ? { ...p, songIds: p.songIds.filter((id) => id !== songId) }
          : p
      ),
    }))
  }, [update])

  const reorderPlaylistSongs = useCallback((playlistId, fromIdx, toIdx) => {
    update((d) => ({
      ...d,
      playlists: d.playlists.map((p) => {
        if (p.id !== playlistId) return p
        const ids = [...p.songIds]
        const [moved] = ids.splice(fromIdx, 1)
        ids.splice(toIdx, 0, moved)
        return { ...p, songIds: ids }
      }),
    }))
  }, [update])

  return {
    songs: data.songs,
    playlists: data.playlists,
    addSong, updateSong, deleteSong,
    addPlaylist, deletePlaylist,
    addSongToPlaylist, removeSongFromPlaylist, reorderPlaylistSongs,
  }
}
