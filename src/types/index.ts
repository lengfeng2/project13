export interface User {
  id: string
  nickname: string
  avatar: string
  level: number
  signature: string
}

export interface Song {
  id: string
  name: string
  artist: string
  artistId: string
  album: string
  albumId: string
  cover: string
  duration: number
  url: string
  lyricUrl?: string
  mvId?: string
}

export interface LyricLine {
  time: number
  text: string
}

export interface Playlist {
  id: string
  name: string
  cover: string
  creator: string
  creatorId: string
  playCount: number
  description: string
  songs: Song[]
  tags: string[]
  createTime: string
}

export interface Album {
  id: string
  name: string
  cover: string
  artist: string
  artistId: string
  publishTime: string
  songs: Song[]
  description: string
}

export interface Artist {
  id: string
  name: string
  avatar: string
  albumCount: number
  songCount: number
  description: string
  hotSongs: Song[]
  albums: Album[]
}

export interface MV {
  id: string
  name: string
  cover: string
  artist: string
  artistId: string
  duration: number
  playCount: number
  publishTime: string
  description: string
}

export interface DailyRecommend {
  songs: Song[]
  playlists: Playlist[]
}

export interface SearchResult {
  songs: Song[]
  playlists: Playlist[]
  albums: Album[]
  artists: Artist[]
  mvs: MV[]
}
