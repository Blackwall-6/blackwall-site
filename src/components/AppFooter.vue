<script setup lang="ts">
import type { UiStrings } from '../content/types'

defineProps<{
  ui: UiStrings
  license: string
}>()

const year = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer">
    <div class="wrap">
      <div class="row">
        <div class="brand-block">
          <p class="wordmark">Blackwall</p>
          <p class="tagline">{{ ui.hero.eyebrow }}</p>
        </div>

        <nav class="footer-nav" :aria-label="ui.footer.linksTitle">
          <p class="label">{{ ui.footer.linksTitle }}</p>
          <a href="#status">{{ ui.nav.status }}</a>
          <a href="#content">{{ ui.nav.simple }}</a>
          <a href="#content">{{ ui.nav.advanced }}</a>
          <a href="https://github.com/Blackwall-6" target="_blank" rel="noreferrer noopener">GitHub</a>
        </nav>

        <div class="meta">
          <p class="label">{{ ui.footer.license }}</p>
          <p class="license">{{ license }}</p>
          <p class="muted">{{ ui.footer.licenseNote }}</p>
        </div>
      </div>

      <div class="bottom">
        <p class="muted">© {{ year }} Blackwall</p>
        <p class="muted">{{ ui.footer.built }}</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  padding: 3rem 0 2.5rem;
}

.row {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.6fr) minmax(0, 1fr);
  gap: 2rem;
  padding-bottom: 2rem;
  border-bottom: 1px solid var(--border);
}

.wordmark {
  font-weight: 650;
  letter-spacing: -0.01em;
}

.tagline {
  font-family: var(--mono);
  font-size: 0.72rem;
  color: var(--faint);
  margin-top: 0.35rem;
}

.label {
  font-family: var(--mono);
  font-size: 0.66rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--faint);
  margin-bottom: 0.6rem;
}

.footer-nav {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  font-size: 0.86rem;
}

.footer-nav a {
  color: var(--muted);
}

.footer-nav a:hover {
  color: var(--accent);
}

.license {
  font-family: var(--mono);
  font-size: 0.82rem;
  color: var(--text);
}

.muted {
  color: var(--faint);
  font-size: 0.78rem;
  line-height: 1.6;
}

.meta .muted {
  margin-top: 0.35rem;
}

.bottom {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.75rem;
  padding-top: 1.25rem;
}

@media (max-width: 820px) {
  .row {
    grid-template-columns: 1fr 1fr;
  }
  .brand-block {
    grid-column: 1 / -1;
  }
}
</style>
