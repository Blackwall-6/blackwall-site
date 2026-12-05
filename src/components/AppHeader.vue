<script setup lang="ts">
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

const links = [
  { href: '#status', label: props.ui.nav.status, tab: null },
  { href: '#content', label: props.ui.nav.simple, tab: 'simple' },
  { href: '#content', label: props.ui.nav.advanced, tab: 'advanced' },
  { href: '#content', label: props.ui.nav.ranking, tab: 'ranking' },
] as { href: string; label: string; tab: TabId | null }[]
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
      </a>

      <nav class="links" aria-label="Primary">
        <a
          v-for="link in links"
          :key="link.label"
          :href="link.href"
          @click="link.tab && emit('select-tab', link.tab)"
        >
          {{ link.label }}
        </a>
        <a class="source" href="https://github.com/Blackwall-6" target="_blank" rel="noreferrer noopener">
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

.links {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  margin-left: auto;
  font-size: 0.87rem;
}

.links a {
  color: var(--muted);
  transition: color 0.15s ease;
}

.links a:hover {
  color: var(--text);
  text-decoration: none;
}

.links .source {
  color: var(--text);
  border: 1px solid var(--border-strong);
  border-radius: 999px;
  padding: 0.32rem 0.8rem;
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

@media (max-width: 860px) {
  .links {
    gap: 1rem;
    font-size: 0.82rem;
  }
}

@media (max-width: 720px) {
  .links a:not(.source) {
    display: none;
  }
}
</style>
