<template>
  <div class="favorite-page">
    <div class="page-header">
      <h1 class="page-title">我喜欢的音乐</h1>
      <p class="page-desc">{{ playlistStore.favoriteSongs.length }} 首歌曲</p>
    </div>

    <div class="song-list-section" v-if="playlistStore.favoriteSongs.length > 0">
      <div class="list-header">
        <div class="header-col index-col">#</div>
        <div class="header-col title-col">标题</div>
        <div class="header-col artist-col">歌手</div>
        <div class="header-col album-col">专辑</div>
        <div class="header-col duration-col">时长</div>
      </div>
      <div class="song-list">
        <div 
          v-for="(song, index) in playlistStore.favoriteSongs" 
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
          <div class="song-col album-col">
            <span class="text-ellipsis">{{ song.album }}</span>
          </div>
          <div class="song-col duration-col">
            {{ formatTime(song.duration) }}
          </div>
          <div class="song-actions">
            <button 
              class="action-btn"
              @click.stop="toggleLike(song)"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" style="fill: #ec4141;">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="empty-state">
      <div class="empty-icon">
        <svg viewBox="0 0 24 24" width="64" height="64">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
      </div>
      <p class="empty-text">还没有喜欢的音乐</p>
      <p class="empty-tip">去发现页面找找喜欢的音乐吧</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { usePlayerStore, usePlaylistStore } from '@/store'
import { formatTime } from '@/utils'
import type { Song } from '@/types'

const playerStore = usePlayerStore()
const playlistStore = usePlaylistStore()

onMounted(() => {
  playlistStore.initFromStorage()
})

function playSong(song: Song, index: number) {
  playerStore.addMultipleToPlaylist(playlistStore.favoriteSongs)
  playerStore.setCurrentSong(song, index)
}

function toggleLike(song: Song) {
  playlistStore.toggleFavorite(song)
}

function isPlayingCurrent(song: Song): boolean {
  return playerStore.currentSong?.id === song.id && playerStore.isPlaying
}
</script>

<style lang="scss" scoped>
.favorite-page {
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
    &.album-col {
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
      &.album-col {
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

        &:hover {
          background: rgba(236, 65, 65, 0.1);
        }
      }
    }

    &:hover .song-actions {
      opacity: 1;
    }
  }
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 100px 20px;

  .empty-icon {
    margin-bottom: 20px;
    opacity: 0.3;

    svg {
      fill: rgba(255, 255, 255, 0.2);
    }
  }

  .empty-text {
    font-size: 18px;
    color: rgba(255, 255, 255, 0.6);
    margin-bottom: 8px;
  }

  .empty-tip {
    font-size: 14px;
    color: rgba(255, 255, 255, 0.4);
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
  .list-header {
    .artist-col,
    .album-col {
      display: none;
    }
  }

  .song-item {
    .artist-col,
    .album-col {
      display: none;
    }

    .song-actions {
      display: none;
    }
  }
}
</style>
