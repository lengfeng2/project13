import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Song, LyricLine } from '@/types'

export const usePlayerStore = defineStore('player', () => {
  const currentSong = ref<Song | null>(null)
  const playlist = ref<Song[]>([])
  const currentIndex = ref(-1)
  const isPlaying = ref(false)
  const currentTime = ref(0)
  const duration = ref(0)
  const volume = ref(0.8)
  const isMuted = ref(false)
  const playMode = ref<'sequence' | 'random' | 'loop'>('sequence')
  const showLyric = ref(false)
  const currentLyricIndex = ref(0)
  const lyrics = ref<LyricLine[]>([])

  const hasSong = computed(() => currentSong.value !== null)
  const playlistLength = computed(() => playlist.value.length)
  const currentSongName = computed(() => currentSong.value?.name || '未播放')
  const currentArtist = computed(() => currentSong.value?.artist || '未知歌手')
  const currentCover = computed(() => currentSong.value?.cover || '')

  function setCurrentSong(song: Song, index?: number) {
    currentSong.value = song
    if (index !== undefined) {
      currentIndex.value = index
    }
    isPlaying.value = true
    currentTime.value = 0
  }

  function addToPlaylist(song: Song) {
    const exists = playlist.value.find(s => s.id === song.id)
    if (!exists) {
      playlist.value.push(song)
    }
  }

  function addMultipleToPlaylist(songs: Song[]) {
    songs.forEach(song => addToPlaylist(song))
  }

  function removeFromPlaylist(index: number) {
    if (index === currentIndex.value) {
      if (playlist.value.length > 1) {
        next()
      } else {
        currentSong.value = null
        currentIndex.value = -1
        isPlaying.value = false
      }
    }
    playlist.value.splice(index, 1)
    if (index < currentIndex.value) {
      currentIndex.value--
    }
  }

  function clearPlaylist() {
    playlist.value = []
    currentSong.value = null
    currentIndex.value = -1
    isPlaying.value = false
    currentTime.value = 0
  }

  function play() {
    if (hasSong.value) {
      isPlaying.value = true
    }
  }

  function pause() {
    isPlaying.value = false
  }

  function togglePlay() {
    if (isPlaying.value) {
      pause()
    } else {
      play()
    }
  }

  function next() {
    if (playlist.value.length === 0) return

    if (playMode.value === 'random') {
      currentIndex.value = Math.floor(Math.random() * playlist.value.length)
    } else if (playMode.value === 'loop') {
      currentTime.value = 0
      return
    } else {
      currentIndex.value = (currentIndex.value + 1) % playlist.value.length
    }

    currentSong.value = playlist.value[currentIndex.value]
    currentTime.value = 0
    isPlaying.value = true
  }

  function prev() {
    if (playlist.value.length === 0) return

    if (playMode.value === 'random') {
      currentIndex.value = Math.floor(Math.random() * playlist.value.length)
    } else if (playMode.value === 'loop') {
      currentTime.value = 0
      return
    } else {
      currentIndex.value = (currentIndex.value - 1 + playlist.value.length) % playlist.value.length
    }

    currentSong.value = playlist.value[currentIndex.value]
    currentTime.value = 0
    isPlaying.value = true
  }

  function setCurrentTime(time: number) {
    currentTime.value = time
  }

  function setDuration(d: number) {
    duration.value = d
  }

  function setVolume(v: number) {
    volume.value = Math.max(0, Math.min(1, v))
    if (volume.value > 0) {
      isMuted.value = false
    }
  }

  function toggleMute() {
    isMuted.value = !isMuted.value
  }

  function togglePlayMode() {
    const modes: ('sequence' | 'random' | 'loop')[] = ['sequence', 'random', 'loop']
    const currentModeIndex = modes.indexOf(playMode.value)
    playMode.value = modes[(currentModeIndex + 1) % modes.length]
  }

  function toggleShowLyric() {
    showLyric.value = !showLyric.value
  }

  function setLyrics(lyricData: LyricLine[]) {
    lyrics.value = lyricData
    currentLyricIndex.value = 0
  }

  function updateCurrentLyricIndex(time: number) {
    for (let i = lyrics.value.length - 1; i >= 0; i--) {
      if (lyrics.value[i].time <= time) {
        currentLyricIndex.value = i
        break
      }
    }
  }

  function playAtIndex(index: number) {
    if (index >= 0 && index < playlist.value.length) {
      currentIndex.value = index
      currentSong.value = playlist.value[index]
      currentTime.value = 0
      isPlaying.value = true
    }
  }

  return {
    currentSong,
    playlist,
    currentIndex,
    isPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    playMode,
    showLyric,
    currentLyricIndex,
    lyrics,
    hasSong,
    playlistLength,
    currentSongName,
    currentArtist,
    currentCover,
    setCurrentSong,
    addToPlaylist,
    addMultipleToPlaylist,
    removeFromPlaylist,
    clearPlaylist,
    play,
    pause,
    togglePlay,
    next,
    prev,
    setCurrentTime,
    setDuration,
    setVolume,
    toggleMute,
    togglePlayMode,
    toggleShowLyric,
    setLyrics,
    updateCurrentLyricIndex,
    playAtIndex
  }
})
