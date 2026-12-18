<template>
  <section id="proyectos" class="section section--alt">
    <div class="section__inner">
      <div class="section__eyebrow">Portafolio</div>
      <h2 class="section__title">Proyectos destacados</h2>

      <!-- Trabajo profesional: proyecto destacado a todo el ancho -->
      <div class="group-label">
        <q-icon name="mdi-briefcase-outline" />Trabajo profesional
      </div>

      <q-card flat bordered class="featured q-mb-xl">
        <div class="row">
          <div class="col-12 col-md-6 featured__visual flex flex-center">
            <MobilityMockup />
          </div>

          <div class="col-12 col-md-6 featured__content">
            <div class="row items-center q-gutter-sm q-mb-sm">
              <q-badge color="primary" :label="featuredProject.client" class="q-px-sm q-py-xs" />
              <span class="text-caption text-grey-7">{{ featuredProject.period }}</span>
            </div>
            <h3 class="featured__title">{{ featuredProject.title }}</h3>

            <dl class="case">
              <div v-for="step in caseSteps" :key="step.key" class="case__step">
                <dt class="case__label">
                  <q-icon :name="step.icon" class="case__icon" />{{ step.label }}
                </dt>
                <dd class="case__text">{{ featuredProject.caseStudy[step.key] }}</dd>
              </div>
            </dl>

            <div class="row q-gutter-xs">
              <q-chip
                v-for="tag in featuredProject.tags"
                :key="tag"
                dense
                outline
                color="primary"
                class="q-ma-none q-mr-xs q-mb-xs"
              >{{ tag }}</q-chip>
            </div>
            <div class="text-caption text-grey-6 q-mt-sm">
              <q-icon name="mdi-information-outline" class="q-mr-xs" />Ilustración genérica: no son capturas reales del producto.
            </div>
          </div>
        </div>
      </q-card>

      <!-- Proyectos propios -->
      <div class="group-label">
        <q-icon name="mdi-rocket-launch-outline" />Proyectos propios
      </div>

      <div class="row q-col-gutter-lg">
        <div v-for="p in projects" :key="p.title" class="col-12 col-sm-6 col-md-4">
          <q-card flat bordered class="full-height column no-wrap hover-lift project">
            <div class="project__visual">
              <BrowserFrame :url="hostOf(p.demo)">
                <q-img v-if="p.image" :src="p.image" :ratio="16 / 10" :alt="p.title" />
                <div v-else class="project-placeholder flex flex-center">
                  <q-icon name="mdi-image-outline" size="48px" color="white" />
                </div>
              </BrowserFrame>
            </div>

            <q-card-section class="col column">
              <div class="text-h6 q-mb-xs">{{ p.title }}</div>
              <div v-if="p.status" class="status q-mb-sm">
                <span class="status__dot" />{{ p.status }}
              </div>
              <div class="text-grey-7 q-mb-md">{{ p.description }}</div>

              <dl v-if="p.caseStudy" class="case case--compact">
                <div class="case__step">
                  <dt class="case__label"><q-icon name="mdi-alert-circle-outline" class="case__icon" />Reto</dt>
                  <dd class="case__text">{{ p.caseStudy.problem }}</dd>
                </div>
                <div class="case__step">
                  <dt class="case__label"><q-icon name="mdi-flag-checkered" class="case__icon" />Resultado</dt>
                  <dd class="case__text">{{ p.caseStudy.result }}</dd>
                </div>
              </dl>

              <div class="q-mt-auto">
                <q-chip
                  v-for="tag in p.tags"
                  :key="tag"
                  dense
                  color="primary"
                  text-color="white"
                  class="q-ma-none q-mr-xs q-mb-xs"
                >{{ tag }}</q-chip>
              </div>
            </q-card-section>

            <q-card-actions v-if="p.demo || p.repo" class="q-px-md q-pb-md">
              <q-btn
                v-if="p.demo"
                unelevated
                no-caps
                color="primary"
                icon-right="mdi-open-in-new"
                label="Ver demo"
                :href="p.demo"
                target="_blank"
              />
              <q-btn v-if="p.repo" flat no-caps color="primary" icon="mdi-github" label="Código" :href="p.repo" target="_blank" />
            </q-card-actions>
          </q-card>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { featuredProject, projects } from '@/data/profile'
import BrowserFrame from '@/components/mockups/BrowserFrame.vue'
import MobilityMockup from '@/components/mockups/MobilityMockup.vue'

const caseSteps = [
  { key: 'problem', label: 'Problema', icon: 'mdi-alert-circle-outline' },
  { key: 'role', label: 'Mi rol', icon: 'mdi-account-outline' },
  { key: 'solution', label: 'Solución', icon: 'mdi-lightbulb-on-outline' },
  { key: 'result', label: 'Resultado', icon: 'mdi-flag-checkered' }
]

const hostOf = url => {
  try {
    return url ? new URL(url).host : ''
  } catch {
    return ''
  }
}
</script>

<style scoped lang="scss">
.group-label {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
  color: #64748b;
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;

  &::after {
    content: '';
    flex: 1;
    height: 1px;
    background: currentColor;
    opacity: 0.25;
  }
}

.featured {
  overflow: hidden;

  &__visual {
    padding: 32px;
    background:
      radial-gradient(circle at 20% 80%, rgba($primary, 0.18), transparent 55%),
      radial-gradient(circle at 85% 15%, rgba($secondary, 0.18), transparent 50%);
  }

  &__content {
    padding: 32px;
  }

  &__title {
    margin: 0 0 20px;
    font-size: 1.6rem;
    font-weight: 700;
    line-height: 1.2;
  }
}

.case {
  margin: 0 0 20px;

  &__step {
    padding: 0 0 12px 14px;
    border-left: 2px solid rgba($primary, 0.25);

    &:last-child {
      padding-bottom: 0;
    }
  }

  &__label {
    display: flex;
    align-items: center;
    gap: 6px;
    color: $primary;
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  &__icon {
    font-size: 16px;
  }

  &__text {
    margin: 2px 0 0;
    color: #475569;
  }

  &--compact {
    margin-bottom: 16px;
    font-size: 0.9rem;

    .case__step {
      padding-bottom: 8px;
    }
  }
}

.body--dark .case__text {
  color: #cbd5e1;
}

.project__visual {
  flex: none;
  padding: 16px 16px 0;
  background: linear-gradient(135deg, rgba($primary, 0.1), rgba($secondary, 0.1));
}

.status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: $positive;
  font-size: 0.8rem;
  font-weight: 600;

  &__dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: $positive;
    box-shadow: 0 0 0 3px rgba($positive, 0.2);
  }
}

.project-placeholder {
  aspect-ratio: 16 / 10;
  background: linear-gradient(135deg, $primary, $secondary);
}

@media (max-width: 599px) {
  .featured__visual,
  .featured__content {
    padding: 20px;
  }
}
</style>
