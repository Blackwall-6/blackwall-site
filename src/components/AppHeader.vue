<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, withDefaults } from 'vue'
import type { Lang, TabId, UiStrings } from '../content/types'

const props = withDefaults(defineProps<{
  ui: UiStrings
  lang: Lang
  activeTab?: TabId
}>(), { activeTab: 'simple' })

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
const menuOpen = ref(false)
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

function onResize() {
  onScroll()
  if (window.innerWidth > 900) menuOpen.value = false
}

function toggleMenu() {
  menuOpen.value = !menuOpen.value
}

function closeMenu() {
  menuOpen.value = false
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') closeMenu()
}

let observer: IntersectionObserver | null = null

onMounted(() => {
  readProgress()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onResize, { passive: true })
  window.addEventListener('keydown', onKeydown)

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
  window.removeEventListener('resize', onResize)
  window.removeEventListener('keydown', onKeydown)
  observer?.disconnect()
})
</script>

<template>
  <header class="site-header">
    <div class="wrap bar">
      <a class="brand" href="#top" :aria-label="ui.hero.title" @click="closeMenu">
        <span class="monogram" aria-hidden="true">BW</span>
        <span class="wordmark">Blackwall</span>
        <span class="badge mono">x64</span>
      </a>

      <nav class="links" :aria-label="ui.a11y.primaryNav">
        <a
          v-for="link in links"
          :key="link.label"
          :href="link.href"
          :data-current="link.tab === null ? current === link.section : activeTab === link.tab"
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

      <button
        class="menu-toggle"
        type="button"
        :aria-expanded="menuOpen"
        aria-controls="mobile-nav"
        :aria-label="menuOpen ? ui.nav.close : ui.nav.menu"
        @click="toggleMenu"
      >
        <span>{{ menuOpen ? ui.nav.close : ui.nav.menu }}</span>
        <span class="menu-bars" aria-hidden="true"><i></i><i></i><i></i></span>
      </button>
    </div>

    <nav v-if="menuOpen" id="mobile-nav" class="mobile-nav" :aria-label="ui.a11y.primaryNav">
      <a
        v-for="(link, index) in links"
        :key="link.label"
        :href="link.href"
        :data-current="link.tab === null ? current === link.section : activeTab === link.tab"
        @click="closeMenu(); link.tab && emit('select-tab', link.tab)"
      >
        <span>{{ link.label }}</span>
        <span class="idx mono" aria-hidden="true">{{ String(index + 1).padStart(2, '0') }}</span>
      </a>
      <a
        class="mobile-source"
        href="https://github.com/Blackwall-6"
        target="_blank"
        rel="noreferrer noopener"
        @click="closeMenu"
      >
        <span>{{ ui.nav.source }}</span>
        <span class="idx mono" aria-hidden="true">↗</span>
      </a>
    </nav>

    <div class="progress" aria-hidden="true">
      <span :style="{ transform: `scaleX(${progress})` }"></span>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  /* Stay above the section wraps (z-10) so scrolling content never paints over
     the sticky header; stay below the skip-link (z-20) so a focused skip-link
     remains visible at the top-left. */
  z-index: 15;
  background: rgba(8, 8, 8, 0.94);
  backdrop-filter: blur(10px);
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
  gap: 0.6rem;
  color: var(--text);
  text-decoration: none;
  flex: none;
}

.brand:hover {
  text-decoration: none;
}

.monogram {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 1.85rem;
  height: 1.85rem;
  font-family: var(--display);
  font-weight: 900;
  font-size: 0.82rem;
  letter-spacing: -0.09em;
  color: var(--warm);
  border: 1px solid var(--accent);
  background: #0b0b0b;
  box-shadow:
    0 0 10px rgba(229, 9, 20, 0.28),
    inset 0 0 8px rgba(229, 9, 20, 0.14);
  text-shadow: 0 0 6px rgba(255, 31, 41, 0.85);
  overflow: hidden;
}

.monogram::after {
  content: "";
  position: absolute;
  inset: 1px;
  border-top: 1px solid rgba(255, 31, 41, 0.28);
  transform: skewX(-14deg);
  pointer-events: none;
}

.wordmark {
  font-family: var(--display);
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.16em;
  font-size: 0.86rem;
}

.badge {
  font-size: 0.58rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--faint);
  border: 1px solid var(--border-strong);
  padding: 0.06rem 0.3rem;
}

.links {
  display: flex;
  align-items: center;
  gap: 1.3rem;
  margin-left: auto;
  font-family: var(--mono);
  font-size: 0.68rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.links a {
  color: var(--faint);
  transition: color 0.05s steps(1);
}

.links a:hover {
  color: var(--warm);
  text-decoration: none;
}

.links a[data-current="true"] {
  color: var(--text);
  position: relative;
}

.links a[data-current="true"]::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: -0.5rem;
  height: 2px;
  background: var(--accent);
  box-shadow: 0 0 8px rgba(255, 31, 41, 0.75);
}

.links .source {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  color: var(--text);
  border: 1px solid var(--accent);
  padding: 0.3rem 0.7rem;
  background: transparent;
}

.links .source svg {
  width: 0.8rem;
  height: 0.8rem;
  opacity: 0.85;
}

.links .source:hover {
  background: var(--accent);
  color: #080808;
  text-decoration: none;
}

.lang {
  display: inline-flex;
  align-items: center;
  gap: 0.1rem;
  background: none;
  border: none;
  color: var(--faint);
  font-family: var(--mono);
  font-size: 0.7rem;
  letter-spacing: 0.08em;
  cursor: pointer;
  padding: 0.4rem 0;
  flex: none;
}

.lang span {
  padding: 0.12rem 0.3rem;
  transition: color 0.05s steps(1);
}

.lang span.on {
  color: #080808;
  background: var(--accent);
  text-decoration: none;
}

.lang span:not(.sep):hover {
  color: var(--text);
}

.lang .sep {
  color: var(--border-strong);
  padding: 0;
}

.menu-toggle {
  display: none;
  align-items: center;
  gap: 0.5rem;
  padding: 0.42rem 0.55rem;
  background: transparent;
  border: 1px solid var(--border-strong);
  color: var(--text);
  font-family: var(--mono);
  font-size: 0.62rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  cursor: pointer;
  flex: none;
  transition:
    border-color 0.05s steps(1),
    color 0.05s steps(1);
}

.menu-toggle:hover,
.menu-toggle[aria-expanded="true"] {
  border-color: var(--accent);
  color: var(--warm);
}

.menu-bars {
  display: inline-flex;
  flex-direction: column;
  gap: 2px;
  width: 11px;
}

.menu-bars i {
  display: block;
  height: 1px;
  background: currentColor;
}

.mobile-nav {
  display: none;
  border-top: 1px solid var(--border);
  background: rgba(8, 8, 8, 0.98);
  padding: 0.35rem 0 0.55rem;
}

.mobile-nav a {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.62rem 1.5rem;
  font-family: var(--mono);
  font-size: 0.72rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--faint);
  border-left: 2px solid transparent;
}

.mobile-nav a:hover,
.mobile-nav a[data-current="true"] {
  color: var(--warm);
  background: rgba(229, 9, 20, 0.07);
  border-left-color: var(--accent);
  text-decoration: none;
}

.mobile-nav .idx {
  font-size: 0.56rem;
  color: var(--border-strong);
}

.mobile-nav .mobile-source {
  margin-top: 0.3rem;
  border-top: 1px solid var(--border);
  color: var(--text);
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
  background: linear-gradient(90deg, var(--accent), var(--warm));
  box-shadow: 0 0 10px rgba(255, 31, 41, 0.55);
  transition: transform 0.1s linear;
}

@media (max-width: 1080px) {
  .links {
    gap: 0.9rem;
    font-size: 0.64rem;
  }
}

@media (max-width: 900px) {
  .links {
    display: none;
  }
  .lang {
    margin-left: auto;
  }
  .menu-toggle {
    display: inline-flex;
  }
  .mobile-nav {
    display: block;
  }
}

@media (max-width: 720px) {
  .badge {
    display: none;
  }
}
</style>
