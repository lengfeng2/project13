<template>
  <div class="lyric-panel">
    <div class="lyric-header">
      <div class="lyric-song-info">
        <span class="lyric-song-name">{{ playerStore.currentSongName }}</span>
        <span class="lyric-song-artist">- {{ playerStore.currentArtist }}</span>
      </div>
      <button class="lyric-close" @click="playerStore.toggleShowLyric">✕</button>
    </div>
    <div class="lyric-content" ref="lyricContainerRef">
      <div 
        class="lyric-item"
        :class="{ active: index === playerStore.currentLyricIndex }"
        v-for="(line, index) in playerStore.lyrics"
        :key="index"
        ref="lyricItemRefs"
      >
        {{ line.text }}
      </div>
      <div v-if="playerStore.lyrics.length === 0" class="lyric-empty">
        暂无歌词
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { usePlayerStore } from '@/store'

const playerStore = usePlayerStore()
const lyricContainerRef = ref<HTMLElement | null>(null)
const lyricItemRefs = ref<HTMLElement[]>([])

watch(
  () => playerStore.currentLyricIndex,
  (newIndex) => {
    const items = lyricItemRefs.value
    if (items && items[newIndex] && lyricContainerRef.value) {
      const item = items[newIndex]
      const container = lyricContainerRef.value
      
      const itemTop = item.offsetTop - container.offsetHeight / 2 + item.offsetHeight / 2
      container.scrollTo({
        top: itemTop,
        behavior: 'smooth'
      })
    }
  }
)
</script>

<style lang="scss" scoped>
.lyric-panel {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 80px;
  background: linear-gradient(180deg, rgba(15, 23, 42, 0.95) 0%, rgba(30, 41, 59, 0.98) 100%);
  backdrop-filter: blur(20px);
  z-index: 999;
  display: flex;
  flex-direction: column;
}

.lyric-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 40px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);

  .lyric-song-info {
    .lyric-song-name {
      font-size: 20px;
      font-weight: 600;
      color: #fff;
    }

    .lyric-song-artist {
      font-size: 14px;
      color: rgba(255, 255, 255, 0.6);
      margin-left: 8px;
    }
  }

  .lyric-close {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.1);
    font-size: 18px;
    color: rgba(255, 255, 255, 0.7);
    transition: all 0.3s ease;

    &:hover {
      background: rgba(236, 65, 65, 0.2);
      color: #ec4141;
    }
  }
}

.lyric-content {
  flex: 1;
  overflow-y: auto;
  padding: 40px;
  text-align: center;

  .lyric-item {
    font-size: 18px;
    color: rgba(255, 255, 255, 0.4);
    line-height: 2.5;
    transition: all 0.3s ease;
    cursor: pointer;

    &:hover {
      color: rgba(255, 255, 255, 0.7);
    }

    &.active {
      font-size: 24px;
      font-weight: 600;
      color: #ec4141;
      text-shadow: 0 2px 20px rgba(236, 65, 65, 0.5);
    }
  }

  .lyric-empty {
    padding: 100px;
    font-size: 16px;
    color: rgba(255, 255, 255, 0.4);
  }
}
</style>
