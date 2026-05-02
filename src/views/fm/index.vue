<template>
  <div class="fm-page">
    <div class="fm-header">
      <h1 class="page-title">私人FM</h1>
      <p class="page-desc">根据你的口味，为你推荐喜欢的音乐</p>
    </div>

    <div class="fm-player" v-if="currentSong">
      <div class="cover-container">
        <div class="cover-wrapper" :class="{ rotating: isPlaying }">
          <img :src="currentSong.cover" :alt="currentSong.name" class="album-cover" />
        </div>
        <div class="cover-ring"></div>
      </div>

      <div class="song-info">
        <h2 class="song-name">{{ currentSong.name }}</h2>
        <p class="song-artist">{{ currentSong.artist }}</p>
        <p class="song-album">{{ currentSong.album }}</p>
      </div>

      <div class="fm-controls">
        <button class="control-btn dislike" @click="handleDislike">
          <svg viewBox="0 0 24 24" width="24" height="24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 11H7v-2h10v2z"/>
          </svg>
          不喜欢
        </button>
        
        <button class="control-btn play" @click="togglePlay">
          <svg v-if="!isPlaying" viewBox="0 0 24 24" width="36" height="36">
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
import { ref, computed, onMounted } from 'vue'
import { usePlayerStore, usePlaylistStore } from '@/store'
import { getFMNext } from '@/mock'
import type { Song } from '@/types'

const playerStore = usePlayerStore()
const playlistStore = usePlaylistStore()

const currentSong = ref<Song | null>(null)
const isPlaying = ref(false)

const isLiked = computed(() => {
  if (!currentSong.value) return false
  return playlistStore.isFavorite(currentSong.value.id)
})

onMounted(async () => {
  await getNextSong()
})

async function getNextSong() {
  currentSong.value = await getFMNext()
  isPlaying.value = true
  playerStore.setCurrentSong(currentSong.value)
}

function togglePlay() {
  isPlaying.value = !isPlaying.value
  if (isPlaying.value) {
    playerStore.play()
  } else {
    playerStore.pause()
  }
}

function handleLike() {
  if (currentSong.value) {
    playlistStore.toggleFavorite(currentSong.value)
  }
}

function handleDislike() {
  getNextSong()
}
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
  margin-bottom: 40px;

  .song-name {
    font-size: 24px;
    font-weight: 700;
    color: #fff;
    margin-bottom: 8px;
  }

  .song-artist {
    font-size: 16px;
    color: rgba(255, 255, 255, 0.7);
    margin-bottom: 4px;
  }

  .song-album {
    font-size: 14px;
    color: rgba(255, 255, 255, 0.5);
  }
}

.fm-controls {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 40px;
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

    &.play {
      width: 80px;
      height: 80px;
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

  .fm-controls {
    gap: 30px;

    .control-btn.play {
      width: 70px;
      height: 70px;
    }
  }
}
</style>
