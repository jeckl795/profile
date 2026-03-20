<template>
  <div class="list-item" @click="$emit('click')">
    <img
      :src="imgSrc"
      :alt="member.name"
      class="list-img"
      @error="onImgError"
      loading="lazy"
    />
    <div class="list-info">
      <p class="list-name">{{ member.name || '이름 없음' }}</p>
      <p class="list-role" v-if="member.role">{{ member.role }}</p>
      <div class="list-tags">
        <span v-if="member.mbti" class="list-tag">{{ member.mbti }}</span>
        <span v-if="member.area" class="list-tag">{{ member.area }}</span>
        <span v-if="member.field" class="list-tag">{{ member.field }}</span>
      </div>
    </div>
    <svg class="list-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18">
      <path d="m9 18 6-6-6-6"/>
    </svg>
  </div>
</template>

<script>
const FALLBACK = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200' fill='%23d1d5db'%3E%3Crect width='200' height='200' fill='%23f3f4f6'/%3E%3Ccircle cx='100' cy='80' r='35'/%3E%3Cellipse cx='100' cy='165' rx='55' ry='45'/%3E%3C/svg%3E"

export default {
  props: {
    member: { type: Object, required: true },
  },
  emits: ['click'],
  data() {
    return {
      imgSrc: this.member.img || FALLBACK
    }
  },
  methods: {
    onImgError() {
      this.imgSrc = FALLBACK
    }
  }
}
</script>

<style scoped>
.list-item {
  display: flex;
  align-items: center;
  gap: 14px;
  background: #fff;
  border-radius: 14px;
  padding: 12px 14px;
  cursor: pointer;
  transition: background 0.15s;
  box-shadow: 0 1px 2px rgba(0,0,0,0.04);
  -webkit-tap-highlight-color: transparent;
  animation: fadeIn 0.3s ease-out both;
}

.list-item:active {
  background: #f9fafb;
}

@media (hover: hover) {
  .list-item:hover {
    background: #f9fafb;
  }
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

.list-img {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
  background: #f3f4f6;
}

.list-info {
  flex: 1;
  min-width: 0;
}

.list-name {
  font-size: 0.95rem;
  font-weight: 600;
  color: #1a1a2e;
  line-height: 1.3;
}

.list-role {
  font-size: 0.78rem;
  color: #6b7280;
  margin-top: 1px;
}

.list-tags {
  display: flex;
  gap: 5px;
  margin-top: 5px;
  flex-wrap: wrap;
}

.list-tag {
  font-size: 0.68rem;
  font-weight: 500;
  color: #00a082;
  background: #e8f8f4;
  padding: 2px 8px;
  border-radius: 10px;
}

.list-arrow {
  flex-shrink: 0;
  color: #d1d5db;
}
</style>
