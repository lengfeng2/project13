import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Playlist, Song } from '@/types'

export const usePlaylistStore = defineStore('playlist', () => {
  const myPlaylists = ref<Playlist[]>([])
  const favoriteSongs = ref<Song[]>([])

  function addToFavorites(song: Song) {
    const exists = favoriteSongs.value.find(s => s.id === song.id)
    if (!exists) {
      favoriteSongs.value.unshift(song)
      saveFavoritesToStorage()
    }
  }

  function removeFromFavorites(songId: string) {
    const index = favoriteSongs.value.findIndex(s => s.id === songId)
    if (index > -1) {
      favoriteSongs.value.splice(index, 1)
      saveFavoritesToStorage()
    }
  }

  function isFavorite(songId: string): boolean {
    return favoriteSongs.value.some(s => s.id === songId)
  }

  function toggleFavorite(song: Song) {
    if (isFavorite(song.id)) {
      removeFromFavorites(song.id)
    } else {
      addToFavorites(song)
    }
  }

  function addPlaylist(playlist: Playlist) {
    myPlaylists.value.unshift(playlist)
  }

  function removePlaylist(playlistId: string) {
    const index = myPlaylists.value.findIndex(p => p.id === playlistId)
    if (index > -1) {
      myPlaylists.value.splice(index, 1)
    }
  }

  function saveFavoritesToStorage() {
    localStorage.setItem('favorites', JSON.stringify(favoriteSongs.value))
  }

  function initFromStorage() {
    const storedFavorites = localStorage.getItem('favorites')
    if (storedFavorites) {
      favoriteSongs.value = JSON.parse(storedFavorites)
    }
  }

  return {
    myPlaylists,
    favoriteSongs,
    addToFavorites,
    removeFromFavorites,
    isFavorite,
    toggleFavorite,
    addPlaylist,
    removePlaylist,
    initFromStorage
  }
})
