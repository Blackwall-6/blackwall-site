<script setup lang="ts">
import { computed } from 'vue'
import type { StatusData, UiStrings } from '../content/types'

const props = defineProps<{
  ui: UiStrings
  status: StatusData
}>()

const gatesTotal = computed(() => props.status.gates.length)
const gatesPassing = computed(() => props.status.gates.filter((gate) => gate.state === 'pass').length)
</script>

<template>
  <section class="hero">
    <div class="glow" aria-hidden="true"></div>
    <div class="wrap">
      <div class="grid">
        <div class="copy">
          <p class="eyebrow live">
            <span class="pip" aria-hidden="true"></span>
            {{ ui.hero.eyebrow }}
          </p>
          <h1>
            {{ ui.hero.title }}
            <span class="accent">{{ ui.hero.titleAccent }}</span>
          </h1>
          <p class="lead">{{ ui.hero.lead }}</p>

          <ul class="chips" role="list">
            <li class="chip accent">
              {{ ui.hero.stageWord }} {{ status.stage.current }} {{ ui.hero.ofWord }} {{ status.stage.total }}
            </li>
            <li class="chip">{{ ui.hero.core }}</li>
            <li class="chip">{{ ui.hero.license }}</li>
          </ul>

          <div class="actions">
            <a class="btn primary" href="#status">
              {{ ui.nav.status }}
              <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                <path d="M8 3v8M4.5 7.5 8 11l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </a>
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

      <dl class="stats">
        <div class="stat">
          <dt>{{ ui.hero.statStages }}</dt>
          <dd>
            {{ status.stage.current }}<span class="of">/{{ status.stage.total }}</span>
          </dd>
        </div>
        <div class="stat">
          <dt>{{ ui.hero.statTasks }}</dt>
          <dd>
            {{ status.totals.done }}<span class="of">/{{ status.totals.total }}</span>
          </dd>
        </div>
        <div class="stat">
          <dt>{{ ui.hero.statGates }}</dt>
          <dd class="ok">{{ gatesPassing }}<span class="of">/{{ gatesTotal }}</span></dd>
        </div>
        <div class="stat wide">
          <dt>{{ ui.hero.statStack }}</dt>
          <dd class="stack mono">{{ ui.hero.statStackValue }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  padding: 3.5rem 0 0;
  border-bottom: 1px solid var(--border);
  overflow: hidden;
}

.glow {
  position: absolute;
  inset: -30% -10% auto 40%;
  height: 34rem;
  background:
    radial-gradient(closest-side, rgba(91, 200, 242, 0.16), transparent 70%),
    radial-gradient(closest-side at 30% 40%, rgba(238, 178, 100, 0.12), transparent 72%);
  filter: blur(10px);
  pointer-events: none;
}

.grid {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) minmax(0, 0.82fr);
  gap: 3.25rem;
  align-items: start;
}

.eyebrow.live {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1.1rem;
  color: var(--muted);
}

.pip {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--ok);
  box-shadow: 0 0 0 4px rgba(74, 222, 128, 0.13);
}

h1 {
  font-size: clamp(2.15rem, 4.9vw, 3.75rem);
  line-height: 1.04;
  letter-spacing: -0.04em;
  max-width: 24ch;
  text-wrap: balance;
}

.accent {
  display: block;
  background: linear-gradient(96deg, #8fd9f7 0%, var(--accent) 42%, #a7b8ff 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.lead {
  margin-top: 1.35rem;
  max-width: 56ch;
  color: var(--muted);
  font-size: 1.03rem;
  line-height: 1.7;
}

.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  list-style: none;
  padding: 0;
  margin: 1.7rem 0 0;
}

.chip {
  font-family: var(--mono);
  font-size: 0.72rem;
  letter-spacing: 0.04em;
  color: var(--muted);
  border: 1px solid var(--border-strong);
  border-radius: 999px;
  padding: 0.28rem 0.7rem;
  background: rgba(14, 20, 29, 0.6);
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
  gap: 0.45rem;
  border-radius: 9px;
  padding: 0.66rem 1.2rem;
  font-size: 0.9rem;
  font-weight: 550;
  transition:
    background 0.15s ease,
    border-color 0.15s ease,
    color 0.15s ease,
    transform 0.15s ease;
}

.btn:hover {
  text-decoration: none;
}

.btn svg {
  width: 0.95rem;
  height: 0.95rem;
}

.btn.primary {
  background: var(--accent);
  color: #04141c;
}

.btn.primary:hover {
  background: #7ad6f7;
  transform: translateY(-1px);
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
  position: relative;
  background: linear-gradient(180deg, var(--panel-2), var(--panel));
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 1rem 1.1rem 1.25rem;
  box-shadow: 0 30px 70px -34px rgba(0, 0, 0, 0.95);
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

.stats {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 0.7fr)) minmax(0, 1.3fr);
  gap: 1px;
  margin: 3rem 0 0;
  background: var(--border);
  border: 1px solid var(--border);
  border-bottom: 0;
  border-radius: var(--radius) var(--radius) 0 0;
  overflow: hidden;
}

.stat {
  background: rgba(10, 14, 21, 0.92);
  padding: 1rem 1.35rem 1.1rem;
}

.stat dt {
  font-family: var(--mono);
  font-size: 0.66rem;
  letter-spacing: 0.13em;
  text-transform: uppercase;
  color: var(--faint);
}

.stat dd {
  margin: 0.3rem 0 0;
  font-size: 1.55rem;
  font-weight: 650;
  letter-spacing: -0.03em;
  line-height: 1.15;
}

.stat dd .of {
  color: var(--faint);
  font-size: 0.95rem;
  font-weight: 500;
  margin-left: 0.1rem;
}

.stat dd.ok {
  color: var(--ok);
}

.stat dd.stack {
  font-size: 0.86rem;
  font-weight: 500;
  letter-spacing: 0.02em;
  color: var(--text);
  padding-top: 0.45rem;
}

@media (max-width: 900px) {
  .grid {
    grid-template-columns: 1fr;
    gap: 2.25rem;
  }
  .hero {
    padding: 2.6rem 0 0;
  }
  h1 {
    max-width: 26ch;
  }
  .stats {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .stat.wide {
    grid-column: 1 / -1;
    border-top: 1px solid var(--border);
  }
}

@media (max-width: 460px) {
  .stat dd {
    font-size: 1.3rem;
  }
}
</style>
