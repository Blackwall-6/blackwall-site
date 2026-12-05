<script setup lang="ts">
import type { UiStrings } from '../content/types'

defineProps<{
  ui: UiStrings
}>()

const DISCORD = 'https://discord.gg/eeuYhcP3av'
const REPO = 'https://github.com/Blackwall-6/blackwall-site'
</script>

<template>
  <section id="contribute" class="contribute" aria-labelledby="contribute-title">
    <div class="wrap">
      <div class="band">
        <header class="head">
          <p class="eyebrow">{{ ui.contribute.eyebrow }}</p>
          <h2 id="contribute-title">{{ ui.contribute.title }}</h2>
          <p class="intro">{{ ui.contribute.intro }}</p>
        </header>

        <div class="cta">
          <a class="btn solid" :href="DISCORD" target="_blank" rel="noreferrer noopener">
            {{ ui.contribute.ctaDiscord }}
          </a>
          <a class="btn" href="#status">{{ ui.contribute.ctaStatus }}</a>
          <a class="btn" :href="REPO" target="_blank" rel="noreferrer noopener">
            {{ ui.contribute.ctaSite }}
          </a>
        </div>
      </div>

      <div class="columns">
        <div class="steps">
          <p class="label">{{ ui.contribute.stepsTitle }}</p>
          <ol class="step-list">
            <li v-for="(step, index) in ui.contribute.steps" :key="step.title">
              <span class="num mono">{{ String(index + 1).padStart(2, '0') }}</span>
              <span class="step-body">
                <span class="step-title">{{ step.title }}</span>
                <span class="step-text">{{ step.body }}</span>
              </span>
            </li>
          </ol>
        </div>

        <div class="side">
          <div class="terminal">
            <div class="terminal-head">
              <span class="lights" aria-hidden="true"><i></i><i></i><i></i></span>
              <span class="terminal-title mono">{{ ui.contribute.boardTitle }}</span>
            </div>
            <dl class="board">
              <div v-for="row in ui.contribute.boardRows" :key="row.label" class="board-row">
                <dt class="board-label mono">{{ row.label }}</dt>
                <dd class="board-value">{{ row.value }}</dd>
              </div>
            </dl>
            <p class="note">{{ ui.contribute.boardNote }}</p>
          </div>

          <div class="rules">
            <p class="label">{{ ui.contribute.rulesTitle }}</p>
            <ul class="rule-list" role="list">
              <li v-for="rule in ui.contribute.rules" :key="rule">{{ rule }}</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contribute {
  padding: 3.75rem 0;
  border-bottom: 1px solid var(--border);
}

.band {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 2rem;
  flex-wrap: wrap;
  padding: 1.75rem 1.85rem;
  border: 1px solid var(--border-strong);
  border-radius: var(--radius);
  background:
    radial-gradient(120% 140% at 0% 0%, rgba(229, 9, 20, 0.14), transparent 62%),
    linear-gradient(180deg, var(--panel-2), var(--panel));
}

.head {
  max-width: 58ch;
}

h2 {
  font-size: clamp(1.5rem, 2.6vw, 2rem);
  margin-top: 0.6rem;
}

.intro {
  color: var(--muted);
  margin-top: 0.7rem;
  font-size: 0.95rem;
}

.cta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}

.btn {
  border: 1px solid var(--accent);
  padding: 0.6rem 1rem;
  font-family: var(--mono);
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text);
  background: var(--panel);
  transition:
    border-color 0.05s steps(1),
    color 0.05s steps(1),
    background 0.05s steps(1);
}

.btn:hover {
  text-decoration: none;
  border-color: var(--warm);
  background: var(--warm);
  color: #080808;
}

.btn.solid {
  background: var(--accent);
  border-color: var(--accent);
  color: #080808;
}

.btn.solid:hover {
  background: var(--warm);
  color: #080808;
}

.columns {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 2.25rem;
  margin-top: 2.25rem;
}

.steps,
.side {
  min-width: 0;
}

.label {
  font-family: var(--mono);
  font-size: 0.66rem;
  letter-spacing: 0.13em;
  text-transform: uppercase;
  color: var(--faint);
  margin-bottom: 0.85rem;
}

.step-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
}

.step-list li {
  display: grid;
  grid-template-columns: 2rem minmax(0, 1fr);
  gap: 0.75rem;
  position: relative;
}

.num {
  font-size: 0.68rem;
  letter-spacing: 0.08em;
  color: var(--accent);
  border: 1px solid var(--border-strong);
  border-radius: 0;
  height: 1.55rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.step-body {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.step-title {
  font-size: 0.92rem;
  font-weight: 550;
}

.step-text {
  font-size: 0.86rem;
  color: var(--muted);
  line-height: 1.65;
}

.terminal {
  min-width: 0;
  border: 1px solid var(--border);
  border-radius: 0;
  background: #0b0b0b;
  overflow: hidden;
}

.terminal-head {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  padding: 0.55rem 0.85rem;
  border-bottom: 1px solid var(--border);
  background: rgba(23, 23, 23, 0.8);
}

.lights {
  display: inline-flex;
  gap: 0.3rem;
}

.lights i {
  width: 7px;
  height: 7px;
  background: var(--border-strong);
}

.lights i:first-child {
  background: #f8717180;
}

.lights i:nth-child(2) {
  background: #eeb26480;
}

.lights i:nth-child(3) {
  background: #4ade8080;
}

.terminal-title {
  font-size: 0.66rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--faint);
}

.board {
  margin: 0;
  padding: 0.95rem 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
}

.board-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
  margin: 0;
  padding-bottom: 0.45rem;
  border-bottom: 1px solid var(--border);
}

.board-row:last-child {
  padding-bottom: 0;
  border-bottom: 0;
}

.board-label {
  color: var(--faint);
  font-size: 0.62rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.board-value {
  margin: 0;
  color: var(--text);
  font-size: 0.82rem;
  text-align: right;
}

.note {
  padding: 0 1rem 0.9rem;
  font-size: 0.74rem;
  color: var(--faint);
}

.rules {
  margin-top: 1.5rem;
}

.rule-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.rule-list li {
  position: relative;
  padding-left: 1.1rem;
  font-size: 0.85rem;
  color: var(--muted);
  line-height: 1.6;
}

.rule-list li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.5rem;
  width: 5px;
  height: 5px;
  background: var(--warm);
  box-shadow: 0 0 7px rgba(255, 31, 41, 0.8);
}

@media (max-width: 900px) {
  .contribute {
    padding: 2.75rem 0;
  }
  .columns {
    grid-template-columns: minmax(0, 1fr);
    gap: 1.75rem;
  }
  .band {
    padding: 1.4rem 1.25rem;
  }
}
</style>
