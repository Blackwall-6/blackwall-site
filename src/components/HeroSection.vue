<script setup lang="ts">
import type { StatusData, UiStrings } from '../content/types'

defineProps<{
  ui: UiStrings
  status: StatusData
}>()
</script>

<template>
  <section class="hero">
    <div class="wrap grid">
      <div class="copy">
        <p class="eyebrow">{{ ui.hero.eyebrow }}</p>
        <h1>{{ ui.hero.title }}</h1>
        <p class="lead">{{ ui.hero.lead }}</p>

        <ul class="chips" role="list">
          <li class="chip accent">
            {{ ui.hero.stageWord }} {{ status.stage.current }} {{ ui.hero.ofWord }} {{ status.stage.total }}
          </li>
          <li class="chip">{{ ui.hero.core }}</li>
          <li class="chip">{{ ui.hero.license }}</li>
        </ul>

        <div class="actions">
          <a class="btn primary" href="#status">{{ ui.nav.status }}</a>
          <a class="btn ghost" href="#content">{{ ui.nav.advanced }}</a>
        </div>
      </div>

      <aside class="panel" aria-hidden="true">
        <div class="panel-head">
          <span class="dot"></span>
          <span class="mono">pipeline</span>
          <span class="hint">x64 · GDK</span>
        </div>
        <ol class="flow">
          <li>
            <span class="step">01</span>
            <span class="what">title.exe</span>
            <span class="note">x64, GDK</span>
          </li>
          <li>
            <span class="step">02</span>
            <span class="what">PE loader</span>
            <span class="note">sections, imports</span>
          </li>
          <li>
            <span class="step">03</span>
            <span class="what">D3D12.X → D3D12</span>
            <span class="note">device, queues</span>
          </li>
          <li>
            <span class="step">04</span>
            <span class="what">RDNA2 → DXIL</span>
            <span class="note">shaders</span>
          </li>
          <li class="last">
            <span class="step">05</span>
            <span class="what">Host GPU</span>
            <span class="note">frame presented</span>
          </li>
        </ol>
      </aside>
    </div>
  </section>
</template>

<style scoped>
.hero {
  padding: 4.5rem 0 3.5rem;
  border-bottom: 1px solid var(--border);
}

.grid {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.85fr);
  gap: 3rem;
  align-items: start;
}

.eyebrow {
  margin-bottom: 1rem;
}

h1 {
  font-size: clamp(2rem, 4.4vw, 3.1rem);
  max-width: 20ch;
  letter-spacing: -0.035em;
}

.lead {
  margin-top: 1.25rem;
  max-width: 54ch;
  color: var(--muted);
  font-size: 1.02rem;
}

.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  list-style: none;
  padding: 0;
  margin: 1.75rem 0 0;
}

.chip {
  font-family: var(--mono);
  font-size: 0.72rem;
  letter-spacing: 0.04em;
  color: var(--muted);
  border: 1px solid var(--border-strong);
  border-radius: 999px;
  padding: 0.28rem 0.7rem;
}

.chip.accent {
  color: var(--accent);
  border-color: rgba(91, 200, 242, 0.45);
  background: var(--accent-dim);
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 2rem;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  border-radius: 9px;
  padding: 0.62rem 1.15rem;
  font-size: 0.9rem;
  font-weight: 550;
  transition:
    background 0.15s ease,
    border-color 0.15s ease,
    color 0.15s ease;
}

.btn:hover {
  text-decoration: none;
}

.btn.primary {
  background: var(--accent);
  color: #04141c;
}

.btn.primary:hover {
  background: #7ad6f7;
}

.btn.ghost {
  color: var(--text);
  border: 1px solid var(--border-strong);
}

.btn.ghost:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.panel {
  background: linear-gradient(180deg, var(--panel-2), var(--panel));
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 1rem 1.1rem 1.25rem;
  box-shadow: 0 24px 60px -30px rgba(0, 0, 0, 0.9);
}

.panel-head {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  padding-bottom: 0.8rem;
  border-bottom: 1px solid var(--border);
  margin-bottom: 0.35rem;
}

.mono {
  font-family: var(--mono);
  font-size: 0.72rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--muted);
}

.hint {
  margin-left: auto;
  font-family: var(--mono);
  font-size: 0.7rem;
  color: var(--faint);
}

.dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--ok);
  box-shadow: 0 0 0 3px rgba(74, 222, 128, 0.14);
}

.flow {
  list-style: none;
  margin: 0;
  padding: 0;
}

.flow li {
  display: grid;
  grid-template-columns: 2rem 1fr;
  grid-template-areas:
    'step what'
    'step note';
  column-gap: 0.5rem;
  padding: 0.7rem 0 0.7rem 0;
  position: relative;
}

/* Connector between steps, drawn from the step number. */
.flow li:not(.last)::after {
  content: '';
  position: absolute;
  left: 0.62rem;
  top: 2.15rem;
  bottom: -0.15rem;
  width: 1px;
  background: linear-gradient(180deg, var(--border-strong), transparent);
}

.step {
  grid-area: step;
  font-family: var(--mono);
  font-size: 0.66rem;
  color: var(--accent);
  letter-spacing: 0.06em;
  padding-top: 0.18rem;
}

.what {
  grid-area: what;
  font-size: 0.9rem;
  color: var(--text);
}

.note {
  grid-area: note;
  font-family: var(--mono);
  font-size: 0.68rem;
  color: var(--faint);
  letter-spacing: 0.02em;
}

@media (max-width: 900px) {
  .grid {
    grid-template-columns: 1fr;
    gap: 2.25rem;
  }
  .hero {
    padding: 3rem 0 2.75rem;
  }
  h1 {
    max-width: 26ch;
  }
}
</style>
