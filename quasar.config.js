// Configuración de Quasar: https://v2.quasar.dev/quasar-cli-vite/quasar-config-file
import { defineConfig } from '#q-app'

export default defineConfig(() => {
  return {
    boot: [],
    css: ['app.scss'],
    extras: ['roboto-font', 'material-icons', 'mdi-v7'],

    build: {
      target: {
        browser: ['es2022', 'firefox115', 'chrome115', 'safari14'],
        node: 'node22'
      },
      vueRouterMode: 'history'
    },

    devServer: {
      port: 9200,
    open: false
    },

    framework: {
      config: {
        dark: 'auto'
      },
      plugins: ['Notify']
    },

    animations: ['fadeIn', 'fadeInUp']
  }
})
