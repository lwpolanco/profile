<template>
  <div class="phone" :style="{ width }">
    <div class="phone__screen">
      <div class="phone__notch" />
      <slot />
    </div>
  </div>
</template>

<script setup>
defineProps({
  width: { type: String, default: '200px' }
})
</script>

<style scoped lang="scss">
.phone {
  aspect-ratio: 9 / 19;
  padding: 8px;
  border-radius: 34px;
  background: #0f172a;
  box-shadow:
    0 0 0 1px rgba(255, 255, 255, 0.08) inset,
    0 24px 48px rgba(15, 23, 42, 0.35);

  &__screen {
    position: relative;
    height: 100%;
    overflow: hidden;
    border-radius: 26px;
    background: #f8fafc;
  }

  &__notch {
    position: absolute;
    top: 8px;
    left: 50%;
    z-index: 3;
    width: 34%;
    height: 16px;
    border-radius: 999px;
    background: #0f172a;
    transform: translateX(-50%);
  }
}
</style>
