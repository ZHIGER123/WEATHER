<template>
  <div class="default-layout" :class="{ 'light-mode': !isDark }">
    <!-- Фоновые эффекты (только для публичных страниц) -->
    <PublicAuroraBackground v-if="showBackground" />
    
    <!-- Навигация -->
    <nav class="main-nav" :class="{ 'nav-scrolled': isScrolled }">
      <div class="container mx-auto px-4">
        <div class="flex justify-between items-center py-4">
          <!-- Логотип -->
          <NuxtLink to="/" class="logo-link group">
            <div class="flex items-center gap-3">
              <div class="logo-icon">
                <span class="text-2xl">🌤️</span>
              </div>
              <div>
                <span class="text-2xl font-bold text-gradient">
                  WeatherVista
                </span>
                <span class="block text-xs text-gray-400">by Neo-Aurora</span>
              </div>
            </div>
          </NuxtLink>
          
          <!-- Десктопное меню -->
          <div class="hidden md:flex items-center gap-2">
            <NuxtLink 
              v-for="item in navItems" 
              :key="item.path"
              :to="item.path" 
              class="nav-link"
              :class="{ 'nav-link-active': isActive(item.path) }"
            >
              <span class="nav-icon">{{ item.icon }}</span>
              <span>{{ item.name }}</span>
            </NuxtLink>
            
            <!-- Разделитель -->
            <div class="w-px h-6 bg-white/10 mx-2"></div>
            
            <!-- Кнопка темы -->
            <button 
              @click="toggleTheme" 
              class="theme-toggle"
              :title="isDark ? 'Светлая тема' : 'Темная тема'"
            >
              <span class="theme-icon">{{ isDark ? '☀️' : '🌙' }}</span>
            </button>
            
            <!-- Ссылка на админку -->
            <NuxtLink to="/admin" class="admin-link">
              <span>⚙️</span>
            </NuxtLink>
          </div>
          
          <!-- Мобильная кнопка -->
          <button 
            @click="mobileMenuOpen = !mobileMenuOpen" 
            class="md:hidden mobile-menu-btn"
            :aria-label="mobileMenuOpen ? 'Закрыть меню' : 'Открыть меню'"
          >
            <div class="hamburger" :class="{ 'hamburger-open': mobileMenuOpen }">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </button>
        </div>
      </div>
      
      <!-- Мобильное меню -->
      <Transition name="mobile-menu">
        <div v-if="mobileMenuOpen" class="md:hidden">
          <div class="container mx-auto px-4 pb-4">
            <div class="glass-card-strong p-4 space-y-2">
              <NuxtLink 
                v-for="item in navItems" 
                :key="item.path"
                :to="item.path" 
                class="mobile-nav-link"
                :class="{ 'nav-link-active': isActive(item.path) }"
                @click="mobileMenuOpen = false"
              >
                <span>{{ item.icon }}</span>
                <span>{{ item.name }}</span>
              </NuxtLink>
              
              <div class="border-t border-white/10 pt-2 mt-2">
                <button @click="toggleTheme" class="mobile-nav-link w-full">
                  <span>{{ isDark ? '☀️' : '🌙' }}</span>
                  <span>{{ isDark ? 'Светлая тема' : 'Темная тема' }}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </nav>
    
    <!-- Основной контент -->
    <main class="main-content" :class="{ 'pt-20': !hideNavPadding }">
      <slot />
    </main>
    
    <!-- Футер -->
    <footer class="footer" v-if="showFooter">
      <div class="container mx-auto px-4 py-8">
        <div class="glass-card-subtle p-6">
          <div class="grid md:grid-cols-3 gap-8 text-center md:text-left">
            <!-- О нас -->
            <div>
              <h4 class="text-white font-bold mb-3">WeatherVista</h4>
              <p class="text-gray-400 text-sm">
                Современный погодный сервис с уникальным дизайном. 
                Точные прогнозы и красивые визуализации.
              </p>
            </div>
            
            <!-- Ссылки -->
            <div>
              <h4 class="text-white font-bold mb-3">Навигация</h4>
              <div class="space-y-2">
                <NuxtLink to="/" class="footer-link">Главная</NuxtLink>
                <NuxtLink to="/about" class="footer-link">О сервисе</NuxtLink>
                <NuxtLink to="/services" class="footer-link">Услуги</NuxtLink>
              </div>
            </div>
            
            <!-- Контакты -->
            <div>
              <h4 class="text-white font-bold mb-3">API</h4>
              <p class="text-gray-400 text-sm">
                Данные предоставлены 
                <a href="https://openweathermap.org" target="_blank" class="text-primary hover:underline">
                  OpenWeatherMap
                </a>
              </p>
            </div>
          </div>
          
          <div class="border-t border-white/10 mt-6 pt-6 text-center">
            <p class="text-gray-500 text-sm">
              &copy; {{ new Date().getFullYear() }} WeatherVista. 
              Создано с ❤️ и Nuxt 4
            </p>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const route = useRoute()
const mobileMenuOpen = ref(false)
const isDark = ref(true)
const isScrolled = ref(false)

// Навигационные элементы
const navItems = [
  { name: 'Главная', path: '/', icon: '🏠' },
  { name: 'О сервисе', path: '/about', icon: 'ℹ️' },
  { name: 'Услуги', path: '/services', icon: '🛠️' },
]

// Показывать фон только на публичных страницах
const showBackground = computed(() => {
  return !route.path.startsWith('/admin')
})

// Показывать футер только на публичных страницах
const showFooter = computed(() => {
  return !route.path.startsWith('/admin')
})

// Скрывать отступ для некоторых страниц
const hideNavPadding = computed(() => {
  return route.path.startsWith('/admin')
})

// Проверка активной ссылки
function isActive(path) {
  if (path === '/') {
    return route.path === '/'
  }
  return route.path.startsWith(path)
}

// Переключение темы
function toggleTheme() {
  isDark.value = !isDark.value
  const theme = isDark.value ? 'dark' : 'light'
  document.documentElement.classList.toggle('dark', isDark.value)
  document.documentElement.classList.toggle('light-mode', !isDark.value)
  localStorage.setItem('weathervista-theme', theme)
}

// Отслеживание скролла
function handleScroll() {
  isScrolled.value = window.scrollY > 50
}

onMounted(() => {
  // Восстановление темы
  const savedTheme = localStorage.getItem('weathervista-theme')
  if (savedTheme) {
    isDark.value = savedTheme === 'dark'
    document.documentElement.classList.toggle('dark', isDark.value)
    document.documentElement.classList.toggle('light-mode', !isDark.value)
  }
  
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})

// Закрытие мобильного меню при смене маршрута
watch(() => route.path, () => {
  mobileMenuOpen.value = false
})
</script>

<style scoped>
.default-layout {
  min-height: 100vh;
  position: relative;
}

/* Навигация */
.main-nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 50;
  background: rgba(15, 12, 41, 0.6);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  transition: all 0.3s ease;
}

.main-nav.nav-scrolled {
  background: rgba(15, 12, 41, 0.9);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
}

/* Логотип */
.logo-link {
  text-decoration: none;
  display: inline-block;
}

.logo-icon {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  transition: all 0.3s ease;
}

.logo-link:hover .logo-icon {
  background: rgba(0, 245, 255, 0.2);
  transform: rotate(10deg);
}

/* Кнопка темы */
.theme-toggle {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 8px 12px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.theme-toggle:hover {
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.2);
}

.theme-icon {
  font-size: 1.2rem;
}

/* Ссылка в админку */
.admin-link {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 8px 12px;
  text-decoration: none;
  transition: all 0.3s ease;
}

.admin-link:hover {
  background: rgba(0, 245, 255, 0.1);
  border-color: rgba(0, 245, 255, 0.3);
}

/* Мобильное меню */
.mobile-menu-btn {
  background: none;
  border: none;
  padding: 8px;
  cursor: pointer;
}

.hamburger {
  width: 24px;
  height: 18px;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.hamburger span {
  display: block;
  width: 100%;
  height: 2px;
  background: white;
  border-radius: 2px;
  transition: all 0.3s ease;
}

.hamburger-open span:nth-child(1) {
  transform: rotate(45deg) translate(5px, 5px);
}

.hamburger-open span:nth-child(2) {
  opacity: 0;
}

.hamburger-open span:nth-child(3) {
  transform: rotate(-45deg) translate(6px, -6px);
}

/* Мобильные ссылки */
.mobile-nav-link {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  color: rgba(255, 255, 255, 0.8);
  text-decoration: none;
  border-radius: 12px;
  transition: all 0.3s ease;
}

.mobile-nav-link:hover {
  background: rgba(255, 255, 255, 0.1);
  color: white;
}

/* Футер */
.footer {
  margin-top: auto;
}

.footer-link {
  display: block;
  color: rgba(255, 255, 255, 0.6);
  text-decoration: none;
  font-size: 0.875rem;
  transition: color 0.3s ease;
}

.footer-link:hover {
  color: #00f5ff;
}

/* Анимации мобильного меню */
.mobile-menu-enter-active,
.mobile-menu-leave-active {
  transition: all 0.3s ease;
}

.mobile-menu-enter-from,
.mobile-menu-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>