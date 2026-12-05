<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import type { Lang, TabId, UiStrings } from '../content/types'

const props = defineProps<{
  ui: UiStrings
  lang: Lang
}>()

const emit = defineEmits<{
  (event: 'toggle-lang'): void
  (event: 'select-lang', lang: Lang): void
  (event: 'select-tab', tab: TabId): void
}>()

const links: { href: string; label: string; tab: TabId | null; section: string }[] = [
  { href: '#status', label: props.ui.nav.status, tab: null, section: 'status' },
  { href: '#content', label: props.ui.nav.simple, tab: 'simple', section: 'content' },
  { href: '#content', label: props.ui.nav.advanced, tab: 'advanced', section: 'content' },
  { href: '#content', label: props.ui.nav.ranking, tab: 'ranking', section: 'content' },
  { href: '#faq', label: props.ui.nav.faq, tab: null, section: 'faq' },
  { href: '#contribute', label: props.ui.nav.contribute, tab: null, section: 'contribute' },
]

const progress = ref(0)
const current = ref<string>('')
let frame = 0

function readProgress() {
  const doc = document.documentElement
  const max = doc.scrollHeight - window.innerHeight
  progress.value = max <= 0 ? 0 : Math.min(1, Math.max(0, window.scrollY / max))
  frame = 0
}

function onScroll() {
  if (frame) return
  frame = window.requestAnimationFrame(readProgress)
}

let observer: IntersectionObserver | null = null

onMounted(() => {
  readProgress()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll, { passive: true })

  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) current.value = entry.target.id
      }
    },
    { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
  )
  for (const id of ['status', 'content', 'faq', 'contribute']) {
    const el = document.getElementById(id)
    if (el) observer.observe(el)
  }
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  observer?.disconnect()
})
</script>

<template>
  <header class="site-header">
    <div class="wrap bar">
      <a class="brand" href="#top" :aria-label="ui.hero.title">
        <svg class="mark" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M3 5h18v4H3z" fill="currentColor" opacity="0.95" />
          <path d="M3 11h8v4H3z" fill="currentColor" opacity="0.7" />
          <path d="M13 11h8v4h-8z" fill="currentColor" opacity="0.7" />
          <path d="M3 17h18v2H3z" fill="currentColor" opacity="0.4" />
        </svg>
        <span class="wordmark">Blackwall</span>
        <span class="badge mono">x64</span>
      </a>

      <nav class="links" aria-label="Primary">
        <a
          v-for="link in links"
          :key="link.label"
          :href="link.href"
          :data-current="current === link.section && link.tab === null"
          @click="link.tab && emit('select-tab', link.tab)"
        >
          {{ link.label }}
        </a>
        <a class="source" href="https://github.com/Blackwall-6" target="_blank" rel="noreferrer noopener">
          <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
            <path
              d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38v-1.34c-2.23.48-2.7-1.07-2.7-1.07-.36-.93-.89-1.18-.89-1.18-.73-.5.06-.49.06-.49.8.06 1.23.83 1.23.83.71 1.22 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.03 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.24.54.73.54 1.48v2.2c0 .21.15.46.55.38A8 8 0 0 0 16 8c0-4.42-3.58-8-8-8Z"
              fill="currentColor"
            />
          </svg>
          {{ ui.nav.source }}
        </a>
      </nav>

      <button
        class="lang"
        type="button"
        :aria-label="`${ui.languageToggle}`"
        @click="emit('toggle-lang')"
      >
        <span :class="{ on: lang === 'en' }" @click.stop="emit('select-lang', 'en')">EN</span>
        <span class="sep" aria-hidden="true">/</span>
        <span :class="{ on: lang === 'pt' }" @click.stop="emit('select-lang', 'pt')">PT</span>
      </button>
    </div>
    <div class="progress" aria-hidden="true">
      <span :style="{ transform: `scaleX(${progress})` }"></span>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 10;
  background: rgba(7, 10, 15, 0.82);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border);
}

.bar {
  display: flex;
  align-items: center;
  gap: 1.25rem;
  height: 4rem;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  color: var(--text);
  text-decoration: none;
  flex: none;
}

.brand:hover {
  text-decoration: none;
}

.mark {
  width: 1.35rem;
  height: 1.35rem;
  color: var(--accent);
}

.wordmark {
  font-weight: 650;
  letter-spacing: -0.01em;
  font-size: 1.02rem;
}

.badge {
  font-size: 0.6rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--faint);
  border: 1px solid var(--border);
  border-radius: 4px;
  padding: 0.05rem 0.3rem;
}

.links {
  display: flex;
  align-items: center;
  gap: 1.35rem;
  margin-left: auto;
  font-size: 0.86rem;
}

.links a {
  color: var(--muted);
  transition: color 0.15s ease;
}

.links a:hover {
  color: var(--text);
  text-decoration: none;
}

.links a[data-current='true'] {
  color: var(--text);
  position: relative;
}

.links a[data-current='true']::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: -0.45rem;
  height: 2px;
  border-radius: 2px;
  background: var(--accent);
}

.links .source {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  color: var(--text);
  border: 1px solid var(--border-strong);
  border-radius: 999px;
  padding: 0.3rem 0.75rem;
}

.links .source svg {
  width: 0.85rem;
  height: 0.85rem;
  opacity: 0.8;
}

.links .source:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.lang {
  display: inline-flex;
  align-items: center;
  gap: 0.15rem;
  background: none;
  border: none;
  color: var(--faint);
  font-family: var(--mono);
  font-size: 0.74rem;
  letter-spacing: 0.08em;
  cursor: pointer;
  padding: 0.4rem 0;
  flex: none;
}

.lang span {
  padding: 0.15rem 0.3rem;
  border-radius: 4px;
  transition: color 0.15s ease;
}

.lang span.on {
  color: var(--accent);
  background: var(--accent-dim);
  text-decoration: none;
}

.lang span:not(.sep):hover {
  color: var(--text);
}

.lang .sep {
  color: var(--border-strong);
  padding: 0;
}

.progress {
  height: 2px;
  background: transparent;
}

.progress span {
  display: block;
  height: 100%;
  transform-origin: 0 50%;
  transform: scaleX(0);
  background: linear-gradient(90deg, var(--accent), #a7b8ff);
  transition: transform 0.1s linear;
}

@media (max-width: 1080px) {
  .links {
    gap: 0.95rem;
    font-size: 0.82rem;
  }
}

@media (max-width: 900px) {
  .links a:nth-child(5),
  .links a:nth-child(6) {
    display: none;
  }
}

@media (max-width: 720px) {
  .links a:not(.source) {
    display: none;
  }
  .badge {
    display: none;
  }
}
</style>
