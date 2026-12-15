<template>
  <section id="inicio" class="hero flex flex-center q-px-lg">
    <div class="section__inner row items-center q-col-gutter-xl full-width">
      <div class="col-12 col-md-7 animated fadeInUp">
        <div class="section__eyebrow q-mb-sm">Hola, soy</div>
        <h1 class="hero__name q-my-none">{{ profile.name }}</h1>
        <h2 class="hero__role q-mt-sm q-mb-md gradient-text">{{ profile.role }}</h2>
        <p class="text-subtitle1 text-grey-7 q-mb-lg" style="max-width: 520px">
          {{ profile.tagline }}
        </p>

        <div class="row q-gutter-sm q-mb-lg">
          <q-btn
            unelevated
            no-caps
            color="primary"
            size="lg"
            label="Ver proyectos"
            icon-right="mdi-arrow-right"
            @click="go('proyectos')"
          />
          <q-btn
            v-if="profile.cvUrl"
            outline
            no-caps
            color="primary"
            size="lg"
            label="Descargar CV"
            icon="mdi-download"
            :href="profile.cvUrl"
            target="_blank"
          />
          <q-btn v-else outline no-caps color="primary" size="lg" label="Contáctame" @click="go('contacto')" />
        </div>

        <div class="row q-gutter-xs">
          <q-btn
            v-for="s in profile.socials"
            :key="s.label"
            flat
            round
            :icon="s.icon"
            :href="s.url"
            target="_blank"
            :aria-label="s.label"
          >
            <q-tooltip>{{ s.label }}</q-tooltip>
          </q-btn>
        </div>
      </div>

      <div class="col-12 col-md-5 flex flex-center animated fadeIn">
        <div class="hero__avatar-ring">
          <q-avatar size="260px" class="hero__avatar">
            <img v-if="profile.avatar" :src="profile.avatar" :alt="profile.name">
            <span v-else class="text-white text-weight-bold" style="font-size: 88px">{{ profile.initials }}</span>
          </q-avatar>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { profile } from '@/data/profile'

const go = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
</script>

<style scoped lang="scss">
.hero {
  min-height: 100vh;
  padding-top: 64px;
  background:
    radial-gradient(circle at 15% 20%, rgba($primary, 0.12), transparent 40%),
    radial-gradient(circle at 85% 70%, rgba($secondary, 0.12), transparent 40%);

  &__name {
    font-size: clamp(2.4rem, 6vw, 4rem);
    font-weight: 800;
    line-height: 1.05;
  }

  &__role {
    font-size: clamp(1.4rem, 3vw, 2rem);
    font-weight: 600;
    line-height: 1.2;
  }

  &__avatar-ring {
    padding: 6px;
    border-radius: 50%;
    background: linear-gradient(135deg, $primary, $secondary);
  }

  &__avatar {
    background: linear-gradient(135deg, $primary, $secondary);
    border: 6px solid var(--q-dark-page, #fff);
  }
}

.body--light .hero__avatar {
  border-color: #fff;
}
</style>
