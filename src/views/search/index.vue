<template>
  <div class="search-page">
    <div class="search-box-large">
      <svg class="search-icon" viewBox="0 0 24 24" width="24" height="24">
        <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
      </svg>
      <input 
        type="text" 
        v-model="keyword" 
        placeholder="搜索音乐、歌手、歌单、专辑..."
        @keyup.enter="handleSearch"
      />
      <button class="search-btn" @click="handleSearch">搜索</button>
    </div>

    <div v-if="!hasSearched" class="hot-search">
      <h3 class="section-title">热门搜索</h3>
      <div class="hot-tags">
        <button 
          v-for="tag in hotTags" 
          :key="tag"
          class="hot-tag"
          @click="searchTag(tag)"
        >
          {{ tag }}
        </button>
      </div>
    </div>

    <div v-if="hasSearched && loading" class="loading">
      搜索中...
    </div>

    <div v-if="hasSearched && !loading" class="search-results">
      <section v-if="results.songs.length > 0" class="result-section">
        <h3 class="section-title">歌曲 ({{ results.songs.length }})</h3>
        <div class="song-list">
          <div 
            v-for="(song, index) in results.songs" 
            :key="song.id"
            class="song-item"
            @click="playSong(song, index)"
          >
            <div class="song-index">{{ index + 1 }}</div>
            <div class="song-info">
              <div class="song-name">{{ song.name }}</div>
              <div class="song-meta">
                <span>{{ song.artist }}</span>
                <span class="divider"> - </span>
                <span>{{ song.album }}</span>
              </div>
            </div>
            <div class="song-duration">{{ formatTime(song.duration) }}</div>
          </div>
        </div>
      </section>

      <section v-if="results.playlists.length > 0" class="result-section">
        <h3 class="section-title">歌单 ({{ results.playlists.length }})</h3>
        <div class="grid-row">
          <div 
            v-for="playlist in results.playlists" 
            :key="playlist.id"
            class="playlist-card"
            @click="goToPlaylist(playlist.id)"
          >
            <div class="card-cover">
              <img :src="playlist.cover" :alt="playlist.name" />
            </div>
            <div class="card-name text-ellipsis-2">{{ playlist.name }}</div>
          </div>
        </div>
      </section>

      <section v-if="results.artists.length > 0" class="result-section">
        <h3 class="section-title">歌手 ({{ results.artists.length }})</h3>
        <div class="artist-grid">
          <div 
            v-for="artist in results.artists" 
            :key="artist.id"
            class="artist-card"
            @click="goToArtist(artist.id)"
          >
            <img :src="artist.avatar" :alt="artist.name" class="artist-avatar" />
            <div class="artist-name">{{ artist.name }}</div>
          </div>
        </div>
      </section>

      <section v-if="results.mvs.length > 0" class="result-section">
        <h3 class="section-title">MV ({{ results.mvs.length }})</h3>
        <div class="mv-grid">
          <div 
            v-for="mv in results.mvs" 
            :key="mv.id"
            class="mv-card"
            @click="goToMV(mv.id)"
          >
            <div class="mv-cover">
              <img :src="mv.cover" :alt="mv.name" />
              <div class="mv-duration">{{ formatTime(mv.duration) }}</div>
            </div>
            <div class="mv-name text-ellipsis">{{ mv.name }}</div>
            <div class="mv-artist">{{ mv.artist }}</div>
          </div>
        </div>
      </section>

      <div v-if="isEmpty" class="no-results">
        <p>没有找到相关结果</p>
        <p class="tip">试试其他关键词吧</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { usePlayerStore } from '@/store'
import { search } from '@/mock'
import { formatTime } from '@/utils'
import type { SearchResult, Song } from '@/types'

const route = useRoute()
const router = useRouter()
const playerStore = usePlayerStore()

const keyword = ref('')
const loading = ref(false)
const hasSearched = ref(false)
const results = ref<SearchResult>({
  songs: [],
  playlists: [],
  albums: [],
  artists: [],
  mvs: []
})

const hotTags = ['周杰伦', '晴天', '稻香', '夜曲', '青花瓷', '告白气球', '简单爱', '双截棍']

const isEmpty = computed(() => {
  return results.value.songs.length === 0 &&
         results.value.playlists.length === 0 &&
         results.value.albums.length === 0 &&
         results.value.artists.length === 0 &&
         results.value.mvs.length === 0
})

onMounted(() => {
  const queryKeyword = route.query.keyword as string
  if (queryKeyword) {
    keyword.value = queryKeyword
    handleSearch()
  }
})

watch(
  () => route.query.keyword,
  (newKeyword) => {
    if (newKeyword && newKeyword !== keyword.value) {
      keyword.value = newKeyword as string
      handleSearch()
    }
  }
)

async function handleSearch() {
  if (!keyword.value.trim()) return

  loading.value = true
  hasSearched.value = true

  try {
    results.value = await search(keyword.value.trim())
  } catch (error) {
    console.error('Search error:', error)
  } finally {
    loading.value = false
  }
}

function searchTag(tag: string) {
  keyword.value = tag
  router.push(`/search?keyword=${encodeURIComponent(tag)}`)
}

function playSong(song: Song, index: number) {
  playerStore.addMultipleToPlaylist(results.value.songs)
  playerStore.setCurrentSong(song, index)
}

function goToPlaylist(id: string) {
  router.push(`/playlist/${id}`)
}

function goToArtist(id: string) {
  router.push(`/artist/${id}`)
}

function goToMV(id: string) {
  router.push(`/mv/${id}`)
}
</script>

<style lang="scss" scoped>
.search-page {
  padding-bottom: 20px;
}

.search-box-large {
  display: flex;
  align-items: center;
  max-width: 600px;
  margin: 0 auto 40px;
  background: rgba(255, 255, 255, 0.08);
  border-radius: 30px;
  padding: 8px 20px;
  transition: all 0.3s ease;

  &:focus-within {
    background: rgba(255, 255, 255, 0.12);
    box-shadow: 0 0 0 2px rgba(236, 65, 65, 0.3);
  }

  .search-icon {
    fill: rgba(255, 255, 255, 0.5);
    margin-right: 12px;
  }

  input {
    flex: 1;
    height: 40px;
    font-size: 16px;
    color: #fff;

    &::placeholder {
      color: rgba(255, 255, 255, 0.4);
    }
  }

  .search-btn {
    padding: 10px 24px;
    background: linear-gradient(135deg, #ec4141, #ff6b6b);
    border-radius: 20px;
    font-size: 14px;
    font-weight: 600;
    color: #fff;
    transition: all 0.3s ease;

    &:hover {
      transform: translateY(-1px);
      box-shadow: 0 4px 15px rgba(236, 65, 65, 0.4);
    }
  }
}

.hot-search {
  max-width: 600px;
  margin: 0 auto;
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 16px;
}

.hot-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;

  .hot-tag {
    padding: 8px 20px;
    background: rgba(255, 255, 255, 0.08);
    border-radius: 20px;
    font-size: 14px;
    color: rgba(255, 255, 255, 0.8);
    transition: all 0.3s ease;

    &:hover {
      background: rgba(236, 65, 65, 0.2);
      color: #ec4141;
    }
  }
}

.loading {
  text-align: center;
  padding: 60px;
  font-size: 16px;
  color: rgba(255, 255, 255, 0.5);
}

.search-results {
  .result-section {
    margin-bottom: 40px;
  }
}

.song-list {
  background: rgba(255, 255, 255, 0.03);
  border-radius: 12px;
  overflow: hidden;

  .song-item {
    display: flex;
    align-items: center;
    padding: 12px 20px;
    cursor: pointer;
    transition: all 0.3s ease;

    &:hover {
      background: rgba(255, 255, 255, 0.08);
    }

    .song-index {
      width: 30px;
      text-align: center;
      font-size: 14px;
      color: rgba(255, 255, 255, 0.4);
    }

    .song-info {
      flex: 1;
      min-width: 0;

      .song-name {
        font-size: 14px;
        color: rgba(255, 255, 255, 0.9);
        margin-bottom: 4px;
      }

      .song-meta {
        font-size: 12px;
        color: rgba(255, 255, 255, 0.5);

        .divider {
          color: rgba(255, 255, 255, 0.3);
        }
      }
    }

    .song-duration {
      width: 50px;
      text-align: right;
      font-size: 13px;
      color: rgba(255, 255, 255, 0.5);
    }
  }
}

.grid-row {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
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
    border-radius: 10px;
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
  }

  .card-name {
    font-size: 13px;
    color: rgba(255, 255, 255, 0.8);
    line-height: 1.5;
  }
}

.artist-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  gap: 20px;
}

.artist-card {
  text-align: center;
  cursor: pointer;
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }

  .artist-avatar {
    width: 100px;
    height: 100px;
    border-radius: 50%;
    margin: 0 auto 12px;
    object-fit: cover;
  }

  .artist-name {
    font-size: 14px;
    color: rgba(255, 255, 255, 0.9);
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

  .mv-cover {
    position: relative;
    width: 100%;
    padding-bottom: 56.25%;
    border-radius: 10px;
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

    .mv-duration {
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

  .mv-name {
    font-size: 14px;
    color: rgba(255, 255, 255, 0.9);
    margin-bottom: 4px;
  }

  .mv-artist {
    font-size: 12px;
    color: rgba(255, 255, 255, 0.5);
  }
}

.no-results {
  text-align: center;
  padding: 60px;

  p {
    font-size: 16px;
    color: rgba(255, 255, 255, 0.5);
    margin-bottom: 10px;

    &.tip {
      font-size: 14px;
      color: rgba(255, 255, 255, 0.3);
    }
  }
}

@media (max-width: 768px) {
  .search-box-large {
    .search-btn {
      padding: 8px 16px;
      font-size: 13px;
    }
  }

  .grid-row {
    grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
    gap: 15px;
  }

  .mv-grid {
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  }

  .artist-grid {
    grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
  }
}
</style>
