<template>
  <section id="experiencia" class="section section--alt">
    <div class="section__inner">
      <div class="section__eyebrow">Trayectoria</div>
      <h2 class="section__title">Experiencia y formación</h2>

      <div class="row q-col-gutter-xl">
        <div class="col-12 col-md-8">
          <q-timeline color="primary" layout="dense">
            <q-timeline-entry
              v-for="job in experience"
              :key="job.role + job.company"
              :title="job.role"
              :subtitle="job.period"
              icon="mdi-briefcase-outline"
            >
              <div class="text-weight-medium text-primary q-mb-xs">{{ job.company }}</div>
              <div class="text-grey-7 q-mb-sm">{{ job.description }}</div>
              <q-chip
                v-for="tag in job.tags"
                :key="tag"
                dense
                outline
                color="primary"
                size="sm"
              >{{ tag }}</q-chip>
            </q-timeline-entry>
          </q-timeline>
        </div>

        <div class="col-12 col-md-4">
          <div class="text-h6 q-mb-md">
            <q-icon name="mdi-school-outline" color="primary" class="q-mr-sm" />Educación
          </div>
          <q-card v-for="ed in education" :key="ed.title" flat bordered class="q-mb-md">
            <q-card-section>
              <div class="text-subtitle1 text-weight-medium">{{ ed.title }}</div>
              <div class="text-grey-7">{{ ed.place }}</div>
              <div class="text-caption text-grey-6">{{ ed.period }}</div>
            </q-card-section>
          </q-card>

          <div class="text-subtitle1 text-weight-medium q-mt-lg q-mb-sm">Postgrados</div>
          <q-list dense class="q-mb-lg">
            <q-item v-for="pg in postgrads" :key="pg" class="q-px-none">
              <q-item-section avatar style="min-width: 32px">
                <q-icon name="mdi-certificate-outline" color="primary" />
              </q-item-section>
              <q-item-section class="text-grey-7">{{ pg }}</q-item-section>
            </q-item>
          </q-list>

          <div class="text-subtitle1 text-weight-medium q-mb-sm">
            <q-icon name="mdi-translate" color="primary" class="q-mr-sm" />Idiomas
          </div>
          <div v-for="lang in languages" :key="lang.name" class="row justify-between q-mb-xs">
            <span>{{ lang.name }}</span>
            <span class="text-grey-7">{{ lang.level }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { education, experience, languages, postgrads } from '@/data/profile'
</script>
