<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="visible" class="modal-backdrop" @click.self="$emit('close')">
        <div class="modal-sheet" :class="{ 'is-open': visible }">
          <!-- Handle bar -->
          <div class="handle-bar-wrap">
            <div class="handle-bar"></div>
          </div>

          <!-- Close -->
          <button class="modal-close" @click="$emit('close')">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="20" height="20">
              <path d="M18 6 6 18M6 6l12 12"/>
            </svg>
          </button>

          <!-- Profile Image -->
          <div class="profile-img-wrap">
            <img
              :src="imgSrc"
              :alt="member?.name"
              class="profile-img"
              @error="onImgError"
            />
          </div>

          <!-- Name & Role -->
          <div class="profile-header">
            <h2 class="profile-name">{{ member?.name || '' }}</h2>
            <p class="profile-role" v-if="member?.role">{{ member.role }}</p>
          </div>

          <!-- Info Tags -->
          <div class="tags-wrap" v-if="tags.length">
            <span v-for="tag in tags" :key="tag.label" class="info-tag" :style="{ '--tag-color': tag.color }">
              <span class="tag-icon">{{ tag.icon }}</span>
              <span class="tag-text">{{ tag.value }}</span>
            </span>
          </div>

          <!-- Info List -->
          <ul class="info-list" v-if="infoItems.length">
            <li v-for="item in infoItems" :key="item.label" class="info-item">
              <span class="info-icon">{{ item.icon }}</span>
              <div class="info-content">
                <span class="info-label">{{ item.label }}</span>
                <span class="info-value">{{ item.value }}</span>
              </div>
            </li>
          </ul>

          <div v-if="!infoItems.length && !tags.length" class="no-info">
            <p>등록된 정보가 없습니다</p>
          </div>

          <!-- Close Button -->
          <div class="modal-footer">
            <button class="close-btn" @click="$emit('close')">닫기</button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script>
const FALLBACK = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200' fill='%23d1d5db'%3E%3Crect width='200' height='200' fill='%23f3f4f6'/%3E%3Ccircle cx='100' cy='80' r='35'/%3E%3Cellipse cx='100' cy='165' rx='55' ry='45'/%3E%3C/svg%3E"

const FIELD_CONFIG = [
  { key: 'age', label: '나이', icon: '🎂', type: 'tag', color: '#fef3c7' },
  { key: 'gender', label: '성별', icon: '👤', type: 'tag', color: '#ede9fe' },
  { key: 'mbti', label: 'MBTI', icon: '🧠', type: 'tag', color: '#dbeafe' },
  { key: 'area', label: '지역', icon: '📍', type: 'tag', color: '#fce7f3' },
  { key: 'type', label: '직종', icon: '💼', type: 'list' },
  { key: 'field', label: '분야', icon: '🎯', type: 'list' },
  { key: 'hobby', label: '취미', icon: '🎮', type: 'list' },
  { key: 'drink', label: '주량', icon: '🍺', type: 'list' },
]

export default {
  props: {
    visible: Boolean,
    member: Object,
  },
  emits: ['close'],
  data() {
    return {
      imgSrc: FALLBACK,
    }
  },
  computed: {
    tags() {
      if (!this.member) return []
      return FIELD_CONFIG
        .filter(f => f.type === 'tag' && this.member[f.key])
        .map(f => ({ ...f, value: this.member[f.key] }))
    },
    infoItems() {
      if (!this.member) return []
      return FIELD_CONFIG
        .filter(f => f.type === 'list' && this.member[f.key])
        .map(f => ({ ...f, value: this.member[f.key] }))
    },
  },
  watch: {
    member: {
      handler(m) {
        this.imgSrc = m?.img || FALLBACK
      },
      immediate: true,
    }
  },
  methods: {
    onImgError() {
      this.imgSrc = FALLBACK
    },
  },
}
</script>

<style scoped>
/* Backdrop */
.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: rgba(0,0,0,0.5);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  -webkit-backdrop-filter: blur(2px);
  backdrop-filter: blur(2px);
}

@media (min-width: 640px) {
  .modal-backdrop {
    align-items: center;
  }
}

/* Sheet */
.modal-sheet {
  background: #fff;
  width: 100%;
  max-width: 440px;
  max-height: 90vh;
  overflow-y: auto;
  border-radius: 24px 24px 0 0;
  position: relative;
  padding-bottom: env(safe-area-inset-bottom, 0px);
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
}

@media (min-width: 640px) {
  .modal-sheet {
    border-radius: 24px;
    max-height: 85vh;
  }
}

/* Handle bar (mobile) */
.handle-bar-wrap {
  display: flex;
  justify-content: center;
  padding: 10px 0 4px;
}

.handle-bar {
  width: 36px;
  height: 4px;
  background: #d1d5db;
  border-radius: 2px;
}

@media (min-width: 640px) {
  .handle-bar-wrap { display: none; }
}

/* Close button */
.modal-close {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: none;
  background: rgba(0,0,0,0.05);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #6b7280;
  z-index: 10;
  transition: background 0.2s;
}

.modal-close:active {
  background: rgba(0,0,0,0.1);
}

/* Profile Image */
.profile-img-wrap {
  display: flex;
  justify-content: center;
  padding: 16px 0 0;
}

.profile-img {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  object-fit: cover;
  border: 4px solid #fff;
  box-shadow: 0 4px 20px rgba(0,0,0,0.1);
  background: #f3f4f6;
}

/* Header */
.profile-header {
  text-align: center;
  padding: 14px 20px 4px;
}

.profile-name {
  font-size: 1.35rem;
  font-weight: 700;
  color: #1a1a2e;
}

.profile-role {
  font-size: 0.85rem;
  color: #00a082;
  font-weight: 500;
  margin-top: 2px;
}

/* Tags */
.tags-wrap {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: center;
  padding: 14px 24px 4px;
}

.info-tag {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: var(--tag-color, #f3f4f6);
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 500;
  color: #374151;
}

.tag-icon {
  font-size: 0.85rem;
}

/* Info List */
.info-list {
  list-style: none;
  padding: 16px 24px 0;
}

.info-item {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 0;
  border-bottom: 1px solid #f3f4f6;
}

.info-item:last-child {
  border-bottom: none;
}

.info-icon {
  font-size: 1.3rem;
  width: 36px;
  height: 36px;
  background: #f9fafb;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.info-content {
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.info-label {
  font-size: 0.7rem;
  color: #9ca3af;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.info-value {
  font-size: 0.95rem;
  color: #1a1a2e;
  font-weight: 500;
}

.no-info {
  text-align: center;
  padding: 30px 20px;
  color: #9ca3af;
  font-size: 0.9rem;
}

/* Footer */
.modal-footer {
  padding: 16px 24px 24px;
}

.close-btn {
  width: 100%;
  padding: 14px;
  border: none;
  border-radius: 14px;
  background: #f3f4f6;
  color: #374151;
  font-size: 0.95rem;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
  transition: background 0.2s;
}

.close-btn:active {
  background: #e5e7eb;
}

/* Transitions */
.modal-enter-active {
  transition: opacity 0.25s ease;
}
.modal-leave-active {
  transition: opacity 0.2s ease;
}
.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-active .modal-sheet {
  transition: transform 0.3s cubic-bezier(.32,.72,0,1);
}
.modal-leave-active .modal-sheet {
  transition: transform 0.2s ease-in;
}
.modal-enter-from .modal-sheet {
  transform: translateY(100%);
}
.modal-leave-to .modal-sheet {
  transform: translateY(100%);
}

@media (min-width: 640px) {
  .modal-enter-from .modal-sheet {
    transform: translateY(30px) scale(0.95);
  }
  .modal-leave-to .modal-sheet {
    transform: translateY(20px) scale(0.98);
    opacity: 0;
  }
}
</style>
