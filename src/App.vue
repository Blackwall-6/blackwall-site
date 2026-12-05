<script setup lang="ts">
import { ref, computed } from 'vue'
import type { SiteData } from './content/types'
import progressSvg from './assets/progress.svg?url'

interface Props {
  initialLang: 'pt' | 'en'
  data: SiteData
}

const props = defineProps<Props>()
const lang = ref<'pt' | 'en'>(props.initialLang)
const activeTab = ref<'simple' | 'advanced' | 'ranking'>('simple')

const currentTab = computed(() => props.data.tabs[activeTab.value])
const currentLang = computed(() => props.data.languages[lang.value])

function switchTab(tab: 'simple' | 'advanced' | 'ranking') {
  activeTab.value = tab
}

function toggleLang() {
  lang.value = lang.value === 'pt' ? 'en' : 'pt'
}
</script>

<template>
  <div class="container">
    <header class="header">
      <h1>{{ currentLang.projectName }}</h1>
      <p class="tagline">{{ currentLang.projectTagline }}</p>
      <button @click="toggleLang">{{ currentLang.languageToggle }}</button>
    </header>

    <nav class="tabs">
      <button
        v-for="tab in ['simple', 'advanced', 'ranking']"
        :key="tab"
        :class="{ active: activeTab === tab }"
        @click="switchTab(tab)"
      >
        {{ currentLang[tab + 'Tab'] }}
      </button>
    </nav>

    <main class="content">
      <h2>{{ currentTab.title }}</h2>
      <p>{{ currentTab.intro }}</p>

      <section v-for="section in currentTab.sections" :key="section.id" class="section">
        <h3>{{ section.heading }}</h3>
        <p v-for="p in section.paragraphs" :key="p">{{ p }}</p>
        <pre v-if="section.code">{{ section.code }}</pre>
      </section>
    </main>

    <footer class="footer">
      <img :src="progressSvg" alt="Progress" />
      <p>Licença {{ currentLang === props.data.languages.pt ? 'GPL-3.0-or-later' : 'GPL-3.0-or-later' }}</p>
    </footer>
  </div>
</template>

<style scoped>
.container {
  font-family: system-ui, -apple-system, sans-serif;
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
}
.header {
  margin-bottom: 2rem;
}
.header h1 {
  font-size: 2rem;
  margin: 0;
}
.tagline {
  color: #666;
  margin: 0.5rem 0;
}
.tabs {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 2rem;
}
.tabs button {
  padding: 0.5rem 1rem;
  border: 1px solid #ccc;
  background: #fff;
  cursor: pointer;
}
.tabs button.active {
  background: #2563eb;
  color: #fff;
  border-color: #2563eb;
}
.section {
  margin-bottom: 1.5rem;
}
.section h3 {
  margin-top: 0;
}
.footer {
  margin-top: 2rem;
  padding-top: 1rem;
  border-top: 1px solid #eee;
  font-size: 0.9rem;
  color: #666;
}
</style>
