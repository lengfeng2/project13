<template>
  <div class="album-page" v-if="album">
    <div class="album-header">
      <div class="cover-wrap">
        <img :src="album.cover" :alt="album.name" class="album-cover" />
      </div>
      <div class="album-info">
        <span class="album-tag">专辑</span>
        <h1 class="album-name">{{ album.name }}</h1>
        <div class="album-meta">
          <span class="artist" @click="goToArtist(album.artistId)">{{ album.artist }}</span>
          <span class="publish-time">发行时间：{{ album.publishTime }}</span>
        </div>
        <p class="album-desc">{{ album.description }}</p>
        <div class="album-actions">
          <button class="action-btn primary" @click="playAll">
            <svg viewBox="0 0 24 24" width="18" height="18">
              <path d="M8 5v14l11-7z"/>
            </svg>
            播放全部
          </button>
          <button class="action-btn" @click="collectAll">
            <svg viewBox="0 0 24 24" width="18" height="18">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
            收藏全部
          </button>
        </div>
      </div>
    </div>

    <div class="song-list-section">
      <div class="list-header">
        <div class="header-col index-col">#</div>
        <div class="header-col title-col">标题</div>
        <div class="header-col duration-col">时长</div>
      </div>
      <div class="song-list">
        <div 
          v-for="(song, index) in album.songs" 
          :key="song.id"
          class="song-item"
          :class="{ active: isPlayingCurrent(song) }"
          @click="playSong(song, index)"
        >
          <div class="song-col index-col">
            <span v-if="!isPlayingCurrent(song)">{{ index + 1 }}</span>
            <span v-else class="playing-icon">♪</span>
          </div>
          <div class="song-col title-col">
            <div class="song-name text-ellipsis">{{ song.name }}</div>
          </div>
          <div class="song-col duration-col">
            {{ formatTime(song.duration) }}
          </div>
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
    </div>
  </div>
  <div v-else class="loading">加载中...</div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { usePlayerStore, usePlaylistStore } from '@/store'
import { getAlbumDetail } from '@/mock'
import { formatTime } from '@/utils'
import type { Album, Song } from '@/types'

const route = useRoute()
const router = useRouter()
const playerStore = usePlayerStore()
const playlistStore = usePlaylistStore()

const album = ref<Album | null>(null)

onMounted(async () => {
  const id = route.params.id as string
  album.value = await getAlbumDetail(id)
})

function goToArtist(artistId: string) {
  router.push(`/artist/${artistId}`)
}

function playAll() {
  if (album.value?.songs.length) {
    playerStore.addMultipleToPlaylist(album.value.songs)
    playerStore.setCurrentSong(album.value.songs[0], 0)
  }
}

function collectAll() {
  if (album.value?.songs.length) {
    album.value.songs.forEach(song => playlistStore.addToFavorites(song))
  }
}

function playSong(song: Song, index: number) {
  if (album.value) {
    playerStore.addMultipleToPlaylist(album.value.songs)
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
.album-page {
  padding-bottom: 20px;
}

.album-header {
  display: flex;
  gap: 30px;
  margin-bottom: 30px;
  padding-bottom: 30px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.cover-wrap {
  flex-shrink: 0;

  .album-cover {
    width: 250px;
    height: 250px;
    border-radius: 12px;
    object-fit: cover;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
  }
}

.album-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 12px;

  .album-tag {
    display: inline-flex;
    align-items: center;
    padding: 4px 12px;
    background: rgba(100, 200, 255, 0.2);
    border-radius: 4px;
    font-size: 12px;
    color: #64c8ff;
    width: fit-content;
  }

  .album-name {
    font-size: 28px;
    font-weight: 700;
    color: #fff;
    line-height: 1.3;
  }

  .album-meta {
    display: flex;
    gap: 20px;
    font-size: 14px;
    color: rgba(255, 255, 255, 0.6);

    .artist {
      color: #ec4141;
      cursor: pointer;

      &:hover {
        text-decoration: underline;
      }
    }
  }

  .album-desc {
    font-size: 14px;
    color: rgba(255, 255, 255, 0.5);
    line-height: 1.6;
  }

  .album-actions {
    display: flex;
    gap: 15px;
    margin-top: 10px;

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

.song-list-section {
  background: rgba(255, 255, 255, 0.03);
  border-radius: 12px;
  overflow: hidden;
}

.list-header {
  display: flex;
  padding: 12px 20px;
  background: rgba(255, 255, 255, 0.05);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  font-size: 13px;
  color: rgba(255, 255, 255, 0.5);

  .header-col {
    &.index-col {
      width: 50px;
      text-align: center;
    }
    &.title-col {
      flex: 1;
    }
    &.duration-col {
      width: 80px;
      text-align: center;
    }
  }
}

.song-list {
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

    .song-col {
      font-size: 14px;
      color: rgba(255, 255, 255, 0.7);

      &.index-col {
        width: 50px;
        text-align: center;
        color: rgba(255, 255, 255, 0.4);

        .playing-icon {
          color: #ec4141;
          animation: pulse 1s ease-in-out infinite;
        }
      }
      &.title-col {
        flex: 1;
        min-width: 0;

        .song-name {
          color: rgba(255, 255, 255, 0.9);
        }
      }
      &.duration-col {
        width: 80px;
        text-align: center;
        font-size: 13px;
        color: rgba(255, 255, 255, 0.5);
      }
    }

    .song-actions {
      display: flex;
      gap: 5px;
      opacity: 0;
      transition: opacity 0.3s ease;
      margin-left: 10px;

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
  .album-header {
    flex-direction: column;
    text-align: center;
  }

  .cover-wrap {
    display: flex;
    justify-content: center;

    .album-cover {
      width: 200px;
      height: 200px;
    }
  }

  .album-actions {
    justify-content: center;
  }
}
</style>
