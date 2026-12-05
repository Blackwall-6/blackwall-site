<script setup lang="ts">
import type { UiStrings } from '../content/types'

defineProps<{
  ui: UiStrings
  license: string
}>()

const REPO = 'https://github.com/Blackwall-6/blackwall-site'
const year = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer">
    <div class="wrap">
      <div class="row">
        <div class="brand-block">
          <p class="wordmark">Blackwall</p>
          <p class="tagline">{{ ui.hero.eyebrow }}</p>
          <p class="blurb">{{ ui.status.intro }}</p>
          <a class="top-link mono" href="#top">↑ {{ ui.footer.backToTop }}</a>
        </div>

        <nav class="footer-nav" :aria-label="ui.footer.linksTitle">
          <p class="label">{{ ui.footer.linksTitle }}</p>
          <a href="#status">{{ ui.nav.status }}</a>
          <a href="#features">{{ ui.nav.features }}</a>
          <a href="#content">{{ ui.nav.simple }}</a>
          <a href="#content">{{ ui.nav.advanced }}</a>
          <a href="#content">{{ ui.nav.ranking }}</a>
          <a href="#faq">{{ ui.nav.faq }}</a>
        </nav>

        <nav class="footer-nav" :aria-label="ui.nav.contribute">
          <p class="label">{{ ui.nav.contribute }}</p>
          <a href="#contribute">{{ ui.contribute.ctaGuide }}</a>
          <a :href="`${REPO}/blob/main/CONTRIBUTING.md`" target="_blank" rel="noreferrer noopener">
            CONTRIBUTING.md
          </a>
          <a :href="`${REPO}/issues`" target="_blank" rel="noreferrer noopener">
            {{ ui.contribute.ctaIssues }}
          </a>
          <a :href="REPO" target="_blank" rel="noreferrer noopener">{{ ui.contribute.ctaRepo }}</a>
          <a href="https://github.com/Blackwall-6" target="_blank" rel="noreferrer noopener">GitHub org</a>
        </nav>

        <div class="meta">
          <p class="label">{{ ui.footer.license }}</p>
          <p class="license">{{ license }}</p>
          <p class="muted">{{ ui.footer.licenseNote }}</p>
        </div>
      </div>

      <div class="bottom">
        <p class="muted">© {{ year }} Blackwall · {{ license }}</p>
        <p class="muted">{{ ui.footer.built }}</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  padding: 3.25rem 0 2.5rem;
  background: linear-gradient(180deg, transparent, rgba(10, 14, 21, 0.7));
}

.row {
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) minmax(0, 0.6fr) minmax(0, 0.7fr) minmax(0, 0.9fr);
  gap: 2rem;
  padding-bottom: 2rem;
  border-bottom: 1px solid var(--border);
}

.wordmark {
  font-weight: 650;
  letter-spacing: -0.01em;
  font-size: 1.05rem;
}

.tagline {
  font-family: var(--mono);
  font-size: 0.72rem;
  color: var(--faint);
  margin-top: 0.35rem;
}

.blurb {
  color: var(--muted);
  font-size: 0.82rem;
  line-height: 1.6;
  margin-top: 0.85rem;
  max-width: 38ch;
}

.top-link {
  display: inline-block;
  margin-top: 1rem;
  font-size: 0.7rem;
  letter-spacing: 0.06em;
  color: var(--faint);
}

.top-link:hover {
  color: var(--accent);
  text-decoration: none;
}

.label {
  font-family: var(--mono);
  font-size: 0.66rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--faint);
  margin-bottom: 0.65rem;
}

.footer-nav {
  display: flex;
  flex-direction: column;
  gap: 0.36rem;
  font-size: 0.85rem;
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

@media (max-width: 900px) {
  .row {
    grid-template-columns: 1fr 1fr;
  }
  .brand-block {
    grid-column: 1 / -1;
  }
}

@media (max-width: 520px) {
  .row {
    grid-template-columns: 1fr;
  }
}
</style>
