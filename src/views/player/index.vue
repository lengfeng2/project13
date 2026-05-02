<template>
  <div class="player-page">
    <div class="player-background" :style="backgroundStyle"></div>
    
    <div class="player-content">
      <div class="album-section">
        <div class="cover-container">
          <div class="cover-wrapper" :class="{ rotating: playerStore.isPlaying }">
            <img 
              v-if="playerStore.currentCover" 
              :src="playerStore.currentCover" 
              :alt="playerStore.currentSongName" 
              class="album-cover" 
            />
            <div v-else class="cover-placeholder">♪</div>
          </div>
          <div class="cover-ring"></div>
        </div>
      </div>

      <div class="info-section">
        <div class="song-info">
          <h1 class="song-name">{{ playerStore.currentSongName }}</h1>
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

        <div class="controls-section">
          <button class="control-btn mode-btn" @click="playerStore.togglePlayMode">
            <span v-if="playerStore.playMode === 'sequence'" title="顺序播放">🔁</span>
            <span v-else-if="playerStore.playMode === 'random'" title="随机播放">🔀</span>
            <span v-else title="单曲循环">🔂</span>
          </button>
          
          <button class="control-btn nav-btn" @click="playerStore.prev">
            <svg viewBox="0 0 24 24" width="28" height="28">
              <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/>
            </svg>
          </button>

          <button class="control-btn play-btn" @click="playerStore.togglePlay" :disabled="!playerStore.hasSong">
            <svg v-if="playerStore.isPlaying" viewBox="0 0 24 24" width="36" height="36">
              <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
            </svg>
            <svg v-else viewBox="0 0 24 24" width="36" height="36">
              <path d="M8 5v14l11-7z"/>
            </svg>
          </button>

          <button class="control-btn nav-btn" @click="playerStore.next">
            <svg viewBox="0 0 24 24" width="28" height="28">
              <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/>
            </svg>
          </button>

          <button class="control-btn" @click="showPlaylist = !showPlaylist">
            <svg viewBox="0 0 24 24" width="24" height="24">
              <path d="M15 6H3v2h12V6zm0 4H3v2h12v-2zM3 16h8v-2H3v2zM17 6v8.18c-.31-.11-.65-.18-1-.18-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3V8h3V6h-5z"/>
            </svg>
          </button>
        </div>

        <div class="volume-section">
          <button class="control-btn" @click="playerStore.toggleMute">
            <svg v-if="playerStore.isMuted || playerStore.volume === 0" viewBox="0 0 24 24" width="20" height="20">
              <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>
            </svg>
            <svg v-else-if="playerStore.volume < 0.5" viewBox="0 0 24 24" width="20" height="20">
              <path d="M18.5 12c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM5 9v6h4l5 5V4L9 9H5z"/>
            </svg>
            <svg v-else viewBox="0 0 24 24" width="20" height="20">
              <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
            </svg>
          </button>
          <div class="volume-bar" @click="handleVolumeClick">
            <div 
              class="volume-fill"
              :style="{ width: (playerStore.isMuted ? 0 : playerStore.volume * 100) + '%' }"
            ></div>
            <div 
              class="volume-thumb"
              :style="{ left: (playerStore.isMuted ? 0 : playerStore.volume * 100) + '%' }"
            ></div>
          </div>
        </div>
      </div>
    </div>

    <LyricPanel v-if="playerStore.showLyric && playerStore.hasSong" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { usePlayerStore } from '@/store'
import { formatTime } from '@/utils'
import LyricPanel from '@/components/LyricPanel/index.vue'

const playerStore = usePlayerStore()
const showPlaylist = ref(false)

const backgroundStyle = computed(() => {
  const cover = playerStore.currentCover
  if (cover) {
    return {
      backgroundImage: `url(${cover})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      filter: 'blur(30px) brightness(0.4)'
    }
  }
  return {
    background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)'
  }
})

const progressPercent = computed(() => {
  if (playerStore.duration > 0) {
    return (playerStore.currentTime / playerStore.duration) * 100
  }
  return 0
})

function handleProgressClick(event: MouseEvent) {
  if (!playerStore.duration) return
  const target = event.currentTarget as HTMLElement
  const rect = target.getBoundingClientRect()
  const percent = (event.clientX - rect.left) / rect.width
  playerStore.setCurrentTime(percent * playerStore.duration)
}

function handleVolumeClick(event: MouseEvent) {
  const target = event.currentTarget as HTMLElement
  const rect = target.getBoundingClientRect()
  const percent = (event.clientX - rect.left) / rect.width
  playerStore.setVolume(Math.max(0, Math.min(1, percent)))
}
</script>

<style lang="scss" scoped>
.player-page {
  position: relative;
  width: 100%;
  height: 100vh;
  overflow: hidden;
}

.player-background {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 0;
}

.player-content {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding: 40px;
  gap: 40px;
}

.album-section {
  .cover-container {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .cover-wrapper {
    width: 280px;
    height: 280px;
    border-radius: 50%;
    overflow: hidden;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
    position: relative;
    z-index: 2;

    &.rotating {
      animation: rotate 20s linear infinite;
    }

    .album-cover {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .cover-placeholder {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(255, 255, 255, 0.1);
      font-size: 80px;
      color: rgba(255, 255, 255, 0.3);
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
    z-index: 3;
  }
}

@keyframes rotate {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.info-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 30px;
  max-width: 500px;
  width: 100%;
}

.song-info {
  text-align: center;

  .song-name {
    font-size: 28px;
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
  width: 100%;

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

.controls-section {
  display: flex;
  align-items: center;
  gap: 20px;

  .control-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease;

    svg {
      fill: rgba(255, 255, 255, 0.7);
      transition: fill 0.3s ease;
    }

    &:hover svg {
      fill: #fff;
    }

    &.play-btn {
      width: 70px;
      height: 70px;
      border-radius: 50%;
      background: linear-gradient(135deg, #ec4141, #ff6b6b);
      box-shadow: 0 8px 30px rgba(236, 65, 65, 0.5);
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

    &.nav-btn {
      width: 50px;
      height: 50px;
    }

    &.mode-btn {
      width: 40px;
      height: 40px;
      font-size: 20px;
    }
  }
}

.volume-section {
  display: flex;
  align-items: center;
  gap: 12px;

  .volume-bar {
    width: 100px;
    height: 4px;
    background: rgba(255, 255, 255, 0.2);
    border-radius: 2px;
    position: relative;
    cursor: pointer;

    &:hover {
      height: 6px;

      .volume-thumb {
        opacity: 1;
      }
    }

    .volume-fill {
      height: 100%;
      background: #fff;
      border-radius: 2px;
    }

    .volume-thumb {
      position: absolute;
      top: 50%;
      transform: translate(-50%, -50%);
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: #fff;
      opacity: 0;
      transition: opacity 0.3s ease;
    }
  }
}

@media (max-width: 768px) {
  .player-content {
    padding: 20px;
    gap: 30px;
  }

  .album-section {
    .cover-wrapper {
      width: 220px;
      height: 220px;
    }

    .cover-ring {
      width: 60px;
      height: 60px;
    }
  }

  .song-info {
    .song-name {
      font-size: 22px;
    }

    .song-artist {
      font-size: 14px;
    }
  }

  .controls-section {
    gap: 15px;

    .control-btn.play-btn {
      width: 60px;
      height: 60px;
    }

    .control-btn.nav-btn {
      width: 40px;
      height: 40px;
    }
  }
}
</style>
