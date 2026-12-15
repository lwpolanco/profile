<template>
  <section id="habilidades" class="section">
    <div class="section__inner">
      <div class="section__eyebrow">Habilidades</div>
      <h2 class="section__title">Con lo que trabajo</h2>

      <div class="row q-col-gutter-lg">
        <div v-for="s in skills" :key="s.group" class="col-12 col-sm-6 col-md-3">
          <q-card flat bordered class="full-height hover-lift">
            <q-card-section>
              <q-avatar size="48px" color="primary" text-color="white" :icon="s.icon" class="q-mb-md" />
              <div class="text-h6 q-mb-sm">{{ s.group }}</div>
              <div class="row q-gutter-xs">
                <q-badge
                  v-for="item in s.items"
                  :key="item"
                  outline
                  color="primary"
                  class="q-pa-sm"
                  :label="item"
                />
              </div>
            </q-card-section>
          </q-card>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { skills } from '@/data/profile'
</script>
