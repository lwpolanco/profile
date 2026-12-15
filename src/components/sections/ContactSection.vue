<template>
  <section id="contacto" class="section">
    <div class="section__inner text-center" style="max-width: 680px">
      <div class="section__eyebrow">Contacto</div>
      <h2 class="section__title q-mb-md">¿Trabajamos juntos?</h2>
      <p class="text-subtitle1 text-grey-7 q-mb-xl">
        Estoy abierto a nuevas oportunidades y colaboraciones. Escríbeme y te respondo pronto.
      </p>

      <div class="row justify-center q-gutter-md q-mb-lg">
        <q-btn
          unelevated
          no-caps
          size="lg"
          color="primary"
          icon="mdi-email-outline"
          label="Enviar un correo"
          :href="`mailto:${profile.email}`"
        />
        <q-btn
          outline
          no-caps
          size="lg"
          color="primary"
          icon="mdi-content-copy"
          label="Copiar email"
          @click="copyEmail"
        />
      </div>

      <div class="row justify-center q-gutter-sm">
        <q-btn
          v-for="s in profile.socials"
          :key="s.label"
          round
          outline
          color="primary"
          :icon="s.icon"
          :href="s.url"
          target="_blank"
          :aria-label="s.label"
        />
      </div>
    </div>
  </section>
</template>

<script setup>
import { copyToClipboard, useQuasar } from 'quasar'
import { profile } from '@/data/profile'

const $q = useQuasar()

async function copyEmail () {
  await copyToClipboard(profile.email)
  $q.notify({ message: 'Email copiado', color: 'positive', icon: 'mdi-check', timeout: 1500 })
}
</script>
