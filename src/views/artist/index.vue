<template>
  <div class="artist-page" v-if="artist">
    <div class="artist-header">
      <div class="avatar-wrap">
        <img :src="artist.avatar" :alt="artist.name" class="artist-avatar" />
      </div>
      <div class="artist-info">
        <h1 class="artist-name">{{ artist.name }}</h1>
        <div class="artist-stats">
          <span class="stat">
            <span class="stat-value">{{ artist.albumCount }}</span>
            <span class="stat-label">张专辑</span>
          </span>
          <span class="stat">
            <span class="stat-value">{{ artist.songCount }}</span>
            <span class="stat-label">首歌曲</span>
          </span>
        </div>
        <p class="artist-desc">{{ artist.description }}</p>
        <div class="artist-actions">
          <button class="action-btn primary" @click="playHotSongs">
            <svg viewBox="0 0 24 24" width="18" height="18">
              <path d="M8 5v14l11-7z"/>
            </svg>
            播放热门歌曲
          </button>
        </div>
      </div>
    </div>

    <section class="section">
      <h2 class="section-title">热门歌曲</h2>
      <div class="song-list">
        <div 
          v-for="(song, index) in artist.hotSongs" 
          :key="song.id"
          class="song-item"
          :class="{ active: isPlayingCurrent(song) }"
          @click="playSong(song, index)"
        >
          <div class="song-index">
            <span v-if="!isPlayingCurrent(song)">{{ index + 1 }}</span>
            <span v-else class="playing-icon">♪</span>
          </div>
          <div class="song-info">
            <div class="song-name text-ellipsis">{{ song.name }}</div>
            <div class="song-album text-ellipsis">{{ song.album }}</div>
          </div>
          <div class="song-duration">{{ formatTime(song.duration) }}</div>
          <div class="song-actions">
            <button 
              class="action-btn"
              :class="{ liked: playlistStore.isFavorite(song.id) }"
              @click.stop="toggleLike(song)"
            >
              <svg viewBox="0 0 24 24" width="16" height="16">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>

    <section class="section" v-if="artist.albums.length > 0">
      <h2 class="section-title">热门专辑</h2>
      <div class="album-grid">
        <div 
          v-for="album in artist.albums" 
          :key="album.id"
          class="album-card"
          @click="goToAlbum(album.id)"
        >
          <img :src="album.cover" :alt="album.name" class="album-cover" />
          <h3 class="album-name text-ellipsis">{{ album.name }}</h3>
          <p class="publish-time">{{ album.publishTime }}</p>
        </div>
      </div>
    </section>
  </div>
  <div v-else class="loading">加载中...</div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { usePlayerStore, usePlaylistStore } from '@/store'
import { getArtistDetail } from '@/mock'
import { formatTime } from '@/utils'
import type { Artist, Song } from '@/types'

const route = useRoute()
const router = useRouter()
const playerStore = usePlayerStore()
const playlistStore = usePlaylistStore()

const artist = ref<Artist | null>(null)

onMounted(async () => {
  const id = route.params.id as string
  artist.value = await getArtistDetail(id)
})

function goToAlbum(albumId: string) {
  router.push(`/album/${albumId}`)
}

function playHotSongs() {
  if (artist.value?.hotSongs.length) {
    playerStore.addMultipleToPlaylist(artist.value.hotSongs)
    playerStore.setCurrentSong(artist.value.hotSongs[0], 0)
  }
}

function playSong(song: Song, index: number) {
  if (artist.value) {
    playerStore.addMultipleToPlaylist(artist.value.hotSongs)
    playerStore.setCurrentSong(song, index)
  }
}

function toggleLike(song: Song) {
  playlistStore.toggleFavorite(song)
}

function isPlayingCurrent(song: Song): boolean {
  return playerStore.currentSong?.id === song.id && playerStore.isPlaying
}
</script>

<style lang="scss" scoped>
.artist-page {
  padding-bottom: 20px;
}

.artist-header {
  display: flex;
  gap: 40px;
  margin-bottom: 40px;
  padding-bottom: 30px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.avatar-wrap {
  flex-shrink: 0;

  .artist-avatar {
    width: 200px;
    height: 200px;
    border-radius: 50%;
    object-fit: cover;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
  }
}

.artist-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 15px;

  .artist-name {
    font-size: 36px;
    font-weight: 700;
    color: #fff;
  }

  .artist-stats {
    display: flex;
    gap: 30px;

    .stat {
      font-size: 14px;

      .stat-value {
        color: #ec4141;
        font-weight: 600;
        margin-right: 4px;
      }

      .stat-label {
        color: rgba(255, 255, 255, 0.5);
      }
    }
  }

  .artist-desc {
    font-size: 14px;
    color: rgba(255, 255, 255, 0.5);
    line-height: 1.6;
  }

  .artist-actions {
    .action-btn {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 10px 24px;
      background: rgba(255, 255, 255, 0.1);
      border-radius: 25px;
      font-size: 14px;
      color: rgba(255, 255, 255, 0.9);
      transition: all 0.3s ease;

      svg {
        fill: rgba(255, 255, 255, 0.8);
      }

      &:hover {
        background: rgba(255, 255, 255, 0.15);
      }

      &.primary {
        background: linear-gradient(135deg, #ec4141, #ff6b6b);
        box-shadow: 0 4px 15px rgba(236, 65, 65, 0.4);

        svg {
          fill: #fff;
        }

        &:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(236, 65, 65, 0.5);
        }
      }
    }
  }
}

.section {
  margin-bottom: 40px;

  .section-title {
    font-size: 20px;
    font-weight: 600;
    color: #fff;
    margin-bottom: 20px;
  }
}

.song-list {
  background: rgba(255, 255, 255, 0.03);
  border-radius: 12px;
  overflow: hidden;

  .song-item {
    display: flex;
    align-items: center;
    padding: 12px 20px;
    cursor: pointer;
    transition: all 0.3s ease;

    &:hover {
      background: rgba(255, 255, 255, 0.08);
    }

    &.active {
      background: rgba(236, 65, 65, 0.1);

      .song-name {
        color: #ec4141;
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

      .song-album {
        font-size: 12px;
        color: rgba(255, 255, 255, 0.5);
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
        padding: 4px;
        border-radius: 4px;
        transition: all 0.3s ease;

        svg {
          fill: rgba(255, 255, 255, 0.4);
        }

        &:hover {
          background: rgba(255, 255, 255, 0.1);

          svg {
            fill: rgba(255, 255, 255, 0.7);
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
}

.album-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 20px;
}

.album-card {
  cursor: pointer;
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }

  .album-cover {
    width: 100%;
    aspect-ratio: 1;
    border-radius: 10px;
    object-fit: cover;
    margin-bottom: 12px;
  }

  .album-name {
    font-size: 14px;
    color: rgba(255, 255, 255, 0.9);
    margin-bottom: 4px;
  }

  .publish-time {
    font-size: 12px;
    color: rgba(255, 255, 255, 0.5);
  }
}

.loading {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 50vh;
  font-size: 16px;
  color: rgba(255, 255, 255, 0.5);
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
  .artist-header {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .avatar-wrap {
    .artist-avatar {
      width: 160px;
      height: 160px;
    }
  }

  .artist-stats {
    justify-content: center;
  }

  .artist-actions {
    justify-content: center;
  }

  .album-grid {
    grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
    gap: 15px;
  }
}
</style>
