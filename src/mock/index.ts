import { mockUser, mockSongs, mockPlaylists, mockAlbums, mockArtists, mockMVs, mockLyrics } from './data'
import type { Song, Playlist, Album, Artist, MV, User, DailyRecommend, SearchResult, LyricLine } from '@/types'
import { parseLyric } from '@/utils'

export function login(username: string, password: string): Promise<{ success: boolean; user?: User; message?: string }> {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (username && password) {
        resolve({
          success: true,
          user: mockUser
        })
      } else {
        resolve({
          success: false,
          message: '用户名或密码不能为空'
        })
      }
    }, 500)
  })
}

export function getRecommendPlaylists(): Promise<Playlist[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockPlaylists)
    }, 300)
  })
}

export function getPlaylistDetail(id: string): Promise<Playlist | null> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const playlist = mockPlaylists.find(p => p.id === id)
      resolve(playlist || null)
    }, 300)
  })
}

export function getAlbumDetail(id: string): Promise<Album | null> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const album = mockAlbums.find(a => a.id === id)
      resolve(album || null)
    }, 300)
  })
}

export function getArtistDetail(id: string): Promise<Artist | null> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const artist = mockArtists.find(a => a.id === id)
      resolve(artist || null)
    }, 300)
  })
}

export function getDailyRecommend(): Promise<DailyRecommend> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        songs: mockSongs.slice(0, 5),
        playlists: mockPlaylists.slice(0, 3)
      })
    }, 300)
  })
}

export function getFMNext(): Promise<Song> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * mockSongs.length)
      resolve(mockSongs[randomIndex])
    }, 300)
  })
}

export function getCloudSongs(): Promise<Song[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockSongs.slice(3, 8))
    }, 300)
  })
}

export function search(keyword: string): Promise<SearchResult> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const lowerKeyword = keyword.toLowerCase()
      const filteredSongs = mockSongs.filter(song => 
        song.name.toLowerCase().includes(lowerKeyword) ||
        song.artist.toLowerCase().includes(lowerKeyword)
      )
      const filteredPlaylists = mockPlaylists.filter(p => 
        p.name.toLowerCase().includes(lowerKeyword)
      )
      const filteredAlbums = mockAlbums.filter(a => 
        a.name.toLowerCase().includes(lowerKeyword)
      )
      const filteredArtists = mockArtists.filter(a => 
        a.name.toLowerCase().includes(lowerKeyword)
      )
      const filteredMVs = mockMVs.filter(mv => 
        mv.name.toLowerCase().includes(lowerKeyword)
      )

      resolve({
        songs: filteredSongs.length > 0 ? filteredSongs : mockSongs.slice(0, 3),
        playlists: filteredPlaylists.length > 0 ? filteredPlaylists : mockPlaylists.slice(0, 2),
        albums: filteredAlbums.length > 0 ? filteredAlbums : mockAlbums.slice(0, 2),
        artists: filteredArtists.length > 0 ? filteredArtists : mockArtists.slice(0, 2),
        mvs: filteredMVs.length > 0 ? filteredMVs : mockMVs.slice(0, 2)
      })
    }, 500)
  })
}

export function getLyrics(_songId: string): Promise<LyricLine[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(parseLyric(mockLyrics))
    }, 200)
  })
}

export function getMVDetail(id: string): Promise<MV | null> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const mv = mockMVs.find(m => m.id === id)
      resolve(mv || null)
    }, 300)
  })
}

export function getHotSongs(): Promise<Song[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockSongs.slice(0, 10))
    }, 300)
  })
}

export { mockSongs, mockPlaylists, mockAlbums, mockArtists, mockMVs }
