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
          <p class="blurb">{{ ui.status.intro }}</p>
          <a class="top-link mono" href="#top">↑ {{ ui.footer.backToTop }}</a>
        </div>

        <nav class="footer-nav" :aria-label="ui.footer.linksTitle">
          <p class="label">{{ ui.footer.linksTitle }}</p>
          <a href="#status" :style="{ '--footer-accent': 'var(--signal-cyan)' }">{{ ui.nav.status }}</a>
          <a href="#features" :style="{ '--footer-accent': 'var(--signal-amber)' }">{{ ui.nav.features }}</a>
          <a href="#content" :style="{ '--footer-accent': 'var(--signal-magenta)' }">{{ ui.nav.simple }}</a>
          <a href="#content" :style="{ '--footer-accent': 'var(--signal-green)' }">{{ ui.nav.advanced }}</a>
          <a href="#content" :style="{ '--footer-accent': 'var(--signal-violet)' }">{{ ui.nav.ranking }}</a>
          <a href="#faq" :style="{ '--footer-accent': 'var(--signal-red)' }">{{ ui.nav.faq }}</a>
        </nav>

        <div class="meta">
          <p class="label">{{ ui.footer.license }}</p>
          <p class="license">{{ license }}</p>
          <p class="muted">{{ ui.footer.licenseNote }}</p>
        </div>
      </div>

      <div class="bottom">
        <p class="muted">© {{ year }} Blackwall · {{ license }}</p>
        <a class="footer-discord muted" href="https://discord.gg/eeuYhcP3av" target="_blank" rel="noreferrer noopener">
          {{ ui.footer.discord }}
        </a>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  position: relative;
  padding: 3.25rem 0 2.5rem;
  background: linear-gradient(180deg, transparent, rgba(18, 18, 18, 0.8));
}

.site-footer::before {
  content: '';
  position: absolute;
  inset: 0 0 auto;
  height: 1px;
  background: linear-gradient(90deg, var(--signal-cyan), var(--signal-amber), var(--signal-magenta), var(--signal-violet), var(--signal-red));
  opacity: 0.7;
}

.row {
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) minmax(0, 0.6fr) minmax(0, 0.7fr) minmax(0, 0.9fr);
  gap: 2rem;
  padding-bottom: 2rem;
  border-bottom: 1px solid var(--border);
}

.wordmark {
  font-family: var(--display);
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.16em;
  font-size: 0.95rem;
  text-shadow: 0 0 16px rgba(229, 9, 20, 0.3);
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
  color: var(--signal-cyan);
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

.footer-nav .label {
  color: var(--signal-cyan);
}

.footer-nav a {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  color: var(--muted);
  transition: color 0.05s steps(1);
}

.footer-nav a::before {
  content: '';
  width: 5px;
  height: 5px;
  flex: none;
  background: var(--footer-accent, var(--signal-cyan));
  box-shadow: 0 0 7px color-mix(in srgb, var(--footer-accent, var(--signal-cyan)) 65%, transparent);
}

.footer-nav a:hover {
  color: var(--footer-accent, var(--signal-cyan));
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

.meta .label {
  color: var(--signal-amber);
}

.meta .muted {
  margin-top: 0.35rem;
}

.footer-discord:hover {
  color: var(--signal-cyan);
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
