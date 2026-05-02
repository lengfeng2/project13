<template>
  <div class="fm-page">
    <div class="fm-header">
      <h1 class="page-title">私人FM</h1>
      <p class="page-desc">根据你的口味，为你推荐喜欢的音乐</p>
    </div>

    <div class="fm-player" v-if="playerStore.currentSong">
      <div class="cover-container">
        <div class="cover-wrapper" :class="{ rotating: playerStore.isPlaying }">
          <img :src="playerStore.currentCover" :alt="playerStore.currentSongName" class="album-cover" />
        </div>
        <div class="cover-ring"></div>
      </div>

      <div class="song-info">
        <h2 class="song-name">{{ playerStore.currentSongName }}</h2>
        <p class="song-artist">{{ playerStore.currentArtist }}</p>
      </div>

      <div class="progress-section">
        <div class="progress-bar" @click="handleProgressClick">
          <div 
            class="progress-fill"
            :style="{ width: progressPercent + '%' }"
          ></div>
          <div 
            class="progress-thumb"
            :style="{ left: progressPercent + '%' }"
          ></div>
        </div>
        <div class="time-info">
          <span>{{ formatTime(playerStore.currentTime) }}</span>
          <span>{{ formatTime(playerStore.duration) }}</span>
        </div>
      </div>

      <div class="fm-controls">
        <button class="control-btn nav-btn" @click="playerStore.prev">
          <svg viewBox="0 0 24 24" width="24" height="24">
            <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/>
          </svg>
        </button>

        <button class="control-btn dislike" @click="handleDislike">
          <svg viewBox="0 0 24 24" width="24" height="24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 11H7v-2h10v2z"/>
          </svg>
          不喜欢
        </button>
        
        <button class="control-btn play" @click="playerStore.togglePlay" :disabled="!playerStore.hasSong">
          <svg v-if="!playerStore.isPlaying" viewBox="0 0 24 24" width="36" height="36">
            <path d="M8 5v14l11-7z"/>
          </svg>
          <svg v-else viewBox="0 0 24 24" width="36" height="36">
            <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
          </svg>
        </button>

        <button class="control-btn like" @click="handleLike">
          <svg :class="{ liked: isLiked }" viewBox="0 0 24 24" width="24" height="24">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
          喜欢
        </button>

        <button class="control-btn nav-btn" @click="playerStore.next">
          <svg viewBox="0 0 24 24" width="24" height="24">
            <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/>
          </svg>
        </button>
      </div>

      <button class="next-btn" @click="getNextSong">
        换一首
      </button>
    </div>

    <div v-else class="loading">
      加载中...
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { usePlayerStore, usePlaylistStore } from '@/store'
import { getFMNext } from '@/mock'
import { formatTime } from '@/utils'

const playerStore = usePlayerStore()
const playlistStore = usePlaylistStore()

const isLiked = computed(() => {
  if (!playerStore.currentSong) return false
  return playlistStore.isFavorite(playerStore.currentSong.id)
})

const progressPercent = computed(() => {
  if (playerStore.duration > 0) {
    return (playerStore.currentTime / playerStore.duration) * 100
  }
  return 0
})

async function getNextSong() {
  const song = await getFMNext()
  playerStore.addToPlaylist(song)
  playerStore.setCurrentSong(song, playerStore.playlistLength - 1)
}

function handleLike() {
  if (playerStore.currentSong) {
    playlistStore.toggleFavorite(playerStore.currentSong)
  }
}

function handleDislike() {
  getNextSong()
}

function handleProgressClick(event: MouseEvent) {
  if (!playerStore.duration) return
  const target = event.currentTarget as HTMLElement
  const rect = target.getBoundingClientRect()
  const percent = (event.clientX - rect.left) / rect.width
  playerStore.setCurrentTime(percent * playerStore.duration)
}

onMounted(async () => {
  await getNextSong()
})
</script>

<style lang="scss" scoped>
.fm-page {
  padding-bottom: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.fm-header {
  text-align: center;
  margin-bottom: 40px;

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

.fm-player {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.cover-container {
  position: relative;
  margin-bottom: 40px;
}

.cover-wrapper {
  width: 280px;
  height: 280px;
  border-radius: 50%;
  overflow: hidden;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);

  &.rotating {
    animation: rotate 20s linear infinite;
  }

  .album-cover {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.cover-ring {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: linear-gradient(135deg, #1a1a2e, #16213e);
  border: 3px solid rgba(255, 255, 255, 0.1);
  box-shadow: inset 0 4px 10px rgba(0, 0, 0, 0.3);
}

@keyframes rotate {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.song-info {
  text-align: center;
  margin-bottom: 30px;

  .song-name {
    font-size: 24px;
    font-weight: 700;
    color: #fff;
    margin-bottom: 8px;
  }

  .song-artist {
    font-size: 16px;
    color: rgba(255, 255, 255, 0.7);
  }
}

.progress-section {
  width: 300px;
  margin-bottom: 30px;

  .progress-bar {
    height: 6px;
    background: rgba(255, 255, 255, 0.2);
    border-radius: 3px;
    position: relative;
    cursor: pointer;
    margin-bottom: 10px;

    &:hover {
      height: 8px;

      .progress-thumb {
        opacity: 1;
      }
    }

    .progress-fill {
      height: 100%;
      background: linear-gradient(90deg, #ec4141, #ff6b6b);
      border-radius: 3px;
      transition: width 0.1s linear;
    }

    .progress-thumb {
      position: absolute;
      top: 50%;
      transform: translate(-50%, -50%);
      width: 14px;
      height: 14px;
      border-radius: 50%;
      background: #fff;
      opacity: 0;
      transition: opacity 0.3s ease;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
    }
  }

  .time-info {
    display: flex;
    justify-content: space-between;
    font-size: 12px;
    color: rgba(255, 255, 255, 0.5);
  }
}

.fm-controls {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  margin-bottom: 30px;

  .control-btn {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    font-size: 12px;
    color: rgba(255, 255, 255, 0.6);
    transition: all 0.3s ease;

    svg {
      fill: rgba(255, 255, 255, 0.6);
      transition: all 0.3s ease;

      &.liked {
        fill: #ec4141;
      }
    }

    &:hover {
      color: #fff;

      svg {
        fill: #fff;
      }
    }

    &.nav-btn {
      padding: 8px;
    }

    &.play {
      width: 70px;
      height: 70px;
      border-radius: 50%;
      background: linear-gradient(135deg, #ec4141, #ff6b6b);
      box-shadow: 0 8px 30px rgba(236, 65, 65, 0.5);
      flex-direction: row;
      justify-content: center;
      transition: all 0.3s ease;

      svg {
        fill: #fff;
      }

      &:hover {
        transform: scale(1.05);
        box-shadow: 0 10px 40px rgba(236, 65, 65, 0.6);
      }

      &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
        transform: none;
      }
    }
  }
}

.next-btn {
  padding: 12px 40px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 25px;
  font-size: 14px;
  color: rgba(255, 255, 255, 0.8);
  transition: all 0.3s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.15);
    color: #fff;
  }
}

.loading {
  text-align: center;
  padding: 60px;
  font-size: 16px;
  color: rgba(255, 255, 255, 0.5);
}

@media (max-width: 768px) {
  .cover-wrapper {
    width: 220px;
    height: 220px;
  }

  .cover-ring {
    width: 60px;
    height: 60px;
  }

  .song-info {
    .song-name {
      font-size: 20px;
    }
  }

  .progress-section {
    width: 260px;
  }

  .fm-controls {
    gap: 15px;

    .control-btn.play {
      width: 60px;
      height: 60px;
    }
  }
}
</style>
