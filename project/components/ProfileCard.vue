<template>
  <div class="card" @click="$emit('click')">
    <div class="card-img-wrap">
      <img
        :src="imgSrc"
        :alt="member.name"
        class="card-img"
        @error="onImgError"
        loading="lazy"
      />
      <div class="card-overlay">
        <span v-if="member.mbti" class="mbti-tag">{{ member.mbti }}</span>
      </div>
    </div>
    <div class="card-body">
      <p class="card-name">{{ member.name || '이름 없음' }}</p>
      <p class="card-role" v-if="member.role">{{ member.role }}</p>
    </div>
  </div>
</template>

<script>
const FALLBACK = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200' fill='%23d1d5db'%3E%3Crect width='200' height='200' fill='%23f3f4f6'/%3E%3Ccircle cx='100' cy='80' r='35'/%3E%3Cellipse cx='100' cy='165' rx='55' ry='45'/%3E%3C/svg%3E"

export default {
  props: {
    member: { type: Object, required: true },
    index: { type: Number, default: 0 }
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
.card {
  background: #fff;
  border-radius: 16px;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.25s cubic-bezier(.4,0,.2,1),
              box-shadow 0.25s cubic-bezier(.4,0,.2,1);
  box-shadow: 0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04);
  -webkit-tap-highlight-color: transparent;
  animation: fadeUp 0.4s ease-out both;
}

.card:active {
  transform: scale(0.97);
}

@media (hover: hover) {
  .card:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 24px rgba(0,0,0,0.1);
  }
}

@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.card-img-wrap {
  position: relative;
  width: 100%;
  aspect-ratio: 1;
  overflow: hidden;
  background: #f3f4f6;
}

.card-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.3s ease;
}

@media (hover: hover) {
  .card:hover .card-img {
    transform: scale(1.05);
  }
}

.card-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  padding: 8px;
  display: flex;
  justify-content: flex-end;
}

.mbti-tag {
  background: rgba(0,0,0,0.5);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  color: #fff;
  font-size: 0.65rem;
  font-weight: 700;
  padding: 3px 8px;
  border-radius: 6px;
  letter-spacing: 0.05em;
}

.card-body {
  padding: 12px 14px 14px;
}

.card-name {
  font-size: 0.95rem;
  font-weight: 600;
  color: #1a1a2e;
  line-height: 1.3;
}

.card-role {
  font-size: 0.75rem;
  color: #6b7280;
  margin-top: 2px;
  font-weight: 400;
}
</style>
