<script setup lang="ts">
const { frontmatter = {} } = defineProps<{ frontmatter?: Record<string, any> }>()
</script>

<template>
  <div class="slidev-layout riga-theme" :class="frontmatter.class">
    <div class="riga-surface">
      <slot />
    </div>
  </div>
</template>
