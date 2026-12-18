<template>
  <div class="browser">
    <div class="browser__bar">
      <span class="browser__dot" style="background: #f87171" />
      <span class="browser__dot" style="background: #fbbf24" />
      <span class="browser__dot" style="background: #34d399" />
      <div v-if="url" class="browser__url ellipsis">{{ url }}</div>
    </div>
    <div class="browser__body">
      <slot />
    </div>
  </div>
</template>

<script setup>
defineProps({
  url: { type: String, default: '' }
})
</script>

<style scoped lang="scss">
.browser {
  overflow: hidden;
  border-radius: 10px;
  border: 1px solid rgba(15, 23, 42, 0.1);
  background: #fff;
  box-shadow: 0 12px 32px rgba(15, 23, 42, 0.12);

  &__bar {
    display: flex;
    align-items: center;
    gap: 6px;
    height: 28px;
    padding: 0 10px;
    background: #f1f5f9;
    border-bottom: 1px solid rgba(15, 23, 42, 0.08);
  }

  &__dot {
    flex: none;
    width: 9px;
    height: 9px;
    border-radius: 50%;
  }

  &__url {
    flex: 1;
    max-width: 60%;
    margin-left: 10px;
    padding: 2px 10px;
    border-radius: 999px;
    background: #fff;
    color: #64748b;
    font-size: 11px;
  }

  &__body {
    position: relative;
  }
}

.body--dark .browser {
  border-color: rgba(255, 255, 255, 0.08);
  background: #1e293b;

  .browser__bar {
    background: #0f172a;
    border-bottom-color: rgba(255, 255, 255, 0.06);
  }

  .browser__url {
    background: #1e293b;
    color: #94a3b8;
  }
}
</style>
