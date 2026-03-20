<template>
  <div class="app">
    <!-- Header -->
    <header class="header">
      <div class="header-inner">
        <h1 class="header-title">자기소개</h1>
        <p class="header-sub">우리 팀을 소개합니다</p>
        <a href="https://open.kakao.com/o/g1Pjfdgf" target="_blank" rel="noopener" class="chat-btn">
          <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
            <path d="M12 3C6.48 3 2 6.58 2 10.9c0 2.78 1.86 5.22 4.65 6.6-.15.56-.55 2.03-.63 2.35-.1.4.15.39.31.28.13-.08 2.1-1.42 2.95-2 .88.13 1.79.2 2.72.2 5.52 0 10-3.58 10-7.93S17.52 3 12 3z"/>
          </svg>
          채팅방 바로가기
        </a>
      </div>
    </header>

    <!-- Search -->
    <div class="search-wrap">
      <div class="search-box">
        <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
        </svg>
        <input
          v-model="searchQuery"
          type="text"
          placeholder="이름으로 검색..."
          class="search-input"
        />
        <button v-if="searchQuery" class="search-clear" @click="searchQuery = ''">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18">
            <path d="M18 6 6 18M6 6l12 12"/>
          </svg>
        </button>
      </div>
      <div class="toolbar" v-if="!loading">
        <span class="count-badge">{{ filteredMembers.length }}명</span>
        <div class="view-toggle">
          <label class="toggle-btn" :class="{ active: viewMode === 'grid' }">
            <input type="radio" v-model="viewMode" value="grid" />
            <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
              <rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/>
              <rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>
            </svg>
          </label>
          <label class="toggle-btn" :class="{ active: viewMode === 'list' }">
            <input type="radio" v-model="viewMode" value="list" />
            <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
              <rect x="3" y="4" width="18" height="4" rx="1.5"/><rect x="3" y="10" width="18" height="4" rx="1.5"/>
              <rect x="3" y="16" width="18" height="4" rx="1.5"/>
            </svg>
          </label>
        </div>
      </div>
    </div>

    <!-- Loading Skeleton -->
    <div v-if="loading" class="grid">
      <div v-for="n in 6" :key="n" class="card skeleton-card">
        <div class="skeleton-img shimmer"></div>
        <div class="skeleton-name shimmer"></div>
      </div>
    </div>

    <!-- Error -->
    <div v-else-if="error" class="error-state">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="48" height="48">
        <circle cx="12" cy="12" r="10"/><path d="M12 8v4m0 4h.01"/>
      </svg>
      <p>데이터를 불러오지 못했습니다</p>
      <button class="retry-btn" @click="fetchMembers">다시 시도</button>
    </div>

    <!-- Grid View -->
    <div v-else-if="viewMode === 'grid'" class="grid">
      <ProfileCard
        v-for="(member, index) in filteredMembers"
        :key="index"
        :member="member"
        :index="index"
        @click="openModal(member)"
      />
      <div v-if="filteredMembers.length === 0" class="empty-state">
        <p>검색 결과가 없습니다</p>
      </div>
    </div>

    <!-- List View -->
    <div v-else class="list-wrap">
      <ProfileListItem
        v-for="(member, index) in filteredMembers"
        :key="index"
        :member="member"
        @click="openModal(member)"
      />
      <div v-if="filteredMembers.length === 0" class="empty-state">
        <p>검색 결과가 없습니다</p>
      </div>
    </div>

    <!-- Modal -->
    <ProfileModal
      :visible="modalVisible"
      :member="selectedMember"
      @close="closeModal"
    />
  </div>
</template>

<script>
import ProfileCard from './components/ProfileCard.vue'
import ProfileListItem from './components/ProfileListItem.vue'
import ProfileModal from './components/ProfileModal.vue'

const GAS_URL = "https://script.googleusercontent.com/macros/echo?user_content_key=AY5xjrQ4QgnLfIpCwgu9CKHt4_e4W8rh53UTUscj02VDjXq6JtfTfjdTre_RUhPejNaeHY1iMvhnb9Udij9n_jlsLHc_s5noy2X6U2-eArHJ1K4_nf6KJIaaSPMMbBhIbth8mXmD9ZuJHQqgiJ3Sba57m6I873Her_i-i_xn2c7C7jhEzfzUnKFOlCY9XrCTiCw1ri3GCR7XfSZLaNeDqI-REg_Rx_qK7OU4DR5NForGn6v8t_LenQ84dB8mPfZJV7lWMeXW7fkvHRyQ5k0wRakj_-xPxXmLPA&lib=M1tG8jf9int3G6banqFxvOy9nYsBIys53"

export default {
  components: { ProfileCard, ProfileListItem, ProfileModal },
  data() {
    return {
      members: [],
      loading: true,
      error: false,
      searchQuery: '',
      viewMode: 'grid',
      modalVisible: false,
      selectedMember: null,
    }
  },
  computed: {
    filteredMembers() {
      if (!this.searchQuery.trim()) return this.members
      const q = this.searchQuery.trim().toLowerCase()
      return this.members.filter(m =>
        (m.name || '').toLowerCase().includes(q)
      )
    }
  },
  mounted() {
    this.fetchMembers()
  },
  methods: {
    async fetchMembers() {
      this.loading = true
      this.error = false
      try {
        const res = await fetch(GAS_URL)
        if (!res.ok) throw new Error('Network error')
        this.members = await res.json()
      } catch (e) {
        console.error('데이터 로드 실패:', e)
        this.error = true
      } finally {
        this.loading = false
      }
    },
    openModal(member) {
      this.selectedMember = member
      this.modalVisible = true
      document.body.style.overflow = 'hidden'
    },
    closeModal() {
      this.modalVisible = false
      document.body.style.overflow = ''
    }
  }
}
</script>

<style>
/* ===== Reset & Base ===== */
*, *::before, *::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

:root {
  --primary: #00a082;
  --primary-dark: #008a6e;
  --primary-light: #e8f8f4;
  --bg: #f0f2f5;
  --card-bg: #ffffff;
  --text: #1a1a2e;
  --text-secondary: #6b7280;
  --text-light: #9ca3af;
  --shadow-sm: 0 1px 3px rgba(0,0,0,0.08);
  --shadow-md: 0 4px 12px rgba(0,0,0,0.1);
  --shadow-lg: 0 8px 30px rgba(0,0,0,0.12);
  --radius: 16px;
  --radius-sm: 10px;
}

body {
  font-family: 'Noto Sans KR', -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
  background: var(--bg);
  color: var(--text);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  min-height: 100vh;
  overflow-x: hidden;
}

/* ===== Header ===== */
.header {
  background: linear-gradient(135deg, #00a082 0%, #00c9a0 50%, #00e4b0 100%);
  padding: 0 0 40px 0;
  position: relative;
  overflow: hidden;
}

.header::before {
  content: '';
  position: absolute;
  top: -50%;
  right: -20%;
  width: 300px;
  height: 300px;
  background: rgba(255,255,255,0.08);
  border-radius: 50%;
}

.header::after {
  content: '';
  position: absolute;
  bottom: -30%;
  left: -10%;
  width: 200px;
  height: 200px;
  background: rgba(255,255,255,0.06);
  border-radius: 50%;
}

.header-inner {
  position: relative;
  z-index: 1;
  text-align: center;
  padding: 48px 20px 0;
}

.header-title {
  font-size: 1.75rem;
  font-weight: 700;
  color: #fff;
  letter-spacing: -0.02em;
}

.header-sub {
  font-size: 0.875rem;
  color: rgba(255,255,255,0.85);
  margin-top: 6px;
  font-weight: 300;
}

.chat-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: 14px;
  padding: 9px 20px;
  background: #fee500;
  color: #3c1e1e;
  border-radius: 22px;
  font-size: 0.85rem;
  font-weight: 600;
  text-decoration: none;
  transition: transform 0.15s, box-shadow 0.15s;
  box-shadow: 0 2px 8px rgba(0,0,0,0.15);
}

.chat-btn:active {
  transform: scale(0.96);
}

@media (hover: hover) {
  .chat-btn:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(0,0,0,0.2);
  }
}

/* ===== Search ===== */
.search-wrap {
  padding: 0 16px;
  margin-top: -22px;
  margin-bottom: 20px;
  position: relative;
  z-index: 2;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.search-box {
  display: flex;
  align-items: center;
  background: #fff;
  border-radius: 14px;
  padding: 0 16px;
  box-shadow: var(--shadow-md);
  height: 48px;
  gap: 10px;
}

.search-icon {
  width: 20px;
  height: 20px;
  color: var(--text-light);
  flex-shrink: 0;
}

.search-input {
  flex: 1;
  border: none;
  outline: none;
  font-size: 0.95rem;
  font-family: inherit;
  color: var(--text);
  background: transparent;
}

.search-input::placeholder {
  color: var(--text-light);
}

.search-clear {
  background: none;
  border: none;
  cursor: pointer;
  color: var(--text-light);
  padding: 4px;
  display: flex;
  align-items: center;
}

.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 12px;
  padding: 0 2px;
}

.count-badge {
  display: inline-block;
  background: var(--primary-light);
  color: var(--primary-dark);
  font-size: 0.8rem;
  font-weight: 600;
  padding: 4px 14px;
  border-radius: 20px;
}

.view-toggle {
  display: flex;
  background: #e5e7eb;
  border-radius: 10px;
  padding: 3px;
  gap: 2px;
}

.toggle-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 30px;
  border-radius: 8px;
  cursor: pointer;
  color: #9ca3af;
  transition: all 0.2s;
}

.toggle-btn input {
  display: none;
}

.toggle-btn.active {
  background: #fff;
  color: var(--primary);
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
}

/* ===== Grid ===== */
.grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  padding: 0 16px 100px;
  max-width: 600px;
  margin: 0 auto;
}

@media (min-width: 640px) {
  .grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
    max-width: 900px;
  }
}

@media (min-width: 1024px) {
  .grid {
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
    max-width: 1100px;
  }
}

/* ===== List View ===== */
.list-wrap {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 0 16px 100px;
  max-width: 600px;
  margin: 0 auto;
}

@media (min-width: 640px) {
  .list-wrap {
    max-width: 600px;
  }
}

/* ===== Skeleton ===== */
.skeleton-card {
  background: #fff;
  border-radius: var(--radius);
  overflow: hidden;
}

.skeleton-img {
  width: 100%;
  aspect-ratio: 1;
  background: #e5e7eb;
}

.skeleton-name {
  height: 16px;
  margin: 14px 16px;
  border-radius: 8px;
  background: #e5e7eb;
  width: 60%;
}

.shimmer {
  background: linear-gradient(90deg, #e5e7eb 25%, #f3f4f6 50%, #e5e7eb 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s ease-in-out infinite;
}

@keyframes shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

/* ===== Error & Empty ===== */
.error-state, .empty-state {
  grid-column: 1 / -1;
  text-align: center;
  padding: 60px 20px;
  color: var(--text-secondary);
}

.error-state svg {
  color: var(--text-light);
  margin-bottom: 16px;
}

.error-state p, .empty-state p {
  font-size: 0.95rem;
  margin-bottom: 16px;
}

.retry-btn {
  background: var(--primary);
  color: #fff;
  border: none;
  padding: 10px 24px;
  border-radius: 10px;
  font-size: 0.9rem;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
  transition: background 0.2s;
}

.retry-btn:active {
  background: var(--primary-dark);
}
</style>
