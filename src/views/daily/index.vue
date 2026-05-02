<template>
  <div class="daily-page">
    <div class="page-header">
      <h1 class="page-title">每日推荐</h1>
      <p class="page-desc">根据你的音乐口味，为你推荐今日好歌</p>
    </div>

    <div class="recommend-section" v-if="!loading">
      <div class="section-header">
        <h2 class="section-title">推荐歌曲</h2>
        <button class="play-all-btn" @click="playAll">
          <svg viewBox="0 0 24 24" width="18" height="18">
            <path d="M8 5v14l11-7z"/>
          </svg>
          播放全部
        </button>
      </div>

      <div class="song-grid">
        <div 
          v-for="(song, index) in dailySongs" 
          :key="song.id"
          class="song-card"
          @click="playSong(song, index)"
        >
          <div class="card-cover">
            <img :src="song.cover" :alt="song.name" />
            <div class="card-overlay">
              <div class="play-icon">
                <svg viewBox="0 0 24 24" width="28" height="28">
                  <path d="M8 5v14l11-7z"/>
                </svg>
              </div>
            </div>
          </div>
          <div class="card-info">
            <h3 class="card-name text-ellipsis">{{ song.name }}</h3>
            <p class="card-artist text-ellipsis">{{ song.artist }}</p>
          </div>
        </div>
      </div>
    </div>

    <div class="recommend-section" v-if="!loading">
      <h2 class="section-title">推荐歌单</h2>
      <div class="grid-row">
        <div 
          v-for="playlist in dailyPlaylists" 
          :key="playlist.id"
          class="playlist-card"
          @click="goToPlaylist(playlist.id)"
        >
          <div class="card-cover">
            <img :src="playlist.cover" :alt="playlist.name" />
            <div class="play-count">
              <svg viewBox="0 0 24 24" width="12" height="12">
                <path d="M8 5v14l11-7z"/>
              </svg>
              {{ formatCount(playlist.playCount) }}
            </div>
          </div>
          <h3 class="card-name text-ellipsis-2">{{ playlist.name }}</h3>
        </div>
      </div>
    </div>

    <div v-if="loading" class="loading">
      加载中...
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { usePlayerStore } from '@/store'
import { getDailyRecommend } from '@/mock'
import { formatCount } from '@/utils'
import type { Song, Playlist } from '@/types'

const router = useRouter()
const playerStore = usePlayerStore()

const loading = ref(true)
const dailySongs = ref<Song[]>([])
const dailyPlaylists = ref<Playlist[]>([])

onMounted(async () => {
  try {
    const data = await getDailyRecommend()
    dailySongs.value = data.songs
    dailyPlaylists.value = data.playlists
  } finally {
    loading.value = false
  }
})

function playAll() {
  if (dailySongs.value.length) {
    playerStore.addMultipleToPlaylist(dailySongs.value)
    playerStore.setCurrentSong(dailySongs.value[0], 0)
  }
}

function playSong(song: Song, index: number) {
  playerStore.addMultipleToPlaylist(dailySongs.value)
  playerStore.setCurrentSong(song, index)
}

function goToPlaylist(id: string) {
  router.push(`/playlist/${id}`)
}
</script>

<style lang="scss" scoped>
.daily-page {
  padding-bottom: 20px;
}

.page-header {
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

.recommend-section {
  margin-bottom: 40px;

  .section-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 20px;
  }

  .section-title {
    font-size: 20px;
    font-weight: 600;
    color: #fff;
  }

  .play-all-btn {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 20px;
    background: linear-gradient(135deg, #ec4141, #ff6b6b);
    border-radius: 20px;
    font-size: 14px;
    color: #fff;
    transition: all 0.3s ease;

    svg {
      fill: #fff;
    }

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 15px rgba(236, 65, 65, 0.4);
    }
  }
}

.song-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 20px;
}

.song-card {
  cursor: pointer;
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);

    .card-overlay {
      opacity: 1;
    }
  }

  .card-cover {
    position: relative;
    width: 100%;
    padding-bottom: 100%;
    border-radius: 12px;
    overflow: hidden;
    margin-bottom: 12px;

    img {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .card-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.4);
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0;
      transition: opacity 0.3s ease;

      .play-icon {
        width: 56px;
        height: 56px;
        border-radius: 50%;
        background: linear-gradient(135deg, #ec4141, #ff6b6b);
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 4px 20px rgba(236, 65, 65, 0.5);

        svg {
          fill: #fff;
          margin-left: 3px;
        }
      }
    }
  }

  .card-info {
    .card-name {
      font-size: 14px;
      color: rgba(255, 255, 255, 0.9);
      margin-bottom: 4px;
    }

    .card-artist {
      font-size: 13px;
      color: rgba(255, 255, 255, 0.5);
    }
  }
}

.grid-row {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 20px;
}

.playlist-card {
  cursor: pointer;
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }

  .card-cover {
    position: relative;
    width: 100%;
    padding-bottom: 100%;
    border-radius: 12px;
    overflow: hidden;
    margin-bottom: 10px;

    img {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .play-count {
      position: absolute;
      top: 8px;
      right: 8px;
      display: flex;
      align-items: center;
      gap: 4px;
      padding: 4px 8px;
      background: rgba(0, 0, 0, 0.5);
      border-radius: 10px;
      font-size: 11px;
      color: #fff;

      svg {
        fill: #fff;
      }
    }
  }

  .card-name {
    font-size: 14px;
    color: rgba(255, 255, 255, 0.9);
    line-height: 1.5;
  }
}

.loading {
  text-align: center;
  padding: 60px;
  font-size: 16px;
  color: rgba(255, 255, 255, 0.5);
}

@media (max-width: 768px) {
  .song-grid {
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
    gap: 15px;
  }

  .grid-row {
    grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
    gap: 15px;
  }
}
</style>
