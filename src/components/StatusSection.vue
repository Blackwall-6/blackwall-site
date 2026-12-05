<script setup lang="ts">
import { computed } from 'vue'
import type { Lang, StatusData, UiStrings } from '../content/types'

const props = defineProps<{
  ui: UiStrings
  status: StatusData
  lang: Lang
}>()

const locale = computed(() => (props.lang === 'pt' ? 'pt-PT' : 'en-GB'))

const updatedLabel = computed(() => {
  const date = new Date(`${props.status.updated}T00:00:00Z`)
  if (Number.isNaN(date.getTime())) return props.status.updated
  return new Intl.DateTimeFormat(locale.value, {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date)
})

const ciTime = computed(() => {
  const raw = props.status.ci.at
  if (!raw) return null
  const date = new Date(raw)
  if (Number.isNaN(date.getTime())) return null
  return new Intl.DateTimeFormat(locale.value, {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'UTC',
  }).format(date)
})

const ciState = computed(() => props.status.ci.conclusion)
const ciLabel = computed(() => props.ui.status.runLabels[ciState.value] ?? props.ui.status.ciUnknown)

const percent = (done: number, total: number) => (total === 0 ? 0 : Math.round((done / total) * 100))

const overall = computed(() => percent(props.status.totals.done, props.status.totals.total))
const activePercent = computed(() =>
  props.status.totals.total === 0
    ? 0
    : Math.round((props.status.totals.active / props.status.totals.total) * 100),
)
</script>

<template>
  <section id="status" class="status" aria-labelledby="status-title">
    <div class="wrap">
      <header class="head">
        <div>
          <p class="eyebrow">{{ ui.nav.status }}</p>
          <h2 id="status-title">{{ ui.status.title }}</h2>
          <p class="intro">{{ ui.status.intro }}</p>
        </div>
        <p class="updated">
          <span class="updated-label">{{ ui.status.updated }}</span>
          <time :datetime="status.updated">{{ updatedLabel }}</time>
        </p>
      </header>

      <div class="summary">
        <div class="score">
          <p class="score-value">
            {{ status.totals.done }}<span class="of">/{{ status.totals.total }}</span>
          </p>
          <p class="score-label">{{ ui.status.ofTasks }}</p>
        </div>
        <div class="score-bars" role="img" :aria-label="`${overall}%`">
          <div class="bar overall">
            <span class="fill done" :style="{ width: `${overall}%` }"></span>
            <span class="fill active" :style="{ width: `${activePercent}%`, left: `${overall}%` }"></span>
          </div>
          <ul class="legend" role="list">
            <li><span class="swatch done"></span>{{ status.totals.done }} {{ ui.status.done }}</li>
            <li><span class="swatch active"></span>{{ status.totals.active }} {{ ui.status.active }}</li>
            <li><span class="swatch queued"></span>{{ status.totals.queued }} {{ ui.status.queued }}</li>
          </ul>
        </div>
        <div class="ci" :data-state="ciState">
          <p class="ci-label">{{ ui.status.ciTitle }}</p>
          <p class="ci-value">
            <span class="pulse" aria-hidden="true"></span>
            {{ ciLabel }}
          </p>
          <p class="ci-meta">
            <span class="mono">{{ status.ci.branch }}</span>
            <template v-if="ciTime"> · {{ ui.status.ciLastRun }} {{ ciTime }} UTC</template>
          </p>
        </div>
      </div>

      <div class="block">
        <div class="block-head">
          <h3>{{ ui.status.stageTitle }}</h3>
          <p class="note">{{ ui.status.stageNote }}</p>
        </div>
        <ol class="stages" role="list">
          <li
            v-for="stage in status.stages"
            :key="stage.id"
            class="stage"
            :data-state="stage.state"
            :aria-current="stage.state === 'active' ? 'step' : undefined"
          >
            <span class="stage-num">{{ stage.id }}</span>
            <span class="stage-name">{{ ui.status.stageNames[String(stage.id)] }}</span>
            <span class="stage-pct" :title="`${stage.percent}% ${ui.status.stageProgress}`">
              <span class="pct-value mono">{{ stage.percent }}%</span>
              <span class="pct-bar" aria-hidden="true">
                <span class="pct-fill" :style="{ width: `${stage.percent}%` }"></span>
              </span>
            </span>
            <span class="stage-state">{{ ui.status.stateLabels[stage.state] }}</span>
          </li>
        </ol>
      </div>

      <div class="columns">
        <div class="block">
          <div class="block-head">
            <h3>{{ ui.status.gatesTitle }}</h3>
            <p class="note">{{ ui.status.gatesNote }}</p>
          </div>
          <ul class="gates" role="list">
            <li v-for="gate in status.gates" :key="gate.id" class="gate" :data-state="gate.state">
              <span class="gate-id">{{ gate.id }}</span>
              <span class="gate-body">
                <span class="gate-name">{{ ui.status.gateNames[gate.id]?.name }}</span>
                <span class="gate-checks">{{ ui.status.gateNames[gate.id]?.checks }}</span>
              </span>
              <span class="gate-state">{{ ui.status.gateLabels[gate.state] }}</span>
            </li>
          </ul>
        </div>

        <div class="block">
          <div class="block-head">
            <h3>{{ ui.status.tracksTitle }}</h3>
            <p class="note">{{ ui.status.tracksNote }}</p>
          </div>
          <ul class="tracks" role="list">
            <li v-for="track in status.tracks" :key="track.id" class="track">
              <span class="track-top">
                <span class="track-name">{{ ui.status.trackNames[track.id] }}</span>
                <span class="track-count mono">{{ track.done }}/{{ track.total }}</span>
              </span>
              <span class="bar track-bar">
                <span
                  class="fill done"
                  :style="{ width: `${percent(track.done, track.total)}%` }"
                ></span>
                <span
                  class="fill active"
                  :style="{
                    width: `${percent(track.active, track.total)}%`,
                    left: `${percent(track.done, track.total)}%`,
                  }"
                ></span>
              </span>
            </li>
          </ul>
        </div>
      </div>

      <p class="snapshot">{{ ui.status.snapshotNote }}</p>
    </div>
  </section>
</template>

<style scoped>
.status {
  padding: 3.75rem 0;
  border-bottom: 1px solid var(--border);
  background: linear-gradient(180deg, rgba(14, 20, 29, 0.55), transparent 65%);
}

.head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1.5rem;
  flex-wrap: wrap;
  margin-bottom: 2rem;
}

h2 {
  font-size: clamp(1.5rem, 2.6vw, 2rem);
  margin-top: 0.6rem;
}

.intro {
  color: var(--muted);
  margin-top: 0.6rem;
  max-width: 60ch;
  font-size: 0.95rem;
}

.updated {
  font-family: var(--mono);
  font-size: 0.72rem;
  color: var(--faint);
  text-align: right;
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  flex: none;
}

.updated-label {
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.updated time {
  color: var(--text);
  font-size: 0.85rem;
}

.summary {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) minmax(0, 0.85fr);
  gap: 1px;
  background: var(--border);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  overflow: hidden;
}

.summary > * {
  background: var(--panel);
  padding: 1.15rem 1.35rem;
}

.score-value {
  font-size: 2rem;
  font-weight: 650;
  letter-spacing: -0.03em;
  line-height: 1.1;
}

.score-value .of {
  color: var(--faint);
  font-size: 1.1rem;
  font-weight: 500;
  margin-left: 0.15rem;
}

.score-label {
  font-family: var(--mono);
  font-size: 0.68rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--faint);
  margin-top: 0.2rem;
}

.score-bars {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 0.85rem;
}

.bar {
  position: relative;
  display: block;
  height: 8px;
  border-radius: 999px;
  background: #182231;
  overflow: hidden;
}

.bar .fill {
  position: absolute;
  top: 0;
  bottom: 0;
  border-radius: 999px;
}

.fill.done {
  left: 0;
  background: linear-gradient(90deg, #3fb4e0, var(--accent));
}

.fill.active {
  background: linear-gradient(90deg, rgba(238, 178, 100, 0.55), var(--warm));
}

.legend {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  list-style: none;
  padding: 0;
  margin: 0;
  font-size: 0.78rem;
  color: var(--muted);
}

.legend li {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  margin: 0;
}

.swatch {
  width: 9px;
  height: 9px;
  border-radius: 3px;
  display: inline-block;
}

.swatch.done {
  background: var(--accent);
}

.swatch.active {
  background: var(--warm);
}

.swatch.queued {
  background: #2b3a4c;
}

.ci {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 0.3rem;
}

.ci-label {
  font-family: var(--mono);
  font-size: 0.68rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--faint);
}

.ci-value {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.05rem;
  font-weight: 550;
}

.pulse {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--faint);
}

.ci[data-state='success'] .pulse {
  background: var(--ok);
  box-shadow: 0 0 0 4px rgba(74, 222, 128, 0.14);
}

.ci[data-state='failure'] .pulse {
  background: var(--danger);
  box-shadow: 0 0 0 4px rgba(248, 113, 113, 0.14);
}

.ci[data-state='running'] .pulse {
  background: var(--warn);
}

.ci-meta {
  font-size: 0.74rem;
  color: var(--faint);
}

.mono {
  font-family: var(--mono);
  letter-spacing: 0.02em;
}

.block {
  margin-top: 2.25rem;
}

.block-head {
  display: flex;
  align-items: baseline;
  gap: 1rem;
  flex-wrap: wrap;
  margin-bottom: 1rem;
}

h3 {
  font-size: 1rem;
  letter-spacing: -0.01em;
}

.note {
  font-size: 0.8rem;
  color: var(--faint);
  max-width: 64ch;
}

.stages {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 0.75rem;
}

.stage {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  padding: 0.9rem 0.95rem 1rem;
  border: 1px solid var(--border);
  border-radius: 11px;
  background: var(--panel);
}

.stage-num {
  font-family: var(--mono);
  font-size: 0.68rem;
  color: var(--faint);
  letter-spacing: 0.1em;
}

.stage-name {
  font-size: 0.88rem;
  line-height: 1.3;
}

.stage-state {
  font-family: var(--mono);
  font-size: 0.64rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--faint);
  margin-top: 0.35rem;
}

.stage-pct {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  margin-top: 0.55rem;
}

.pct-value {
  font-size: 0.72rem;
  color: var(--text);
  letter-spacing: 0.02em;
  min-width: 2.4rem;
}

.pct-bar {
  position: relative;
  flex: 1;
  height: 4px;
  border-radius: 999px;
  background: #182231;
  overflow: hidden;
}

.pct-fill {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  border-radius: 999px;
  background: var(--border-strong);
}

.stage[data-state='done'] .pct-fill {
  background: linear-gradient(90deg, #3fb4e0, var(--accent));
}

.stage[data-state='active'] .pct-fill {
  background: linear-gradient(90deg, rgba(238, 178, 100, 0.55), var(--warm));
}

.stage[data-state='done'] {
  border-color: rgba(91, 200, 242, 0.28);
}

.stage[data-state='done'] .stage-num,
.stage[data-state='done'] .stage-state {
  color: var(--accent);
}

.stage[data-state='active'] {
  border-color: rgba(238, 178, 100, 0.5);
  background: linear-gradient(180deg, rgba(238, 178, 100, 0.08), var(--panel));
}

.stage[data-state='active'] .stage-num,
.stage[data-state='active'] .stage-state {
  color: var(--warm);
}

.stage[data-state='active']::after {
  content: '';
  position: absolute;
  inset: auto 0 0 0;
  height: 2px;
  border-radius: 0 0 11px 11px;
  background: linear-gradient(90deg, rgba(238, 178, 100, 0.9), rgba(238, 178, 100, 0.1));
}

.columns {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  gap: 2.25rem;
}

.gates,
.tracks {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.gate {
  display: grid;
  grid-template-columns: 2.4rem minmax(0, 1fr) auto;
  align-items: center;
  gap: 0.8rem;
  padding: 0.7rem 0.85rem;
  border: 1px solid var(--border);
  border-radius: 10px;
  background: var(--panel);
}

.gate-id {
  font-family: var(--mono);
  font-size: 0.7rem;
  letter-spacing: 0.08em;
  color: var(--muted);
  border: 1px solid var(--border-strong);
  border-radius: 6px;
  text-align: center;
  padding: 0.1rem 0;
}

.gate-body {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  min-width: 0;
}

.gate-name {
  font-size: 0.86rem;
}

.gate-checks {
  font-size: 0.75rem;
  color: var(--faint);
  line-height: 1.4;
}

.gate-state {
  font-family: var(--mono);
  font-size: 0.64rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  padding: 0.2rem 0.5rem;
  border-radius: 999px;
  border: 1px solid var(--border-strong);
  color: var(--faint);
  white-space: nowrap;
}

.gate[data-state='pass'] .gate-state {
  color: var(--ok);
  border-color: rgba(74, 222, 128, 0.4);
  background: rgba(74, 222, 128, 0.08);
}

.gate[data-state='fail'] .gate-state {
  color: var(--danger);
  border-color: rgba(248, 113, 113, 0.4);
  background: rgba(248, 113, 113, 0.08);
}

.track {
  padding: 0.6rem 0.85rem;
  border: 1px solid var(--border);
  border-radius: 10px;
  background: var(--panel);
}

.track-top {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 0.5rem;
}

.track-name {
  font-size: 0.86rem;
}

.track-count {
  font-size: 0.72rem;
  color: var(--faint);
}

.track-bar {
  height: 6px;
}

.snapshot {
  margin-top: 1.75rem;
  font-size: 0.76rem;
  color: var(--faint);
  max-width: 78ch;
}

@media (max-width: 1000px) {
  .summary {
    grid-template-columns: auto minmax(0, 1fr);
  }
  .ci {
    grid-column: 1 / -1;
    border-top: 1px solid var(--border);
  }
  .stages {
    grid-template-columns: repeat(auto-fit, minmax(9rem, 1fr));
  }
  .columns {
    grid-template-columns: 1fr;
    gap: 0;
  }
}

@media (max-width: 620px) {
  .status {
    padding: 2.75rem 0;
  }
  .summary {
    grid-template-columns: 1fr;
  }
  .gate {
    grid-template-columns: 2.2rem minmax(0, 1fr);
  }
  .gate-state {
    grid-column: 2;
    justify-self: start;
  }
}
</style>
