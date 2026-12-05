<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { pt, en } from './content'
import progressSvg from './assets/progress.svg?url'

interface Props {
  initialLang: 'pt' | 'en'
}

const props = defineProps<Props>()
const lang = ref<'pt' | 'en'>(props.initialLang)
const activeTab = ref<'simple' | 'advanced' | 'ranking'>('simple')

const LICENSE = 'GPL-3.0-or-later'

const data = computed(() => (lang.value === 'pt' ? pt : en))
const currentTab = computed(() => data.value.tabs[activeTab.value])
const currentLang = computed(() => data.value.languages[lang.value])

watch(lang, (value) => {
  document.documentElement.lang = value === 'pt' ? 'pt-BR' : 'en'
})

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
      <p>{{ lang === 'pt' ? 'Licença' : 'License' }} {{ LICENSE }}</p>
    </footer>
  </div>
</template>

<style scoped>
.container {
  font-family: system-ui, -apple-system, sans-serif;
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
  box-sizing: border-box;
  color: #111827;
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
  flex-wrap: wrap;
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
.footer img {
  display: block;
  max-width: 100%;
  height: auto;
}
@media (max-width: 480px) {
  .container {
    padding: 1.25rem;
  }
  .header h1 {
    font-size: 1.6rem;
  }
}
</style>
