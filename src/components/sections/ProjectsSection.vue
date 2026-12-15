<template>
  <section id="proyectos" class="section section--alt">
    <div class="section__inner">
      <div class="section__eyebrow">Portafolio</div>
      <h2 class="section__title">Proyectos destacados</h2>

      <div class="row q-col-gutter-lg">
        <div v-for="p in projects" :key="p.title" class="col-12 col-sm-6 col-md-4">
          <q-card flat bordered class="full-height column hover-lift">
            <q-img v-if="p.image" :src="p.image" :ratio="16 / 9" />
            <div v-else class="project-placeholder flex flex-center">
              <q-icon name="mdi-image-outline" size="48px" color="white" />
            </div>

            <q-card-section class="col">
              <div class="text-h6 q-mb-xs">{{ p.title }}</div>
              <div class="text-grey-7 q-mb-sm">{{ p.description }}</div>
              <q-chip v-for="tag in p.tags" :key="tag" dense size="sm" color="primary" text-color="white">
                {{ tag }}
              </q-chip>
            </q-card-section>

            <q-card-actions v-if="p.demo || p.repo">
              <q-btn v-if="p.demo" flat no-caps color="primary" icon="mdi-open-in-new" label="Demo" :href="p.demo" target="_blank" />
              <q-btn v-if="p.repo" flat no-caps color="primary" icon="mdi-github" label="Código" :href="p.repo" target="_blank" />
            </q-card-actions>
          </q-card>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { projects } from '@/data/profile'
</script>

<style scoped lang="scss">
.project-placeholder {
  aspect-ratio: 16 / 9;
  background: linear-gradient(135deg, $primary, $secondary);
}
</style>
