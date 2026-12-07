<script setup lang="ts">
import type { TabId, UiStrings } from '../content/types'

defineProps<{
  ui: UiStrings
  license: string
}>()

const emit = defineEmits<{
  (event: 'select-tab', tab: TabId): void
}>()

const SITE_REPO = 'https://github.com/Blackwall-6/blackwall-site'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer">
    <div class="wrap">
      <div class="row">
        <div class="brand-block">
          <p class="wordmark">Blackwall</p>
          <p class="tagline">{{ ui.footer.tagline }}</p>
          <p class="blurb">{{ ui.footer.blurb }}</p>
          <a class="top-link mono" href="#top">↑ {{ ui.footer.backToTop }}</a>
        </div>

        <nav class="footer-nav" :aria-label="ui.footer.linksTitle">
          <p class="label">{{ ui.footer.linksTitle }}</p>
          <a href="#status">{{ ui.nav.status }}</a>
          <a href="#features">{{ ui.nav.features }}</a>
          <a href="#content" @click="emit('select-tab', 'simple')">{{ ui.nav.simple }}</a>
          <a href="#content" @click="emit('select-tab', 'advanced')">{{ ui.nav.advanced }}</a>
          <a href="#faq">{{ ui.nav.faq }}</a>
          <a href="#contribute">{{ ui.nav.contribute }}</a>
        </nav>

        <div class="meta">
          <p class="label">{{ ui.footer.license }}</p>
          <p class="license">{{ license }}</p>
          <p class="muted">{{ ui.footer.licenseNote }}</p>
        </div>
      </div>

      <div class="bottom">
        <p class="muted">© {{ year }} Blackwall · {{ license }}</p>
        <ul class="bottom-links" role="list">
          <li>
            <a class="muted" :href="SITE_REPO" target="_blank" rel="noreferrer noopener">{{ ui.footer.siteRepo }}</a>
          </li>
          <li>
            <a class="footer-discord muted" href="https://discord.gg/eeuYhcP3av" target="_blank" rel="noreferrer noopener">
              {{ ui.footer.discord }}
            </a>
          </li>
        </ul>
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
  background: linear-gradient(90deg, var(--signal-cyan), var(--signal-violet), var(--faint));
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
  padding: 0.28rem 0.7rem;
  border: 1px solid var(--border);
  border-radius: var(--radius-pill);
  font-size: 0.7rem;
  letter-spacing: 0.06em;
  color: var(--faint);
}

.top-link:hover {
  border-color: var(--border-strong);
  color: var(--text);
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
  border-radius: var(--radius-pill);
  background: var(--signal-cyan);
  box-shadow: 0 0 7px color-mix(in srgb, var(--signal-cyan) 65%, transparent);
}

.footer-nav a:nth-of-type(3n + 2)::before {
  background: var(--signal-violet);
  box-shadow: 0 0 7px color-mix(in srgb, var(--signal-violet) 65%, transparent);
}

.footer-nav a:nth-of-type(3n)::before {
  background: var(--faint);
  box-shadow: none;
}

.footer-nav a:hover {
  color: var(--text);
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
  color: var(--faint);
}

.meta .muted {
  margin-top: 0.35rem;
}

.footer-discord:hover {
  color: var(--text);
}

.bottom-links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1.1rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.bottom-links li {
  margin: 0;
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
