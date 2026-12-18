<!-- Mockup genérico (sin capturas reales): web de administración + app de usuarios + app de conductores -->
<template>
  <div class="mobility" role="img" aria-label="Ilustración: web de administración, app de viajes y app de conductores">
    <!-- Web de administración -->
    <div class="mobility__browser">
      <BrowserFrame url="admin · viajes">
        <div class="admin">
          <aside class="admin__side">
            <span class="sk sk--logo" />
            <span v-for="i in 5" :key="i" class="sk sk--nav" :class="{ 'sk--active': i === 2 }" />
          </aside>
          <div class="admin__main">
            <div class="admin__kpis">
              <div v-for="k in 3" :key="k" class="admin__kpi">
                <span class="sk sk--xs" />
                <span class="sk sk--num" />
              </div>
            </div>
            <div class="admin__chart">
              <svg viewBox="0 0 200 60" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="mob-area" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stop-color="var(--q-primary)" stop-opacity="0.35" />
                    <stop offset="100%" stop-color="var(--q-primary)" stop-opacity="0" />
                  </linearGradient>
                </defs>
                <path d="M0 48 L25 40 L50 44 L75 30 L100 34 L125 20 L150 24 L175 12 L200 16 L200 60 L0 60 Z" fill="url(#mob-area)" />
                <path d="M0 48 L25 40 L50 44 L75 30 L100 34 L125 20 L150 24 L175 12 L200 16" fill="none" stroke="var(--q-primary)" stroke-width="2" vector-effect="non-scaling-stroke" />
              </svg>
            </div>
            <div v-for="r in 3" :key="r" class="admin__row">
              <span class="sk sk--dot" />
              <span class="sk sk--md" />
              <span class="sk sk--sm" />
              <span class="admin__pill" :class="r === 2 ? 'admin__pill--warn' : ''" />
            </div>
          </div>
        </div>
      </BrowserFrame>
    </div>

    <!-- App de usuarios -->
    <div class="mobility__phone mobility__phone--rider">
      <PhoneMockup width="100%">
        <div class="screen">
          <div class="map">
            <svg class="map__route" viewBox="0 0 100 120" preserveAspectRatio="none">
              <path d="M22 98 C 30 70, 70 78, 62 50 S 72 24, 80 18" fill="none" stroke="var(--q-primary)" stroke-width="3" stroke-linecap="round" vector-effect="non-scaling-stroke" />
            </svg>
            <span class="map__pin map__pin--from" />
            <span class="map__pin map__pin--to"><q-icon name="mdi-map-marker" /></span>
          </div>
          <div class="sheet">
            <div class="sheet__handle" />
            <div class="sheet__search"><q-icon name="mdi-magnify" />¿A dónde vas?</div>
            <div class="sheet__row">
              <span class="sheet__icon"><q-icon name="mdi-car" /></span>
              <span class="sk sk--md" />
            </div>
            <div class="sheet__store">
              <q-icon name="mdi-shopping-outline" />
              <span>Tienda</span>
              <q-icon name="mdi-chevron-right" class="q-ml-auto" />
            </div>
          </div>
        </div>
      </PhoneMockup>
    </div>

    <!-- App de conductores -->
    <div class="mobility__phone mobility__phone--driver">
      <PhoneMockup width="100%">
        <div class="screen screen--dark">
          <div class="map map--dark">
            <svg class="map__route" viewBox="0 0 100 120" preserveAspectRatio="none">
              <path d="M30 100 C 40 80, 20 60, 50 48 S 70 30, 66 14" fill="none" stroke="var(--q-secondary)" stroke-width="3" stroke-linecap="round" vector-effect="non-scaling-stroke" />
            </svg>
            <span class="map__car"><q-icon name="mdi-navigation" /></span>
          </div>
          <div class="trip">
            <div class="trip__head">
              <span class="trip__avatar" />
              <div class="column q-gutter-y-xs" style="flex: 1">
                <span class="trip__label">Nuevo viaje</span>
                <span class="sk sk--sm sk--light" />
              </div>
            </div>
            <div class="trip__btn">Aceptar</div>
          </div>
        </div>
      </PhoneMockup>
    </div>
  </div>
</template>

<script setup>
import BrowserFrame from './BrowserFrame.vue'
import PhoneMockup from './PhoneMockup.vue'
</script>

<style scoped lang="scss">
.mobility {
  position: relative;
  width: 100%;
  aspect-ratio: 5 / 4;
  container-type: inline-size;

  &__browser {
    position: absolute;
    top: 0;
    right: 0;
    width: 84%;
  }

  &__phone {
    position: absolute;
    width: 30%;

    &--rider {
      bottom: 0;
      left: 2%;
      z-index: 2;
      transform: rotate(-4deg);
    }

    &--driver {
      bottom: 4%;
      left: 30%;
      z-index: 1;
      transform: rotate(3deg);
    }
  }
}

/* Barras "skeleton" para el contenido genérico */
.sk {
  display: block;
  height: 6px;
  border-radius: 999px;
  background: rgba(15, 23, 42, 0.12);

  &--xs { width: 40%; height: 4px; }
  &--sm { width: 30%; }
  &--md { width: 50%; }
  &--num { width: 60%; height: 10px; margin-top: 6px; background: rgba(15, 23, 42, 0.22); }
  &--logo { width: 70%; height: 10px; margin-bottom: 14px; background: var(--q-primary); }
  &--nav { width: 80%; margin-bottom: 10px; }
  &--active { background: var(--q-primary); opacity: 0.6; }
  &--dot { width: 14px; height: 14px; border-radius: 50%; flex: none; }
  &--light { background: rgba(255, 255, 255, 0.25); width: 60%; }
}

/* Web de administración */
.admin {
  display: flex;
  aspect-ratio: 16 / 10;
  background: #fff;

  &__side {
    width: 22%;
    padding: 12px;
    background: #f8fafc;
    border-right: 1px solid rgba(15, 23, 42, 0.06);
  }

  &__main {
    flex: 1;
    padding: 12px;
  }

  &__kpis {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
    margin-bottom: 10px;
  }

  &__kpi {
    padding: 8px;
    border-radius: 6px;
    border: 1px solid rgba(15, 23, 42, 0.08);
  }

  &__chart {
    height: 26%;
    margin-bottom: 10px;
    border-radius: 6px;
    border: 1px solid rgba(15, 23, 42, 0.08);
    overflow: hidden;

    svg {
      display: block;
      width: 100%;
      height: 100%;
    }
  }

  &__row {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 6px 0;
    border-bottom: 1px solid rgba(15, 23, 42, 0.06);

    .sk--md { width: 35%; }
    .sk--sm { width: 20%; }
  }

  &__pill {
    width: 34px;
    height: 10px;
    margin-left: auto;
    border-radius: 999px;
    background: rgba(22, 163, 74, 0.35);

    &--warn { background: rgba(245, 158, 11, 0.45); }
  }
}

.body--dark .admin {
  background: #1e293b;

  .admin__side { background: #172033; border-right-color: rgba(255, 255, 255, 0.05); }
  .admin__kpi,
  .admin__chart { border-color: rgba(255, 255, 255, 0.08); }
  .admin__row { border-bottom-color: rgba(255, 255, 255, 0.05); }
  .sk { background: rgba(255, 255, 255, 0.12); }
  .sk--num { background: rgba(255, 255, 255, 0.24); }
  .sk--logo,
  .sk--active { background: var(--q-primary); }
}

/* Pantallas de las apps */
.screen {
  position: relative;
  height: 100%;
  font-size: clamp(6px, 1.7cqi, 10px);
  color: #0f172a;

  &--dark { background: #0f172a; color: #fff; }
}

.map {
  position: absolute;
  inset: 0;
  background-color: #e2e8f0;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.9) 2px, transparent 2px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.9) 2px, transparent 2px);
  background-size: 28px 28px;

  &--dark {
    background-color: #1e293b;
    background-image:
      linear-gradient(rgba(255, 255, 255, 0.06) 2px, transparent 2px),
      linear-gradient(90deg, rgba(255, 255, 255, 0.06) 2px, transparent 2px);
  }

  &__route {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 62%;
  }

  &__pin {
    position: absolute;

    &--from {
      top: 49%;
      left: 22%;
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: #fff;
      border: 3px solid var(--q-primary);
      transform: translate(-50%, -50%);
    }

    &--to {
      top: 9%;
      left: 80%;
      color: var(--q-primary);
      font-size: 22px;
      transform: translate(-50%, -50%);
    }
  }

  &__car {
    position: absolute;
    top: 48%;
    left: 30%;
    display: grid;
    place-items: center;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: var(--q-secondary);
    color: #fff;
    font-size: 14px;
    transform: translate(-50%, -50%);
    box-shadow: 0 0 0 6px rgba(14, 165, 233, 0.25);
  }
}

.sheet {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  padding: 8px 10px 14px;
  border-radius: 16px 16px 0 0;
  background: #fff;
  box-shadow: 0 -6px 18px rgba(15, 23, 42, 0.12);

  &__handle {
    width: 28px;
    height: 3px;
    margin: 0 auto 8px;
    border-radius: 999px;
    background: #cbd5e1;
  }

  &__search {
    display: flex;
    align-items: center;
    gap: 4px;
    margin-bottom: 8px;
    padding: 6px 8px;
    border-radius: 8px;
    background: #f1f5f9;
    color: #64748b;
  }

  &__row {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 8px;
  }

  &__icon {
    display: grid;
    place-items: center;
    width: 20px;
    height: 20px;
    border-radius: 6px;
    background: rgba(79, 70, 229, 0.12);
    color: var(--q-primary);
  }

  &__store {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 6px 8px;
    border-radius: 8px;
    background: linear-gradient(90deg, var(--q-primary), var(--q-secondary));
    color: #fff;
    font-weight: 600;
  }
}

.trip {
  position: absolute;
  right: 8px;
  bottom: 12px;
  left: 8px;
  padding: 10px;
  border-radius: 14px;
  background: #1e293b;
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.35);

  &__head {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 10px;
  }

  &__avatar {
    flex: none;
    width: 22px;
    height: 22px;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--q-primary), var(--q-secondary));
  }

  &__label {
    font-weight: 600;
  }

  &__btn {
    padding: 6px;
    border-radius: 8px;
    background: #16a34a;
    color: #fff;
    font-weight: 600;
    text-align: center;
  }
}
</style>
