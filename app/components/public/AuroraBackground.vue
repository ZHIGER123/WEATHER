<template>
  <div class="aurora-container" ref="containerRef">
    <!-- Слои северного сияния -->
    <div class="aurora-layer aurora-1"></div>
    <div class="aurora-layer aurora-2"></div>
    <div class="aurora-layer aurora-3"></div>
    <div class="aurora-layer aurora-4"></div>
    
    <!-- Парящие частицы -->
    <div class="particles" ref="particlesContainer"></div>
    
    <!-- Звезды -->
    <div class="stars" ref="starsContainer"></div>
    
    <!-- Параллакс облака -->
    <div class="clouds">
      <div class="cloud cloud-1"></div>
      <div class="cloud cloud-2"></div>
      <div class="cloud cloud-3"></div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const containerRef = ref(null)
const particlesContainer = ref(null)
const starsContainer = ref(null)

let animationFrameId = null
let mouseX = 0
let mouseY = 0

onMounted(() => {
  createParticles()
  createStars()
  startAnimation()
  
  // Отслеживание мыши для параллакса
  window.addEventListener('mousemove', handleMouseMove)
})

onUnmounted(() => {
  if (animationFrameId) {
    cancelAnimationFrame(animationFrameId)
  }
  window.removeEventListener('mousemove', handleMouseMove)
})

function handleMouseMove(e) {
  mouseX = (e.clientX / window.innerWidth - 0.5) * 2
  mouseY = (e.clientY / window.innerHeight - 0.5) * 2
}

function createParticles() {
  const container = particlesContainer.value
  if (!container) return

  for (let i = 0; i < 60; i++) {
    const particle = document.createElement('div')
    particle.className = 'particle'
    
    const size = Math.random() * 3 + 1
    const left = Math.random() * 100
    const top = Math.random() * 100
    const duration = Math.random() * 15 + 10
    const delay = Math.random() * 10
    const opacity = Math.random() * 0.4 + 0.2
    
    particle.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${left}%;
      top: ${top}%;
      --duration: ${duration}s;
      --delay: ${delay}s;
      opacity: ${opacity};
      box-shadow: 0 0 ${size * 2}px rgba(0, 245, 255, ${opacity});
    `
    
    container.appendChild(particle)
  }
}

function createStars() {
  const container = starsContainer.value
  if (!container) return

  for (let i = 0; i < 200; i++) {
    const star = document.createElement('div')
    star.className = 'star'
    
    const size = Math.random() * 2 + 0.5
    const left = Math.random() * 100
    const top = Math.random() * 100
    const twinkleDuration = Math.random() * 3 + 2
    const twinkleDelay = Math.random() * 3
    
    star.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${left}%;
      top: ${top}%;
      --twinkle-duration: ${twinkleDuration}s;
      --twinkle-delay: ${twinkleDelay}s;
    `
    
    container.appendChild(star)
  }
}

function startAnimation() {
  const moveParticles = () => {
    const particles = particlesContainer.value?.children
    if (!particles) return
    
    for (let particle of particles) {
      const currentTop = parseFloat(particle.style.top)
      const currentLeft = parseFloat(particle.style.left)
      
      // Движение вверх с небольшим смещением по горизонтали
      let newTop = currentTop - 0.03
      let newLeft = currentLeft + (Math.sin(Date.now() * 0.001 + currentTop) * 0.01)
      
      // Если частица ушла за экран - возвращаем снизу
      if (newTop < -5) {
        newTop = 105
        newLeft = Math.random() * 100
        particle.style.opacity = Math.random() * 0.4 + 0.2
      }
      
      particle.style.top = `${newTop}%`
      particle.style.left = `${newLeft}%`
    }
    
    // Параллакс для облаков
    const clouds = document.querySelector('.clouds')
    if (clouds) {
      clouds.style.transform = `translate(${mouseX * 20}px, ${mouseY * 20}px)`
    }
    
    animationFrameId = requestAnimationFrame(moveParticles)
  }
  
  moveParticles()
}
</script>

<style scoped>
.aurora-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
  background: linear-gradient(135deg, #0f0c29 0%, #1a153a 25%, #302b63 50%, #24243e 75%, #0f0c29 100%);
  overflow: hidden;
}

/* Слои северного сияния */
.aurora-layer {
  position: absolute;
  width: 200%;
  height: 200%;
  filter: blur(60px);
  opacity: 0.35;
  mix-blend-mode: screen;
  pointer-events: none;
}

.aurora-1 {
  background: radial-gradient(
    ellipse at 30% 50%,
    rgba(0, 245, 255, 0.5) 0%,
    rgba(0, 255, 136, 0.2) 25%,
    transparent 60%
  );
  top: -50%;
  left: -50%;
  animation: auroraMove1 25s ease-in-out infinite;
}

.aurora-2 {
  background: radial-gradient(
    ellipse at 70% 30%,
    rgba(179, 71, 234, 0.5) 0%,
    rgba(255, 107, 157, 0.2) 25%,
    transparent 60%
  );
  top: -40%;
  right: -50%;
  animation: auroraMove2 30s ease-in-out infinite reverse;
}

.aurora-3 {
  background: radial-gradient(
    ellipse at 50% 70%,
    rgba(0, 245, 255, 0.3) 0%,
    rgba(179, 71, 234, 0.2) 30%,
    transparent 55%
  );
  bottom: -50%;
  left: -30%;
  animation: auroraMove3 35s ease-in-out infinite;
}

.aurora-4 {
  background: radial-gradient(
    ellipse at 60% 60%,
    rgba(255, 107, 157, 0.3) 0%,
    rgba(0, 245, 255, 0.1) 30%,
    transparent 55%
  );
  top: -30%;
  left: -20%;
  animation: auroraMove4 28s ease-in-out infinite alternate;
}

/* Частицы */
.particles {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.particle {
  position: absolute;
  background: white;
  border-radius: 50%;
  animation: floatUp var(--duration) linear var(--delay) infinite;
  will-change: transform, opacity;
}

/* Звезды */
.stars {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.star {
  position: absolute;
  background: white;
  border-radius: 50%;
  animation: twinkle var(--twinkle-duration) ease-in-out var(--twinkle-delay) infinite;
}

/* Облака для параллакса */
.clouds {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  transition: transform 0.3s ease-out;
}

.cloud {
  position: absolute;
  width: 300px;
  height: 100px;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 50%;
  filter: blur(30px);
}

.cloud-1 {
  top: 10%;
  left: 20%;
  animation: cloudFloat1 20s ease-in-out infinite;
}

.cloud-2 {
  top: 30%;
  right: 15%;
  animation: cloudFloat2 25s ease-in-out infinite reverse;
}

.cloud-3 {
  bottom: 20%;
  left: 40%;
  animation: cloudFloat3 30s ease-in-out infinite;
}

/* Анимации */
@keyframes auroraMove1 {
  0%, 100% { 
    transform: translate(0, 0) rotate(0deg) scale(1); 
  }
  25% { 
    transform: translate(4%, 2%) rotate(2deg) scale(1.05); 
  }
  50% { 
    transform: translate(-2%, 4%) rotate(-1deg) scale(0.95); 
  }
  75% { 
    transform: translate(3%, -2%) rotate(1deg) scale(1.02); 
  }
}

@keyframes auroraMove2 {
  0%, 100% { 
    transform: translate(0, 0) rotate(0deg) scale(1); 
  }
  33% { 
    transform: translate(-3%, 3%) rotate(-2deg) scale(1.1); 
  }
  66% { 
    transform: translate(2%, -3%) rotate(1deg) scale(0.9); 
  }
}

@keyframes auroraMove3 {
  0%, 100% { 
    transform: translate(0, 0) rotate(0deg); 
  }
  50% { 
    transform: translate(-3%, -2%) rotate(3deg); 
  }
}

@keyframes auroraMove4 {
  0% { 
    transform: translate(0, 0) rotate(0deg); 
  }
  100% { 
    transform: translate(3%, -2%) rotate(-2deg); 
  }
}

@keyframes floatUp {
  0% {
    transform: translateY(0) scale(1);
    opacity: 0;
  }
  5% {
    opacity: var(--opacity, 0.5);
  }
  95% {
    opacity: var(--opacity, 0.5);
  }
  100% {
    transform: translateY(-100vh) scale(0.3);
    opacity: 0;
  }
}

@keyframes twinkle {
  0%, 100% { 
    opacity: 0.1; 
    transform: scale(0.8);
  }
  50% { 
    opacity: 0.8; 
    transform: scale(1.2);
  }
}

@keyframes cloudFloat1 {
  0%, 100% { transform: translate(0, 0); }
  50% { transform: translate(30px, -20px); }
}

@keyframes cloudFloat2 {
  0%, 100% { transform: translate(0, 0); }
  50% { transform: translate(-20px, 15px); }
}

@keyframes cloudFloat3 {
  0%, 100% { transform: translate(0, 0); }
  50% { transform: translate(25px, -10px); }
}

@media (max-width: 768px) {
  .aurora-layer {
    filter: blur(40px);
  }
  
  .cloud {
    display: none;
  }
  
  .particle {
    display: none;
  }
}
</style>