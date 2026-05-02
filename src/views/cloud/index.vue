<template>
  <div class="cloud-page">
    <div class="page-header">
      <h1 class="page-title">云盘音乐</h1>
      <p class="page-desc">管理你的云端音乐收藏</p>
    </div>

    <div class="cloud-storage" v-if="!loading">
      <div class="storage-info">
        <div class="storage-bar">
          <div class="storage-used" :style="{ width: usedPercent + '%' }"></div>
        </div>
        <div class="storage-text">
          <span>已使用 {{ usedSpace }} / {{ totalSpace }}</span>
        </div>
      </div>
    </div>

    <div class="song-list-section" v-if="!loading">
      <div class="list-header">
        <div class="header-col index-col">#</div>
        <div class="header-col title-col">标题</div>
        <div class="header-col artist-col">歌手</div>
        <div class="header-col duration-col">时长</div>
        <div class="header-col size-col">大小</div>
        <div class="header-col upload-col">上传时间</div>
      </div>
      <div class="song-list">
        <div 
          v-for="(song, index) in cloudSongs" 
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
          <div class="song-col artist-col">
            <span class="text-ellipsis">{{ song.artist }}</span>
          </div>
          <div class="song-col duration-col">
            {{ formatTime(song.duration) }}
          </div>
          <div class="song-col size-col">
            {{ getFileSize(song.duration) }}
          </div>
          <div class="song-col upload-col">
            {{ getRandomDate() }}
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
            <button class="action-btn download" @click.stop="downloadSong(song)">
              <svg viewBox="0 0 24 24" width="16" height="16">
                <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>

    <div v-if="loading" class="loading">
      加载中...
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { usePlayerStore, usePlaylistStore } from '@/store'
import { getCloudSongs } from '@/mock'
import { formatTime } from '@/utils'
import type { Song } from '@/types'

const playerStore = usePlayerStore()
const playlistStore = usePlaylistStore()

const loading = ref(true)
const cloudSongs = ref<Song[]>([])

const usedPercent = computed(() => 35)
const usedSpace = computed(() => '3.5 GB')
const totalSpace = computed(() => '10 GB')

onMounted(async () => {
  cloudSongs.value = await getCloudSongs()
  loading.value = false
})

function playSong(song: Song, index: number) {
  playerStore.addMultipleToPlaylist(cloudSongs.value)
  playerStore.setCurrentSong(song, index)
}

function toggleLike(song: Song) {
  playlistStore.toggleFavorite(song)
}

function downloadSong(song: Song) {
  alert(`开始下载: ${song.name}`)
}

function isPlayingCurrent(song: Song): boolean {
  return playerStore.currentSong?.id === song.id && playerStore.isPlaying
}

function getFileSize(duration: number): string {
  const size = (duration * 128 * 1024 / 8) / 1024 / 1024
  return size.toFixed(2) + ' MB'
}

function getRandomDate(): string {
  const year = 2024
  const month = Math.floor(Math.random() * 12) + 1
  const day = Math.floor(Math.random() * 28) + 1
  return `${year}-${month.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`
}
</script>

<style lang="scss" scoped>
.cloud-page {
  padding-bottom: 20px;
}

.page-header {
  margin-bottom: 30px;

  .page-title {
    font-size: 28px;
    font-weight: 700;
    color: #fff;
    margin-bottom: 8px;
  }

  .page-desc {
    font-size: 14px;
    color: rgba(255, 255, 255, 0.5);
  }
}

.cloud-storage {
  margin-bottom: 30px;
  padding: 20px;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 12px;
}

.storage-info {
  .storage-bar {
    height: 8px;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 4px;
    overflow: hidden;
    margin-bottom: 10px;

    .storage-used {
      height: 100%;
      background: linear-gradient(90deg, #ec4141, #ff6b6b);
      border-radius: 4px;
      transition: width 0.5s ease;
    }
  }

  .storage-text {
    font-size: 13px;
    color: rgba(255, 255, 255, 0.6);
    text-align: right;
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
      flex: 2;
    }
    &.artist-col {
      flex: 1;
    }
    &.duration-col {
      width: 80px;
      text-align: center;
    }
    &.size-col {
      width: 100px;
      text-align: center;
    }
    &.upload-col {
      width: 120px;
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
        flex: 2;
        min-width: 0;

        .song-name {
          color: rgba(255, 255, 255, 0.9);
        }
      }
      &.artist-col {
        flex: 1;
        min-width: 0;
        font-size: 13px;
        color: rgba(255, 255, 255, 0.5);
      }
      &.duration-col {
        width: 80px;
        text-align: center;
        font-size: 13px;
        color: rgba(255, 255, 255, 0.5);
      }
      &.size-col {
        width: 100px;
        text-align: center;
        font-size: 13px;
        color: rgba(255, 255, 255, 0.5);
      }
      &.upload-col {
        width: 120px;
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
  text-align: center;
  padding: 60px;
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
  .list-header {
    .artist-col,
    .size-col,
    .upload-col {
      display: none;
    }
  }

  .song-item {
    .artist-col,
    .size-col,
    .upload-col {
      display: none;
    }

    .song-actions {
      display: none;
    }
  }
}
</style>
