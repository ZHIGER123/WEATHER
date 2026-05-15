<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
  
  <!-- Toast контейнер для уведомлений -->
  <SharedToastNotification />
</template>

<script setup>
// Инициализация темы при загрузке
const colorMode = useColorMode()

onMounted(() => {
  // Восстанавливаем сохраненную тему
  const savedTheme = localStorage.getItem('weathervista-theme')
  if (savedTheme) {
    colorMode.preference = savedTheme
  } else {
    // По умолчанию темная тема
    colorMode.preference = 'dark'
    localStorage.setItem('weathervista-theme', 'dark')
  }
  
  // Применяем тему к html
  document.documentElement.classList.toggle('dark', colorMode.preference === 'dark')
})

// Глобальные мета-теги
useHead({
  htmlAttrs: {
    lang: 'ru',
    class: 'dark'
  },
  bodyAttrs: {
    class: 'bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] min-h-screen'
  },
  link: [
    {
      rel: 'preconnect',
      href: 'https://api.openweathermap.org'
    },
    {
      rel: 'dns-prefetch',
      href: 'https://api.openweathermap.org'
    }
  ]
})
</script>

<style>
/* Анимации переходов между страницами */
.page-enter-active,
.page-leave-active {
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.page-enter-from {
  opacity: 0;
  transform: translateY(20px) scale(0.98);
  filter: blur(5px);
}

.page-leave-to {
  opacity: 0;
  transform: translateY(-20px) scale(0.98);
  filter: blur(5px);
}

/* Кастомный курсор для интерактивных элементов */
@media (hover: hover) {
  button, a, .clickable {
    cursor: pointer;
  }
  
  .glass-card:hover {
    cursor: default;
  }
  
  .glass-card.clickable:hover {
    cursor: pointer;
  }
}
</style>