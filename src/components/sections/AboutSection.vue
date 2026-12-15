<template>
  <section id="sobre-mi" class="section">
    <div class="section__inner">
      <div class="section__eyebrow">Sobre mí</div>
      <h2 class="section__title">Un poco de mi historia</h2>

      <div class="row q-col-gutter-xl">
        <div class="col-12 col-md-7">
          <p v-for="(p, i) in profile.about" :key="i" class="text-body1 text-grey-8 dark-soft">{{ p }}</p>
          <div class="row items-center q-gutter-md text-grey-7 q-mt-md">
            <div><q-icon name="mdi-map-marker-outline" class="q-mr-xs" />{{ profile.location }}</div>
            <div><q-icon name="mdi-email-outline" class="q-mr-xs" />{{ profile.email }}</div>
            <div v-if="profile.phone"><q-icon name="mdi-phone-outline" class="q-mr-xs" />{{ profile.phone }}</div>
          </div>
        </div>

        <div class="col-12 col-md-5">
          <div class="row q-col-gutter-md">
            <div v-for="stat in profile.stats" :key="stat.label" class="col-4 col-md-12">
              <q-card flat bordered class="text-center q-pa-md">
                <div class="text-h4 text-weight-bold gradient-text">{{ stat.value }}</div>
                <div class="text-caption text-grey-7">{{ stat.label }}</div>
              </q-card>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { profile } from '@/data/profile'
</script>

<style scoped>
.body--dark .dark-soft {
  color: #cbd5e1 !important;
}
</style>
