<template>
  <q-layout view="hHh lpR fff">
    <q-header :class="headerClass" class="transition-header">
      <q-toolbar class="q-px-md" style="max-width: 1148px; margin: 0 auto; min-height: 64px">
        <q-btn flat no-caps class="text-weight-bold text-h6" @click="scrollTo('inicio')">
          <span class="gradient-text">{{ profile.initials }}</span>
        </q-btn>

        <q-space />

        <div class="gt-sm row q-gutter-x-xs">
          <q-btn
            v-for="link in navLinks"
            :key="link.id"
            flat
            no-caps
            :label="link.label"
            @click="scrollTo(link.id)"
          />
        </div>

        <q-btn
          flat
          round
          :icon="$q.dark.isActive ? 'mdi-weather-sunny' : 'mdi-weather-night'"
          aria-label="Cambiar tema"
          @click="$q.dark.toggle()"
        />
        <q-btn class="lt-md" flat round icon="mdi-menu" aria-label="Menú" @click="drawer = !drawer" />
      </q-toolbar>
    </q-header>

    <q-drawer v-model="drawer" side="right" overlay behavior="mobile" bordered>
      <q-list padding>
        <q-item
          v-for="link in navLinks"
          :key="link.id"
          v-ripple
          clickable
          @click="scrollTo(link.id); drawer = false"
        >
          <q-item-section>{{ link.label }}</q-item-section>
        </q-item>
      </q-list>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>

    <q-footer class="bg-transparent text-grey-6 q-py-lg text-center text-caption">
      © {{ year }} {{ profile.name }} · Hecho con Quasar
    </q-footer>
  </q-layout>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useQuasar } from 'quasar'
import { navLinks, profile } from '@/data/profile'

const $q = useQuasar()
const drawer = ref(false)
const scrolled = ref(false)
const year = new Date().getFullYear()

const headerClass = computed(() => {
  if (!scrolled.value) return 'bg-transparent text-' + ($q.dark.isActive ? 'white' : 'dark')
  return $q.dark.isActive ? 'bg-dark text-white shadow-2' : 'bg-white text-dark shadow-2'
})

function onScroll () {
  scrolled.value = window.scrollY > 16
}

function scrollTo (id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<style scoped lang="scss">
.transition-header {
  transition: background-color 0.25s ease, box-shadow 0.25s ease;
}
</style>
