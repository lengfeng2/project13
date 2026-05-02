<template>
  <div class="player-bar">
    <div class="song-info">
      <img 
        v-if="playerStore.currentCover" 
        :src="playerStore.currentCover" 
        class="song-cover"
        :class="{ rotating: playerStore.isPlaying }"
      />
      <div v-else class="song-cover-placeholder">♪</div>
      
      <div class="song-detail" v-if="playerStore.hasSong">
        <div class="song-name">{{ playerStore.currentSongName }}</div>
        <div class="song-artist">{{ playerStore.currentArtist }}</div>
      </div>
      <div v-else class="song-detail">
        <div class="song-name">暂无播放</div>
        <div class="song-artist">选择一首歌曲开始吧</div>
      </div>

      <div class="song-actions" v-if="playerStore.hasSong">
        <button 
          class="action-btn"
          :class="{ liked: playlistStore.isFavorite(playerStore.currentSong?.id || '') }"
          @click="handleLike"
        >
          <svg viewBox="0 0 24 24" width="18" height="18">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
        </button>
      </div>
    </div>

    <div class="player-controls">
      <div class="control-btns">
        <button class="control-btn mode-btn" @click="playerStore.togglePlayMode">
          <span v-if="playerStore.playMode === 'sequence'">🔁</span>
          <span v-else-if="playerStore.playMode === 'random'">🔀</span>
          <span v-else>🔂</span>
        </button>
        <button class="control-btn" @click="playerStore.prev">
          <svg viewBox="0 0 24 24" width="24" height="24">
            <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/>
          </svg>
        </button>
        <button class="control-btn play-btn" @click="playerStore.togglePlay" :disabled="!playerStore.hasSong">
          <svg v-if="playerStore.isPlaying" viewBox="0 0 24 24" width="32" height="32">
            <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
          </svg>
          <svg v-else viewBox="0 0 24 24" width="32" height="32">
            <path d="M8 5v14l11-7z"/>
          </svg>
        </button>
        <button class="control-btn" @click="playerStore.next">
          <svg viewBox="0 0 24 24" width="24" height="24">
            <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/>
          </svg>
        </button>
        <button class="control-btn" @click="showPlaylist = !showPlaylist">
          <svg viewBox="0 0 24 24" width="24" height="24">
            <path d="M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z"/>
          </svg>
        </button>
      </div>

      <div class="progress-bar">
        <span class="time-text">{{ formatTime(playerStore.currentTime) }}</span>
        <div class="progress-wrap" @click="handleProgressClick">
          <div 
            class="progress-fill"
            :style="{ width: progressPercent + '%' }"
          ></div>
          <div 
            class="progress-thumb"
            :style="{ left: progressPercent + '%' }"
          ></div>
        </div>
        <span class="time-text">{{ formatTime(playerStore.duration) }}</span>
      </div>
    </div>

    <div class="volume-controls">
      <button class="volume-btn" @click="playerStore.toggleMute">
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
      <div class="volume-wrap" @click="handleVolumeClick">
        <div 
          class="volume-fill"
          :style="{ width: (playerStore.isMuted ? 0 : playerStore.volume * 100) + '%' }"
        ></div>
        <div 
          class="volume-thumb"
          :style="{ left: (playerStore.isMuted ? 0 : playerStore.volume * 100) + '%' }"
        ></div>
      </div>
      
      <button class="control-btn lyric-btn" @click="playerStore.toggleShowLyric">
        <span :class="{ active: playerStore.showLyric }">词</span>
      </button>
    </div>

    <div class="playlist-panel" v-show="showPlaylist">
      <div class="playlist-header">
        <span class="playlist-title">播放列表 ({{ playerStore.playlistLength }})</span>
        <button class="clear-btn" @click="playerStore.clearPlaylist">清空</button>
      </div>
      <div class="playlist-content">
        <div 
          v-for="(song, index) in playerStore.playlist" 
          :key="song.id"
          class="playlist-item"
          :class="{ active: index === playerStore.currentIndex }"
          @click="playerStore.playAtIndex(index)"
        >
          <div class="item-index">
            <span v-if="index !== playerStore.currentIndex">{{ index + 1 }}</span>
            <span v-else class="playing-icon">♪</span>
          </div>
          <div class="item-info">
            <div class="item-name text-ellipsis">{{ song.name }}</div>
            <div class="item-artist text-ellipsis">{{ song.artist }}</div>
          </div>
          <button 
            class="item-delete"
            @click.stop="playerStore.removeFromPlaylist(index)"
          >
            ✕
          </button>
        </div>
        <div v-if="playerStore.playlistLength === 0" class="empty-text">
          播放列表为空
        </div>
      </div>
    </div>

    <LyricPanel v-if="playerStore.showLyric && playerStore.hasSong" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { usePlayerStore, usePlaylistStore } from '@/store'
import { formatTime } from '@/utils'
import LyricPanel from '../LyricPanel/index.vue'
import type { Song } from '@/types'
import { getLyrics } from '@/mock'

const playerStore = usePlayerStore()
const playlistStore = usePlaylistStore()
const showPlaylist = ref(false)

const audioRef = ref<HTMLAudioElement | null>(null)
const mockPlayInterval = ref<number | null>(null)
const isAudioWorking = ref(false)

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
  const newTime = percent * playerStore.duration
  playerStore.setCurrentTime(newTime)
  if (audioRef.value && isAudioWorking.value) {
    audioRef.value.currentTime = newTime
  }
}

function handleVolumeClick(event: MouseEvent) {
  const target = event.currentTarget as HTMLElement
  const rect = target.getBoundingClientRect()
  const percent = (event.clientX - rect.left) / rect.width
  playerStore.setVolume(Math.max(0, Math.min(1, percent)))
  if (audioRef.value) {
    audioRef.value.volume = playerStore.volume
  }
}

function handleLike() {
  if (playerStore.currentSong) {
    playlistStore.toggleFavorite(playerStore.currentSong as Song)
  }
}

function startMockPlay() {
  if (mockPlayInterval.value) {
    clearInterval(mockPlayInterval.value)
  }
  
  mockPlayInterval.value = window.setInterval(() => {
    if (playerStore.isPlaying && playerStore.duration > 0) {
      const newTime = playerStore.currentTime + 1
      if (newTime >= playerStore.duration) {
        playerStore.next()
      } else {
        playerStore.setCurrentTime(newTime)
        playerStore.updateCurrentLyricIndex(newTime)
      }
    }
  }, 1000)
}

function stopMockPlay() {
  if (mockPlayInterval.value) {
    clearInterval(mockPlayInterval.value)
    mockPlayInterval.value = null
  }
}

function initAudio() {
  audioRef.value = new Audio()
  audioRef.value.volume = playerStore.volume

  audioRef.value.addEventListener('timeupdate', () => {
    if (audioRef.value) {
      isAudioWorking.value = true
      stopMockPlay()
      playerStore.setCurrentTime(audioRef.value.currentTime)
      playerStore.updateCurrentLyricIndex(audioRef.value.currentTime)
    }
  })

  audioRef.value.addEventListener('loadedmetadata', () => {
    if (audioRef.value) {
      isAudioWorking.value = true
      stopMockPlay()
      playerStore.setDuration(audioRef.value.duration)
    }
  })

  audioRef.value.addEventListener('ended', () => {
    isAudioWorking.value = true
    playerStore.next()
  })

  audioRef.value.addEventListener('error', () => {
    console.log('Audio play error, using mock playback')
    isAudioWorking.value = false
    startMockPlay()
  })

  startMockPlay()
}

async function loadSong(song: Song) {
  if (song.lyricUrl || song.id) {
    const lyrics = await getLyrics(song.id)
    playerStore.setLyrics(lyrics)
  }

  if (song.duration) {
    playerStore.setDuration(song.duration)
  }
  
  if (audioRef.value) {
    audioRef.value.src = song.url
    audioRef.value.load()
    if (playerStore.isPlaying) {
      audioRef.value.play().catch(() => {
        isAudioWorking.value = false
        startMockPlay()
      })
    }
  }
}

function handleShortcuts(event: KeyboardEvent) {
  if (event.target instanceof HTMLInputElement) return

  switch (event.code) {
    case 'Space':
      event.preventDefault()
      playerStore.togglePlay()
      break
    case 'ArrowRight':
      if (event.ctrlKey) {
        playerStore.next()
      }
      break
    case 'ArrowLeft':
      if (event.ctrlKey) {
        playerStore.prev()
      }
      break
    case 'ArrowUp':
      if (event.ctrlKey) {
        playerStore.setVolume(Math.min(1, playerStore.volume + 0.1))
      }
      break
    case 'ArrowDown':
      if (event.ctrlKey) {
        playerStore.setVolume(Math.max(0, playerStore.volume - 0.1))
      }
      break
    case 'KeyM':
      if (event.ctrlKey) {
        playerStore.toggleMute()
      }
      break
  }
}

watch(
  () => playerStore.currentSong,
  (newSong) => {
    if (newSong) {
      loadSong(newSong)
    }
  }
)

watch(
  () => playerStore.isPlaying,
  (newIsPlaying) => {
    if (audioRef.value && isAudioWorking.value) {
      if (newIsPlaying) {
        audioRef.value.play().catch(() => {
          isAudioWorking.value = false
          startMockPlay()
        })
      } else {
        audioRef.value.pause()
      }
    }
  }
)

watch(
  () => playerStore.volume,
  (newVolume) => {
    if (audioRef.value) {
      audioRef.value.volume = newVolume
    }
  }
)

watch(
  () => playerStore.currentTime,
  (newTime) => {
    if (audioRef.value && isAudioWorking.value) {
      const diff = Math.abs(audioRef.value.currentTime - newTime)
      if (diff > 1) {
        audioRef.value.currentTime = newTime
      }
    }
  }
)

onMounted(() => {
  initAudio()
  window.addEventListener('keydown', handleShortcuts)
  
  if (playerStore.currentSong) {
    loadSong(playerStore.currentSong)
  }
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleShortcuts)
  stopMockPlay()
  if (audioRef.value) {
    audioRef.value.pause()
    audioRef.value = null
  }
})
</script>

<style lang="scss" scoped>
.player-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 80px;
  background: linear-gradient(180deg, rgba(30, 30, 50, 0.95) 0%, rgba(20, 20, 40, 0.98) 100%);
  backdrop-filter: blur(20px);
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  align-items: center;
  padding: 0 20px;
  z-index: 1000;
}

.song-info {
  width: 280px;
  display: flex;
  align-items: center;
  gap: 12px;

  .song-cover {
    width: 50px;
    height: 50px;
    border-radius: 8px;
    object-fit: cover;

    &.rotating {
      animation: rotate 10s linear infinite;
    }
  }

  .song-cover-placeholder {
    width: 50px;
    height: 50px;
    border-radius: 8px;
    background: rgba(255, 255, 255, 0.1);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
  }

  .song-detail {
    flex: 1;
    min-width: 0;

    .song-name {
      font-size: 14px;
      color: #fff;
      margin-bottom: 4px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .song-artist {
      font-size: 12px;
      color: rgba(255, 255, 255, 0.6);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  }

  .song-actions {
    .action-btn {
      padding: 4px;

      svg {
        fill: rgba(255, 255, 255, 0.5);
        transition: all 0.3s ease;
      }

      &:hover svg {
        fill: rgba(255, 255, 255, 0.8);
      }

      &.liked svg {
        fill: #ec4141;
      }
    }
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

.player-controls {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;

  .control-btns {
    display: flex;
    align-items: center;
    gap: 16px;

    .control-btn {
      width: 32px;
      height: 32px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.3s ease;

      svg {
        fill: rgba(255, 255, 255, 0.7);
        transition: all 0.3s ease;
      }

      &:hover svg {
        fill: #fff;
      }

      &.play-btn {
        width: 48px;
        height: 48px;
        border-radius: 50%;
        background: linear-gradient(135deg, #ec4141, #ff6b6b);
        box-shadow: 0 4px 15px rgba(236, 65, 65, 0.4);

        svg {
          fill: #fff;
        }

        &:hover {
          transform: scale(1.05);
        }

        &:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
      }
    }
  }

  .progress-bar {
    display: flex;
    align-items: center;
    gap: 12px;
    width: 100%;
    max-width: 600px;

    .time-text {
      width: 45px;
      font-size: 12px;
      color: rgba(255, 255, 255, 0.6);
      text-align: center;
    }

    .progress-wrap {
      flex: 1;
      height: 4px;
      background: rgba(255, 255, 255, 0.2);
      border-radius: 2px;
      position: relative;
      cursor: pointer;

      &:hover {
        height: 6px;

        .progress-thumb {
          opacity: 1;
        }
      }

      .progress-fill {
        height: 100%;
        background: linear-gradient(90deg, #ec4141, #ff6b6b);
        border-radius: 2px;
        transition: width 0.1s linear;
      }

      .progress-thumb {
        position: absolute;
        top: 50%;
        transform: translate(-50%, -50%);
        width: 12px;
        height: 12px;
        border-radius: 50%;
        background: #fff;
        opacity: 0;
        transition: opacity 0.3s ease;
        box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
      }
    }
  }
}

.volume-controls {
  width: 220px;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 10px;

  .volume-btn {
    padding: 4px;

    svg {
      fill: rgba(255, 255, 255, 0.7);
    }

    &:hover svg {
      fill: #fff;
    }
  }

  .volume-wrap {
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

  .lyric-btn {
    width: 32px;
    height: 32px;
    border-radius: 4px;
    background: rgba(255, 255, 255, 0.1);
    font-size: 14px;
    color: rgba(255, 255, 255, 0.7);
    transition: all 0.3s ease;

    &:hover {
      background: rgba(255, 255, 255, 0.2);
    }

    span.active {
      color: #ec4141;
    }
  }
}

.playlist-panel {
  position: absolute;
  bottom: 100%;
  right: 20px;
  width: 350px;
  max-height: 400px;
  background: rgba(30, 30, 50, 0.98);
  border-radius: 12px 12px 0 0;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-bottom: none;
  display: flex;
  flex-direction: column;

  .playlist-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 15px 20px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);

    .playlist-title {
      font-size: 14px;
      font-weight: 600;
      color: #fff;
    }

    .clear-btn {
      font-size: 12px;
      color: rgba(255, 255, 255, 0.6);
      padding: 4px 8px;
      border-radius: 4px;
      transition: all 0.3s ease;

      &:hover {
        color: #ec4141;
        background: rgba(236, 65, 65, 0.1);
      }
    }
  }

  .playlist-content {
    flex: 1;
    overflow-y: auto;
    max-height: 340px;

    .playlist-item {
      display: flex;
      align-items: center;
      padding: 10px 20px;
      cursor: pointer;
      transition: all 0.3s ease;

      &:hover {
        background: rgba(255, 255, 255, 0.05);
      }

      &.active {
        background: rgba(236, 65, 65, 0.1);

        .item-name,
        .item-artist {
          color: #ec4141;
        }
      }

      .item-index {
        width: 30px;
        font-size: 12px;
        color: rgba(255, 255, 255, 0.4);

        .playing-icon {
          color: #ec4141;
          animation: pulse 1s ease-in-out infinite;
        }
      }

      .item-info {
        flex: 1;
        min-width: 0;
        margin-right: 10px;

        .item-name {
          font-size: 13px;
          color: rgba(255, 255, 255, 0.9);
        }

        .item-artist {
          font-size: 12px;
          color: rgba(255, 255, 255, 0.5);
          margin-top: 2px;
        }
      }

      .item-delete {
        width: 24px;
        height: 24px;
        font-size: 12px;
        color: rgba(255, 255, 255, 0.4);
        opacity: 0;
        transition: all 0.3s ease;
        border-radius: 4px;

        &:hover {
          color: #ec4141;
          background: rgba(236, 65, 65, 0.1);
        }
      }

      &:hover .item-delete {
        opacity: 1;
      }
    }

    .empty-text {
      padding: 40px;
      text-align: center;
      color: rgba(255, 255, 255, 0.4);
      font-size: 14px;
    }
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
</style>
