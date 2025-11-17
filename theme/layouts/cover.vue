<script setup lang="ts">
const { frontmatter = {} } = defineProps<{ frontmatter?: Record<string, any> }>()
</script>

<template>
  <div class="slidev-layout riga-theme riga-cover">
    <div class="riga-surface">
      <div class="riga-cover__columns">
        <div class="riga-cover__intro">
          <p class="riga-badge" v-if="frontmatter.badge || frontmatter.brand">
            {{ frontmatter.badge || frontmatter.brand }}
          </p>
          <h1>{{ frontmatter.title }}</h1>
          <p class="riga-subtitle" v-if="frontmatter.subtitle">
            {{ frontmatter.subtitle }}
          </p>
          <p class="riga-meta" v-if="frontmatter.info || frontmatter.presenter">
            {{ frontmatter.info || frontmatter.presenter }}
          </p>
        </div>
        <div class="riga-cover__slot" v-if="$slots.default">
          <slot />
        </div>
      </div>
    </div>
  </div>
</template>
