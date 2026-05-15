<template>
  <div 
    class="glass-card-wrapper"
    :class="{ 
      'hover-lift': hoverEffect,
      'cursor-pointer': clickable,
      'glass-card-clickable': clickable
    }"
  >
    <div 
      class="glass-card"
      :class="[
        `glass-card-${variant}`,
        { 'glass-card-hover': hoverEffect }
      ]"
      ref="cardRef"
      @mousemove="handleMouseMove"
      @mouseleave="handleMouseLeave"
      @click="handleClick"
    >
      <!-- Декоративная обводка -->
      <div class="glass-card-border"></div>
      
      <!-- Эффект блика при наведении -->
      <div 
        class="glass-card-shine" 
        v-if="hoverEffect"
        :style="shineStyle"
      ></div>
      
      <!-- Угловые акценты -->
      <div class="glass-card-corners">
        <span class="corner corner-tl"></span>
        <span class="corner corner-tr"></span>
        <span class="corner corner-bl"></span>
        <span class="corner corner-br"></span>
      </div>
      
      <!-- Контент -->
      <div class="glass-card-content">
        <slot />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  variant: {
    type: String,
    default: 'default', // default, strong, subtle
    validator: (v) => ['default', 'strong', 'subtle'].includes(v)
  },
  hoverEffect: {
    type: Boolean,
    default: true
  },
  clickable: {
    type: Boolean,
    default: false
  },
  padding: {
    type: String,
    default: '24px'
  }
})

const emit = defineEmits(['click'])

const cardRef = ref(null)
const mousePosition = ref({ x: 0, y: 0 })
const isHovering = ref(false)

const shineStyle = computed(() => {
  if (!isHovering.value) return { opacity: 0 }
  
  const x = mousePosition.value.x
  const y = mousePosition.value.y
  
  return {
    background: `radial-gradient(circle at ${x}px ${y}px, 
      rgba(255, 255, 255, 0.15) 0%, 
      rgba(255, 255, 255, 0.05) 30%, 
      transparent 60%)`,
    opacity: 1
  }
})

function handleMouseMove(e) {
  if (!props.hoverEffect || !cardRef.value) return
  
  const rect = cardRef.value.getBoundingClientRect()
  mousePosition.value = {
    x: e.clientX - rect.left,
    y: e.clientY - rect.top
  }
  isHovering.value = true
}

function handleMouseLeave() {
  isHovering.value = false
  mousePosition.value = { x: 0, y: 0 }
}

function handleClick(e) {
  if (props.clickable) {
    emit('click', e)
  }
}
</script>

<style scoped>
.glass-card-wrapper {
  perspective: 1000px;
}

.glass-card {
  position: relative;
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: 24px;
  overflow: hidden;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  transform-style: preserve-3d;
}

.glass-card-default {
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.glass-card-strong {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(30px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.glass-card-subtle {
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(15px);
  border: 1px solid rgba(255, 255, 255, 0.05);
}

/* Декоративная обводка */
.glass-card-border {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: 1px;
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.2) 0%,
    rgba(255, 255, 255, 0.05) 25%,
    rgba(255, 255, 255, 0.1) 50%,
    rgba(255, 255, 255, 0.05) 75%,
    rgba(255, 255, 255, 0.2) 100%
  );
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  pointer-events: none;
}

/* Эффект блика */
.glass-card-shine {
  position: absolute;
  inset: 0;
  pointer-events: none;
  transition: opacity 0.3s ease;
  z-index: 1;
}

/* Угловые акценты */
.glass-card-corners {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 2;
}

.corner {
  position: absolute;
  width: 20px;
  height: 20px;
  opacity: 0.3;
  transition: opacity 0.3s ease;
}

.corner-tl {
  top: 10px;
  left: 10px;
  border-top: 2px solid rgba(0, 245, 255, 0.5);
  border-left: 2px solid rgba(0, 245, 255, 0.5);
}

.corner-tr {
  top: 10px;
  right: 10px;
  border-top: 2px solid rgba(0, 245, 255, 0.5);
  border-right: 2px solid rgba(0, 245, 255, 0.5);
}

.corner-bl {
  bottom: 10px;
  left: 10px;
  border-bottom: 2px solid rgba(0, 245, 255, 0.5);
  border-left: 2px solid rgba(0, 245, 255, 0.5);
}

.corner-br {
  bottom: 10px;
  right: 10px;
  border-bottom: 2px solid rgba(0, 245, 255, 0.5);
  border-right: 2px solid rgba(0, 245, 255, 0.5);
}

/* Контент */
.glass-card-content {
  position: relative;
  z-index: 3;
  padding: v-bind(padding);
}

/* Эффекты при наведении */
.glass-card-hover:hover {
  transform: translateY(-5px);
  box-shadow: 
    0 20px 40px rgba(0, 0, 0, 0.3),
    0 0 30px rgba(0, 245, 255, 0.1),
    inset 0 0 30px rgba(255, 255, 255, 0.05);
}

.glass-card-hover:hover .corner {
  opacity: 0.8;
}

.glass-card-hover:hover .glass-card-border {
  background: linear-gradient(
    135deg,
    rgba(0, 245, 255, 0.4) 0%,
    rgba(255, 255, 255, 0.1) 25%,
    rgba(179, 71, 234, 0.3) 50%,
    rgba(255, 255, 255, 0.1) 75%,
    rgba(0, 245, 255, 0.4) 100%
  );
}

.glass-card-clickable {
  cursor: pointer;
}

.glass-card-clickable:active {
  transform: scale(0.98);
}

/* Мобильная адаптация */
@media (max-width: 768px) {
  .glass-card {
    border-radius: 16px;
  }
  
  .glass-card-content {
    padding: 16px;
  }
  
  .corner {
    width: 14px;
    height: 14px;
  }
}
</style>