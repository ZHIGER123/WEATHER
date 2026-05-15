// app/app.config.ts
export default defineAppConfig({
  app: {
    name: 'WeatherVista',
    version: '2.0.0',
    description: 'Современный погодный сервис с уникальным дизайном Neo-Aurora',
    theme: {
      primary: '#00f5ff',
      secondary: '#b347ea',
      accent: '#ff6b9d',
    },
    features: {
      darkMode: true,
      notifications: true,
      favorites: true,
    }
  },
  api: {
    openWeatherMap: {
      baseUrl: 'https://api.openweathermap.org/data/2.5',
      defaultUnit: 'metric',
    }
  },
  admin: {
    itemsPerPage: 10,
    maxFavorites: 20,
  }
})