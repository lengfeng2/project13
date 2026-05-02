<template>
  <div class="discover-page">
    <section class="section">
      <div class="section-header">
        <h2 class="section-title">推荐歌单</h2>
        <router-link to="/daily" class="more-link">查看更多 ›</router-link>
      </div>
      <div class="grid-row">
        <div 
          v-for="playlist in playlists" 
          :key="playlist.id"
          class="playlist-card"
          @click="goToPlaylist(playlist.id)"
        >
          <div class="card-cover">
            <img :src="playlist.cover" :alt="playlist.name" />
            <div class="card-overlay">
              <button class="play-btn" @click.stop="playPlaylist(playlist)">
                <svg viewBox="0 0 24 24" width="24" height="24">
                  <path d="M8 5v14l11-7z"/>
                </svg>
              </button>
            </div>
            <div class="card-play-count">
              <svg viewBox="0 0 24 24" width="14" height="14">
                <path d="M8 5v14l11-7z"/>
              </svg>
              {{ formatCount(playlist.playCount) }}
            </div>
          </div>
          <div class="card-info">
            <h3 class="card-name text-ellipsis-2">{{ playlist.name }}</h3>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="section-header">
        <h2 class="section-title">热门歌曲</h2>
      </div>
      <div class="song-list">
        <div 
          v-for="(song, index) in hotSongs" 
          :key="song.id"
          class="song-item"
          :class="{ even: index % 2 === 1 }"
          @click="playSong(song, index)"
        >
          <div class="song-index">
            <span v-if="!isPlayingCurrent(song)">{{ index + 1 }}</span>
            <span v-else class="playing-icon">♪</span>
          </div>
          <div class="song-info">
            <div class="song-name text-ellipsis">{{ song.name }}</div>
            <div class="song-meta">
              <span class="song-artist">{{ song.artist }}</span>
              <span class="song-divider"> - </span>
              <span class="song-album">{{ song.album }}</span>
            </div>
          </div>
          <div class="song-duration">{{ formatTime(song.duration) }}</div>
          <div class="song-actions">
            <button 
              class="action-btn"
              :class="{ liked: playlistStore.isFavorite(song.id) }"
              @click.stop="toggleLike(song)"
            >
              <svg viewBox="0 0 24 24" width="18" height="18">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
            </button>
            <button class="action-btn" @click.stop="addToPlaylist(song)">
              <svg viewBox="0 0 24 24" width="18" height="18">
                <path d="M14 10H2v2h12v-2zm0-4H2v2h12V6zm4 8v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zM2 16h8v-2H2v2z"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { usePlayerStore, usePlaylistStore } from '@/store'
import { getRecommendPlaylists, getHotSongs } from '@/mock'
import { formatCount, formatTime } from '@/utils'
import type { Playlist, Song } from '@/types'

const router = useRouter()
const playerStore = usePlayerStore()
const playlistStore = usePlaylistStore()

const playlists = ref<Playlist[]>([])
const hotSongs = ref<Song[]>([])

onMounted(async () => {
  playlists.value = await getRecommendPlaylists()
  hotSongs.value = await getHotSongs()
  playlistStore.initFromStorage()
})

function goToPlaylist(id: string) {
  router.push(`/playlist/${id}`)
}

function playPlaylist(playlist: Playlist) {
  if (playlist.songs && playlist.songs.length > 0) {
    playerStore.addMultipleToPlaylist(playlist.songs)
    playerStore.setCurrentSong(playlist.songs[0], 0)
  }
}

function playSong(song: Song, index: number) {
  playerStore.addMultipleToPlaylist(hotSongs.value)
  playerStore.setCurrentSong(song, index)
}

function toggleLike(song: Song) {
  playlistStore.toggleFavorite(song)
}

function addToPlaylist(song: Song) {
  playerStore.addToPlaylist(song)
}

function isPlayingCurrent(song: Song): boolean {
  return playerStore.currentSong?.id === song.id && playerStore.isPlaying
}
</script>

<style lang="scss" scoped>
.discover-page {
  padding-bottom: 20px;
}

.section {
  margin-bottom: 40px;

  .section-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 20px;

    .section-title {
      font-size: 22px;
      font-weight: 600;
      color: #fff;
    }

    .more-link {
      font-size: 14px;
      color: rgba(255, 255, 255, 0.6);
      transition: color 0.3s ease;

      &:hover {
        color: #ec4141;
      }
    }
  }
}

.grid-row {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 20px;
}

.playlist-card {
  cursor: pointer;
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);

    .card-overlay {
      opacity: 1;
    }
  }

  .card-cover {
    position: relative;
    width: 100%;
    padding-bottom: 100%;
    border-radius: 12px;
    overflow: hidden;
    margin-bottom: 12px;

    img {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .card-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.4);
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0;
      transition: opacity 0.3s ease;

      .play-btn {
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: linear-gradient(135deg, #ec4141, #ff6b6b);
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 4px 15px rgba(236, 65, 65, 0.5);

        svg {
          fill: #fff;
          margin-left: 3px;
        }
      }
    }

    .card-play-count {
      position: absolute;
      top: 8px;
      right: 8px;
      display: flex;
      align-items: center;
      gap: 4px;
      padding: 4px 8px;
      background: rgba(0, 0, 0, 0.5);
      border-radius: 12px;
      font-size: 12px;
      color: #fff;

      svg {
        fill: #fff;
      }
    }
  }

  .card-info {
    .card-name {
      font-size: 14px;
      color: rgba(255, 255, 255, 0.9);
      line-height: 1.5;
    }
  }
}

.song-list {
  background: rgba(255, 255, 255, 0.03);
  border-radius: 12px;
  overflow: hidden;
}

.song-item {
  display: flex;
  align-items: center;
  padding: 12px 20px;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.08);
  }

  &.even {
    background: rgba(255, 255, 255, 0.02);

    &:hover {
      background: rgba(255, 255, 255, 0.08);
    }
  }

  .song-index {
    width: 30px;
    text-align: center;
    font-size: 14px;
    color: rgba(255, 255, 255, 0.4);

    .playing-icon {
      color: #ec4141;
      animation: pulse 1s ease-in-out infinite;
    }
  }

  .song-info {
    flex: 1;
    min-width: 0;
    margin-right: 20px;

    .song-name {
      font-size: 14px;
      color: rgba(255, 255, 255, 0.9);
      margin-bottom: 4px;
    }

    .song-meta {
      font-size: 12px;
      color: rgba(255, 255, 255, 0.5);

      .song-divider {
        color: rgba(255, 255, 255, 0.3);
      }
    }
  }

  .song-duration {
    width: 50px;
    text-align: right;
    font-size: 13px;
    color: rgba(255, 255, 255, 0.5);
    margin-right: 15px;
  }

  .song-actions {
    display: flex;
    gap: 5px;
    opacity: 0;
    transition: opacity 0.3s ease;

    .action-btn {
      padding: 5px;
      border-radius: 4px;
      transition: all 0.3s ease;

      svg {
        fill: rgba(255, 255, 255, 0.5);
      }

      &:hover {
        background: rgba(255, 255, 255, 0.1);

        svg {
          fill: rgba(255, 255, 255, 0.8);
        }
      }

      &.liked svg {
        fill: #ec4141;
      }
    }
  }

  &:hover .song-actions {
    opacity: 1;
  }
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

@media (max-width: 768px) {
  .grid-row {
    grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
    gap: 15px;
  }

  .song-actions {
    display: none;
  }
}
</style>
