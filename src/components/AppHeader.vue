<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, withDefaults } from 'vue'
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

const DISCORD = 'https://discord.gg/eeuYhcP3av'

const links = computed<{ href: string; label: string; tab: TabId | null; section: string }[]>(() => [
  { href: '#status', label: props.ui.nav.status, tab: null, section: 'status' },
  { href: '#content', label: props.ui.nav.simple, tab: 'simple', section: 'content' },
  { href: '#content', label: props.ui.nav.advanced, tab: 'advanced', section: 'content' },
  { href: '#content', label: props.ui.nav.ranking, tab: 'ranking', section: 'content' },
  { href: '#faq', label: props.ui.nav.faq, tab: null, section: 'faq' },
  { href: '#contribute', label: props.ui.nav.contribute, tab: null, section: 'contribute' },
])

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
        <a
          class="discord"
          :href="DISCORD"
          target="_blank"
          rel="noreferrer noopener"
          :aria-label="ui.a11y.discord"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path
              d="M20.317 4.369a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.211.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.6 12.6 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.056 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.1 13.1 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.291a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.009c.12.099.246.198.373.292a.077.077 0 0 1-.006.127 12.3 12.3 0 0 1-1.873.891.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.84 19.84 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.331c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"
              fill="currentColor"
            />
          </svg>
          {{ ui.nav.discord }}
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
      <a
        class="mobile-discord"
        :href="DISCORD"
        target="_blank"
        rel="noreferrer noopener"
        :aria-label="ui.a11y.discord"
        @click="closeMenu"
      >
        <span>{{ ui.nav.discord }}</span>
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

.links .discord {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  color: #080808;
  background: var(--warm);
  border: 1px solid var(--warm);
  padding: 0.3rem 0.7rem;
}

.links .discord svg {
  width: 0.9rem;
  height: 0.9rem;
}

.links .discord:hover {
  background: var(--accent);
  border-color: var(--accent);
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

.mobile-nav .mobile-discord {
  margin-top: 0.3rem;
  border-top: 1px solid var(--border);
  color: var(--warm);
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
