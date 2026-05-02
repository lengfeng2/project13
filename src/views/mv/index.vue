<template>
  <div class="mv-page" v-if="mv">
    <div class="mv-player">
      <div class="video-container">
        <div class="video-placeholder">
          <img :src="mv.cover" :alt="mv.name" class="mv-cover" />
          <div class="play-overlay" @click="togglePlay">
            <div class="play-btn">
              <svg v-if="!isPlaying" viewBox="0 0 24 24" width="48" height="48">
                <path d="M8 5v14l11-7z"/>
              </svg>
              <svg v-else viewBox="0 0 24 24" width="48" height="48">
                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="mv-info">
      <div class="info-left">
        <h1 class="mv-title">{{ mv.name }}</h1>
        <div class="mv-meta">
          <span class="artist">{{ mv.artist }}</span>
          <span class="play-count">{{ formatCount(mv.playCount) }} 播放</span>
          <span class="publish-time">{{ mv.publishTime }}</span>
        </div>
        <p class="mv-desc" v-if="mv.description">{{ mv.description }}</p>
      </div>
      <div class="info-right">
        <button class="action-btn primary" @click="playMV">
          <svg viewBox="0 0 24 24" width="18" height="18">
            <path d="M8 5v14l11-7z"/>
          </svg>
          播放MV
        </button>
      </div>
    </div>

    <div class="related-section">
      <h2 class="section-title">相关推荐</h2>
      <div class="mv-grid">
        <div 
          v-for="item in relatedMVs" 
          :key="item.id"
          class="mv-card"
          @click="goToMV(item.id)"
        >
          <div class="card-cover">
            <img :src="item.cover" :alt="item.name" />
            <div class="card-duration">{{ formatTime(item.duration) }}</div>
          </div>
          <h3 class="card-name text-ellipsis">{{ item.name }}</h3>
          <p class="card-artist">{{ item.artist }}</p>
        </div>
      </div>
    </div>
  </div>
  <div v-else class="loading">加载中...</div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getMVDetail, mockMVs } from '@/mock'
import { formatCount, formatTime } from '@/utils'
import type { MV } from '@/types'

const route = useRoute()
const router = useRouter()

const mv = ref<MV | null>(null)
const isPlaying = ref(false)
const relatedMVs = ref<MV[]>([])

onMounted(async () => {
  const id = route.params.id as string
  mv.value = await getMVDetail(id)
  relatedMVs.value = mockMVs.filter(m => m.id !== id).slice(0, 4)
})

function goToMV(id: string) {
  router.push(`/mv/${id}`)
}

function togglePlay() {
  isPlaying.value = !isPlaying.value
}

function playMV() {
  isPlaying.value = true
}
</script>

<style lang="scss" scoped>
.mv-page {
  padding-bottom: 20px;
}

.mv-player {
  margin-bottom: 20px;
}

.video-container {
  width: 100%;
  border-radius: 12px;
  overflow: hidden;
  background: #000;
}

.video-placeholder {
  position: relative;
  width: 100%;
  aspect-ratio: 16/9;

  .mv-cover {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .play-overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.4);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.3s ease;

    &:hover {
      background: rgba(0, 0, 0, 0.5);

      .play-btn {
        transform: scale(1.1);
      }
    }
  }

  .play-btn {
    width: 80px;
    height: 80px;
    border-radius: 50%;
    background: linear-gradient(135deg, #ec4141, #ff6b6b);
    display: flex;
    align-items: center;
    justify-content: center;
    transition: transform 0.3s ease;
    box-shadow: 0 8px 30px rgba(236, 65, 65, 0.5);

    svg {
      fill: #fff;
    }
  }
}

.mv-info {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 20px;
  margin-bottom: 40px;
  padding: 20px;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 12px;
}

.info-left {
  flex: 1;

  .mv-title {
    font-size: 24px;
    font-weight: 700;
    color: #fff;
    margin-bottom: 12px;
  }

  .mv-meta {
    display: flex;
    gap: 20px;
    margin-bottom: 16px;
    font-size: 14px;
    color: rgba(255, 255, 255, 0.6);

    .artist {
      color: #ec4141;
    }
  }

  .mv-desc {
    font-size: 14px;
    color: rgba(255, 255, 255, 0.5);
    line-height: 1.6;
  }
}

.info-right {
  .action-btn {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 12px 28px;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 25px;
    font-size: 14px;
    color: rgba(255, 255, 255, 0.9);
    transition: all 0.3s ease;
    white-space: nowrap;

    svg {
      fill: rgba(255, 255, 255, 0.8);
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

.related-section {
  .section-title {
    font-size: 18px;
    font-weight: 600;
    color: #fff;
    margin-bottom: 20px;
  }
}

.mv-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 20px;
}

.mv-card {
  cursor: pointer;
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }

  .card-cover {
    position: relative;
    width: 100%;
    aspect-ratio: 16/9;
    border-radius: 10px;
    overflow: hidden;
    margin-bottom: 10px;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .card-duration {
      position: absolute;
      bottom: 8px;
      right: 8px;
      padding: 2px 8px;
      background: rgba(0, 0, 0, 0.6);
      border-radius: 4px;
      font-size: 12px;
      color: #fff;
    }
  }

  .card-name {
    font-size: 14px;
    color: rgba(255, 255, 255, 0.9);
    margin-bottom: 4px;
  }

  .card-artist {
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

@media (max-width: 768px) {
  .mv-info {
    flex-direction: column;
  }

  .info-left {
    .mv-title {
      font-size: 20px;
    }
  }

  .mv-grid {
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 15px;
  }
}
</style>
