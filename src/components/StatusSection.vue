<script setup lang="ts">
import { computed } from 'vue'
import type { CoreInfoData, Lang, StatusData, TitleTestData, UiStrings } from '../content/types'

const props = defineProps<{
  ui: UiStrings
  status: StatusData
  coreInfo: CoreInfoData
  lang: Lang
}>()

const locale = computed(() => (props.lang === 'pt' ? 'pt-PT' : 'en-GB'))

const pulseClasses = computed(() => {
  const s = ciState.value
  if (s === 'success') return 'bg-ok'
  if (s === 'failure') return 'bg-danger'
  if (s === 'running') return 'bg-warn'
  return 'bg-faint'
})

const stageFillClass = (state: string) => {
  if (state === 'done') return 'bg-[var(--status-done)]'
  if (state === 'active') return 'bg-[var(--status-active)]'
  return 'bg-[var(--status-queued)]'
}

const stageStateClass = (state: string) => {
  if (state === 'done') return 'text-[var(--status-done)]'
  if (state === 'active') return 'text-[var(--status-active)]'
  return 'text-faint'
}

const gateStateClass = (state: string) => {
  if (state === 'pass') return 'text-ok border-ok/40 bg-ok/10'
  if (state === 'fail') return 'text-danger border-danger/40 bg-danger/10'
  return 'text-faint border-border-strong bg-transparent'
}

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

const coveragePercent = computed(() => props.coreInfo.coverage.percent.toFixed(1))
const coverageWidth = computed(() => Math.min(100, Math.max(0, props.coreInfo.coverage.percent)))

const overall = computed(() => percent(props.status.totals.done, props.status.totals.total))
const activePercent = computed(() =>
  props.status.totals.total === 0
    ? 0
    : Math.round((props.status.totals.active / props.status.totals.total) * 100),
)
const blockedPercent = computed(() => percent(props.status.totals.blocked, props.status.totals.total))
const queuedPercent = computed(() => percent(props.status.totals.queued, props.status.totals.total))

const titleTesting = computed(() => props.status.titleTesting)
const titleProgress = computed(() => titleTesting.value.progress)
// Stage names, the stage label and the estimate live in ui.status (en.ts/pt.ts),
// so they render in the reader's language instead of the snapshot language.
const titleStageName = computed(
  () => props.ui.status.titleTestingStageLabels[titleTesting.value.stage],
)
const titleEstimate = computed(() => props.ui.status.titleTestingEstimate)
const titleStages = computed(() =>
  titleTesting.value.stages.map((stage, index) => ({
    done: stage.done,
    name: props.ui.status.titleTestingStages[index] ?? '',
  })),
)
</script>

<template>
  <section id="status" class="status relative py-[3.75rem] border-b border-border bg-[linear-gradient(180deg,_rgba(18_,_18_,_18_,_0.65)_,_transparent_65%)] z-10" aria-labelledby="status-title">
    <div class="wrap relative z-10">
      <header class="head flex flex-wrap items-end justify-between gap-[1.5rem] mb-[2rem] slide-up" style="animation-delay: 0.1s">
        <div>
          <p class="eyebrow">{{ ui.nav.status }}</p>
          <h2 id="status-title" class="mt-[0.6rem] text-[clamp(1.5rem_,_2.6vw_,_2rem)]">{{ ui.status.title }}</h2>
          <p class="intro mt-[0.6rem] text-muted text-[0.95rem] leading-[1.65] max-w-[60ch]">{{ ui.status.intro }}</p>
        </div>
        <p class="updated mono text-[0.72rem] text-faint text-right flex flex-col gap-[0.15rem] flex-none">
          <span class="updated-label tracking-[0.1em] uppercase">{{ ui.status.updated }}</span>
          <time :datetime="status.updated" class="text-text text-[0.85rem]">{{ updatedLabel }}</time>
        </p>
      </header>

      <div class="summary grid grid-cols-[auto_minmax(0_,_1fr)_minmax(0_,_0.85fr)] gap-[1px] border border-border overflow-hidden slide-up" style="animation-delay: 0.2s">
        <div class="score bg-panel p-[1.15rem_1.35rem]">
          <p class="score-value text-[2rem] font-[650] tracking-[-0.03em] leading-[1.1]">
            {{ status.totals.done }}<span class="of text-faint text-[1.1rem] font-[500] ml-[0.15rem]">/{{ status.totals.total }}</span>
          </p>
          <p class="score-label mt-[0.2rem] mono text-[0.68rem] tracking-[0.12em] uppercase text-faint">{{ ui.status.ofTasks }}</p>
        </div>
        <div class="score-bars bg-panel p-[1.15rem_1.35rem] flex flex-col justify-center gap-[0.85rem]">
          <div class="bar relative h-[8px]  bg-[#1e1e1e] overflow-hidden">
            <span class="fill done absolute inset-y-0 left-0  bg-[var(--status-done)]" :style="{ width: `${overall}%` }"></span>
            <span class="fill active absolute inset-y-0  bg-[var(--status-active)]" :style="{ width: `${activePercent}%`, left: `${overall}%` }"></span>
            <span class="fill blocked absolute inset-y-0  bg-[var(--status-blocked)]" :style="{ width: `${blockedPercent}%`, left: `${overall + activePercent}%` }"></span>
            <span class="fill queued absolute inset-y-0  bg-[var(--status-queued)]" :style="{ width: `${queuedPercent}%`, left: `${overall + activePercent + blockedPercent}%` }"></span>
          </div>
          <ul class="legend flex flex-wrap gap-[1rem] list-none p-0 m-0 text-[0.78rem] text-muted" role="list">
            <li class="inline-flex items-center gap-[0.4rem] m-0"><span class="swatch swatch-done w-[9px] h-[9px]  inline-block bg-[var(--status-done)]"></span>{{ status.totals.done }} {{ ui.status.done }}</li>
            <li class="inline-flex items-center gap-[0.4rem] m-0"><span class="swatch swatch-active w-[9px] h-[9px]  inline-block bg-[var(--status-active)]"></span>{{ status.totals.active }} {{ ui.status.active }}</li>
            <li class="legend-blocked inline-flex items-center gap-[0.4rem] m-0"><span class="swatch swatch-blocked w-[9px] h-[9px]  inline-block bg-[var(--status-blocked)]"></span>{{ status.totals.blocked }} {{ ui.status.blocked }}</li>
            <li class="inline-flex items-center gap-[0.4rem] m-0"><span class="swatch swatch-queued w-[9px] h-[9px]  inline-block bg-[var(--status-queued)]"></span>{{ status.totals.queued }} {{ ui.status.queued }}</li>
          </ul>
        </div>
        <div class="ci bg-panel p-[1.15rem_1.35rem] flex flex-col justify-center gap-[0.3rem] border-t border-border" :data-state="ciState">
          <p class="ci-label mono text-[0.68rem] tracking-[0.12em] uppercase text-faint">{{ ui.status.ciTitle }}</p>
          <p class="ci-value inline-flex items-center gap-[0.5rem] text-[1.05rem] font-[550]">
            <span class="pulse w-[8px] h-[8px]  bg-faint" :class="pulseClasses" aria-hidden="true"></span>
            {{ ciLabel }}
          </p>
          <p class="ci-meta text-[0.74rem] text-faint">
            <span class="mono">{{ status.ci.branch }}</span>
            <template v-if="ciTime"> · {{ ui.status.ciLastRun }} {{ ciTime }} UTC</template>
          </p>
        </div>
      </div>

      <div class="block mt-[2.25rem] slide-up" style="animation-delay: 0.3s">
        <div class="block-head flex items-baseline gap-[1rem] flex-wrap mb-[1rem]">
          <h3>{{ ui.status.stageTitle }}</h3>
          <p class="note text-[0.8rem] text-faint max-w-[64ch]">{{ ui.status.stageNote }}</p>
        </div>
        <ol class="stages list-none m-0 p-0 grid grid-cols-[repeat(5,_minmax(0_,_1fr))] gap-[0.75rem]">
          <li
            v-for="(stage, index) in status.stages"
            :key="stage.id"
            class="stage relative flex flex-col gap-[0.3rem] p-[0.9rem_0.95rem_1rem] border border-border  bg-panel"
            :data-state="stage.state"
            :aria-current="stage.state === 'active' ? 'step' : undefined"
          >
            <span class="stage-num mono text-[0.68rem] text-faint tracking-[0.1em]">{{ String(index + 1).padStart(2, '0') }}</span>
            <span class="stage-name text-[0.88rem] leading-[1.3]">{{ ui.status.stageNames[String(stage.id)] }}</span>
            <div class="stage-pct flex items-center gap-[0.45rem] mt-[0.55rem]">
              <span class="pct-value mono text-[0.72rem] text-text tracking-[0.02em] min-w-[2.4rem]">{{ stage.percent }}%</span>
              <span class="pct-bar flex-1 h-[4px]  bg-[#1e1e1e] overflow-hidden relative">
                <span class="pct-fill absolute inset-y-0 left-0 " :class="stageFillClass(stage.state)" :style="{ width: `${stage.percent}%` }"></span>
              </span>
            </div>
            <span class="stage-state mt-[0.35rem] mono text-[0.64rem] tracking-[0.08em] uppercase" :class="stageStateClass(stage.state)">{{ ui.status.stateLabels[stage.state] }}</span>
          </li>
        </ol>
      </div>

      <!-- Coverage is not a plan number: it comes from the runner's own status
           block, written by scripts/fetch-core-readme.mjs into core-info.json. -->
      <div class="block mt-[2.25rem] slide-up" style="animation-delay: 0.35s">
        <div class="block-head flex items-baseline gap-[1rem] flex-wrap mb-[1rem]">
          <h3>{{ ui.status.coverageTitle }}</h3>
          <p class="note text-[0.8rem] text-faint max-w-[68ch]">{{ ui.status.coverageNote }}</p>
        </div>
        <div class="coverage grid grid-cols-[minmax(0_,_1.1fr)_minmax(0_,_0.9fr)] gap-[1.5rem] items-stretch">
          <div class="coverage-main bg-panel border border-border p-[1.15rem_1.35rem] flex flex-col justify-center gap-[0.6rem]">
            <p class="coverage-label mono text-[0.68rem] tracking-[0.12em] uppercase text-faint">{{ ui.status.coverageLabel }}</p>
            <p class="coverage-value text-[2rem] font-[650] tracking-[-0.03em] leading-[1.1]">
              {{ coveragePercent }}<span class="pct-sign text-faint text-[1.1rem] font-[500]">%</span>
            </p>
            <span class="coverage-bar h-[8px] w-full bg-[#1e1e1e] overflow-hidden relative">
              <span class="coverage-fill absolute inset-y-0 left-0 bg-[var(--signal-cyan)]" :style="{ width: `${coverageWidth}%` }"></span>
            </span>
            <p class="coverage-count mono text-[0.74rem] text-faint">
              {{ coreInfo.coverage.covered }} / {{ coreInfo.coverage.total }} {{ ui.status.coverageItems }}
            </p>
          </div>
          <dl class="coverage-figures m-0 grid grid-cols-1 gap-[0.5rem]">
            <div class="figure bg-panel border border-border p-[0.62rem_0.85rem] flex items-baseline justify-between gap-[0.75rem]">
              <dt class="mono text-[0.68rem] tracking-[0.1em] uppercase text-faint">{{ ui.status.coverageExports }}</dt>
              <dd class="m-0 mono text-[0.95rem] text-text">{{ coreInfo.exports }}</dd>
            </div>
            <div class="figure bg-panel border border-border p-[0.62rem_0.85rem] flex items-baseline justify-between gap-[0.75rem]">
              <dt class="mono text-[0.68rem] tracking-[0.1em] uppercase text-faint">{{ ui.status.coverageTests }}</dt>
              <dd class="m-0 mono text-[0.95rem] text-text">{{ coreInfo.tests.passed }}/{{ coreInfo.tests.total }}</dd>
            </div>
            <div v-if="coreInfo.opcodes" class="figure bg-panel border border-border p-[0.62rem_0.85rem] flex items-baseline justify-between gap-[0.75rem]">
              <dt class="mono text-[0.68rem] tracking-[0.1em] uppercase text-faint">{{ ui.status.coverageOpcodes }}</dt>
              <dd class="m-0 mono text-[0.95rem] text-text">{{ coreInfo.opcodes.covered }}/{{ coreInfo.opcodes.total }}</dd>
            </div>
          </dl>
        </div>

        <ul class="subsystems list-none m-0 p-0 mt-[1rem] grid grid-cols-[repeat(auto-fit,_minmax(15rem,_1fr))] gap-[0.5rem]">
          <li v-for="row in coreInfo.subsystems" :key="row.name" class="subsystem bg-panel border border-border p-[0.6rem_0.85rem]">
            <span class="subsystem-top flex items-baseline justify-between gap-[0.75rem] mb-[0.45rem]">
              <span class="subsystem-name text-[0.82rem] leading-[1.3]">{{ row.name }}</span>
              <span class="subsystem-count mono text-[0.72rem] text-faint whitespace-nowrap">{{ row.covered }}/{{ row.total }}</span>
            </span>
            <span class="subsystem-bar h-[4px] w-full block bg-[#1e1e1e] overflow-hidden relative">
              <span class="subsystem-fill absolute inset-y-0 left-0 bg-[var(--signal-violet)]" :style="{ width: `${row.percent}%` }"></span>
            </span>
          </li>
        </ul>
      </div>

      <div class="block mt-[2.25rem] slide-up" style="animation-delay: 0.35s">
        <div class="block-head flex items-baseline gap-[1rem] flex-wrap mb-[1rem]">
          <h3>{{ ui.status.titleTestingTitle }}</h3>
          <p class="note text-[0.8rem] text-faint max-w-[68ch]">{{ ui.status.titleTestingNote }}</p>
        </div>
        <div class="title-testing bg-panel border border-border p-[1.15rem_1.35rem]">
          <div class="title-testing-head flex flex-col gap-[0.6rem]">
            <div class="title-testing-title flex items-baseline justify-between gap-[0.75rem]">
              <div>
                <span class="title-testing-game mono text-[0.78rem] tracking-[0.08em] text-faint uppercase">{{ titleTesting.title }}</span>
              </div>
              <span class="title-testing-stage mono text-[0.85rem] font-[600] text-text">{{ titleStageName }}</span>
            </div>
            <div class="title-testing-bar h-[10px] w-full bg-[#1e1e1e] overflow-hidden relative rounded-[var(--radius-pill)]">
              <span class="title-testing-fill absolute inset-y-0 left-0 bg-[var(--status-active)] rounded-[var(--radius-pill)]" :style="{ width: `${titleProgress}%` }"></span>
              <span class="title-testing-pct absolute inset-0 flex items-center justify-center mono text-[0.72rem] tracking-[0.08em] text-text">{{ titleProgress }}%</span>
            </div>
          </div>
          <ol class="title-testing-stages list-none m-0 p-0 grid grid-cols-[repeat(5,_minmax(0_,_1fr))] gap-[0.5rem] mt-[0.75rem]">
            <li
              v-for="(s, index) in titleStages"
              :key="index"
              class="title-testing-step-card relative flex flex-col items-center gap-[0.3rem] p-[0.5rem] border border-border  bg-panel"
              :class="{ 'title-testing-step-card-done': s.done }"
            >
              <span class="title-testing-step mono text-[0.64rem] tracking-[0.1em] uppercase text-faint">{{ String(index + 1).padStart(2, '0') }}</span>
              <span class="title-testing-step-name text-[0.7rem] leading-[1.25] text-center" :class="{ 'text-text': s.done, 'text-faint': !s.done }">{{ s.name }}</span>
              <span v-if="s.done" class="title-testing-check absolute top-[-6px] right-[-6px] w-[16px] h-[16px] rounded-full bg-[var(--status-done)] flex items-center justify-center text-[0.6rem] text-text">✓</span>
            </li>
          </ol>
          <p class="title-testing-estimate mt-[0.6rem] mono text-[0.72rem] text-faint">{{ titleEstimate }}</p>
        </div>
      </div>

      <div class="columns grid grid-cols-[minmax(0_,_1.05fr)_minmax(0_,_0.95fr)] gap-[2.25rem] slide-up" style="animation-delay: 0.4s">
        <div class="block mt-[2.25rem]">
          <div class="block-head flex items-baseline gap-[1rem] flex-wrap mb-[1rem]">
            <h3>{{ ui.status.gatesTitle }}</h3>
            <p class="note text-[0.8rem] text-faint max-w-[64ch]">{{ ui.status.gatesNote }}</p>
          </div>
          <ul class="gates list-none m-0 p-0 flex flex-col gap-[0.5rem]">
            <li v-for="gate in status.gates" :key="gate.id" class="gate grid grid-cols-[2.4rem_minmax(0_,_1fr)_auto] items-center gap-[0.8rem] p-[0.7rem_0.85rem] border border-border  bg-panel" :data-state="gate.state">
              <span class="gate-id mono text-[0.7rem] tracking-[0.08em] text-muted  border border-border-strong text-center px-0 py-[0.1rem] w-[2.4rem]">{{ gate.id }}</span>
              <span class="gate-body flex flex-col gap-[0.1rem] min-w-0">
                <span class="gate-name text-[0.86rem]">{{ ui.status.gateNames[gate.id]?.name }}</span>
                <span class="gate-checks text-[0.75rem] text-faint leading-[1.4]">{{ ui.status.gateNames[gate.id]?.checks }}</span>
              </span>
              <span class="gate-state mono text-[0.64rem] tracking-[0.08em] uppercase px-[0.5rem] py-[0.2rem]  border border-border-strong text-faint whitespace-nowrap" :class="gateStateClass(gate.state)">{{ ui.status.gateLabels[gate.state] }}</span>
            </li>
          </ul>
        </div>

        <div class="block mt-[2.25rem]">
          <div class="block-head flex items-baseline gap-[1rem] flex-wrap mb-[1rem]">
            <h3>{{ ui.status.tracksTitle }}</h3>
            <p class="note text-[0.8rem] text-faint max-w-[64ch]">{{ ui.status.tracksNote }}</p>
          </div>
          <ul class="tracks list-none m-0 p-0 flex flex-col gap-[0.5rem]">
            <li v-for="track in status.tracks" :key="track.id" class="track p-[0.6rem_0.85rem] border border-border  bg-panel">
              <span class="track-top flex items-baseline justify-between gap-[0.75rem] mb-[0.5rem]">
                <span class="track-name text-[0.86rem]">{{ ui.status.trackNames[track.id] }}</span>
                <span class="track-count mono text-[0.72rem] text-faint">{{ track.done }}/{{ track.total }}<span v-if="track.blocked > 0" class="track-blocked text-[var(--status-blocked)]"> · {{ track.blocked }} {{ ui.status.blocked }}</span></span>
              </span>
              <span class="bar track-bar h-[6px] relative w-full  bg-[#1e1e1e] overflow-hidden">
                <span class="fill done absolute inset-y-0 left-0  bg-[var(--status-done)]" :style="{ width: `${percent(track.done, track.total)}%` }"></span>
                <span class="fill active absolute inset-y-0  bg-[var(--status-active)]" :style="{ width: `${percent(track.active, track.total)}%`, left: `${percent(track.done, track.total)}%` }"></span>
                <span class="fill blocked absolute inset-y-0  bg-[var(--status-blocked)]" :style="{ width: `${percent(track.blocked, track.total)}%`, left: `${percent(track.done, track.total) + percent(track.active, track.total)}%` }"></span>
                <span class="fill queued absolute inset-y-0  bg-[var(--status-queued)]" :style="{ width: `${percent(track.queued, track.total)}%`, left: `${percent(track.done, track.total) + percent(track.active, track.total) + percent(track.blocked, track.total)}%` }"></span>
              </span>
            </li>
          </ul>
        </div>
      </div>

      <p class="snapshot mt-[1.75rem] text-[0.76rem] text-faint max-w-[78ch]">{{ ui.status.snapshotNote }}</p>
    </div>
  </section>
</template>

<style scoped>
.status {
  padding: 3.75rem 0;
}

/* Contained HUD blocks: rounded frames, pill-shaped meters, square signals only
   where a value has to read as a hard marker (legend swatches, gate ids). */
.summary {
  border-radius: var(--radius-lg);
}

.bar,
.pct-bar {
  border-radius: var(--radius-pill);
}

.swatch {
  border-radius: var(--radius-xs);
}

.pulse {
  border-radius: var(--radius-pill);
  box-shadow: 0 0 0 4px rgba(74, 222, 128, 0.14);
}

.stage {
  border-radius: var(--radius);
}

.gate {
  border-radius: var(--radius-sm);
}

.gate-id {
  border-radius: var(--radius-xs);
}

.gate-state {
  border-radius: var(--radius-pill);
}

.track {
  border-radius: var(--radius-sm);
}

.track-bar {
  border-radius: var(--radius-pill);
}

/* Coverage figures come from the runner snapshot, not from the plan board, so
   they use decoration colour (cyan/violet) and never a status hue. */
.coverage-main {
  border-radius: var(--radius);
}

.coverage-bar {
  border-radius: var(--radius-pill);
}

.coverage-fill {
  border-radius: var(--radius-pill);
  box-shadow: 0 0 12px color-mix(in srgb, var(--signal-cyan) 45%, transparent);
}

.figure {
  border-radius: var(--radius-sm);
}

/* The figure rows share the height of the coverage card instead of leaving a
   short stack beside a tall one. */
.coverage-figures {
  grid-auto-rows: minmax(0, 1fr);
}

.subsystem {
  border-radius: var(--radius-sm);
}

.subsystem-bar {
  border-radius: var(--radius-pill);
}

.subsystem-fill {
  border-radius: var(--radius-pill);
  box-shadow: 0 0 10px color-mix(in srgb, var(--signal-violet) 40%, transparent);
}
.pulse.bg-ok { box-shadow: 0 0 0 4px rgba(74, 222, 128, 0.14); }
.pulse.bg-danger { box-shadow: 0 0 0 4px rgba(248, 113, 113, 0.14); }
.pulse.bg-warn { box-shadow: 0 0 0 4px rgba(251, 191, 36, 0.2); }

.stage[data-state='done'] {
  border-color: color-mix(in srgb, var(--status-done) 38%, var(--border));
  background: linear-gradient(180deg, color-mix(in srgb, var(--status-done) 7%, var(--panel)), var(--panel));
}
.stage[data-state='done'] .stage-num,
.stage[data-state='done'] .stage-state { color: var(--status-done); }

.stage[data-state='active'] {
  border-color: color-mix(in srgb, var(--status-active) 55%, var(--border));
  background: linear-gradient(180deg, color-mix(in srgb, var(--status-active) 8%, var(--panel)), var(--panel));
}
.stage[data-state='active']::after {
  content: '';
  position: absolute;
  inset: auto 0.9rem 0.4rem 0.9rem;
  height: 2px;
  border-radius: var(--radius-pill);
  background: linear-gradient(90deg, var(--status-active), transparent);
}
.stage[data-state='active'] .stage-num,
.stage[data-state='active'] .stage-state { color: var(--status-active); }

.title-testing {
  border-radius: var(--radius);
}

.title-testing-head {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.title-testing-title {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.75rem;
}

.title-testing-game {
  font-size: 0.78rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-faint);
}

/* Header stage label only. The list items below use .title-testing-step-card so
   this rule never adds card borders and padding to the header label. */
.title-testing-stage {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--text-text);
}

.title-testing-bar {
  height: 10px;
  width: 100%;
  background: #1e1e1e;
  overflow: hidden;
  border-radius: var(--radius-pill);
  position: relative;
}

.title-testing-fill {
  position: absolute;
  inset-y: 0;
  left: 0;
  background: var(--status-active);
  border-radius: var(--radius-pill);
}

.title-testing-pct {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  font-family: var(--font-mono);
  color: var(--text-text);
}

.title-testing-stages {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 0.5rem;
  margin-top: 0.75rem;
}

.title-testing-step-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.3rem;
  padding: 0.5rem;
  border: 1px solid var(--border);
  background: var(--panel);
  position: relative;
}

.title-testing-step-card-done {
  border-color: color-mix(in srgb, var(--status-done) 38%, var(--border));
  background: linear-gradient(180deg, color-mix(in srgb, var(--status-done) 7%, var(--panel)), var(--panel));
}

.title-testing-step {
  font-size: 0.64rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-faint);
}

.title-testing-step-name {
  font-size: 0.7rem;
  line-height: 1.25;
  text-align: center;
  color: var(--text-faint);
}

.title-testing-step-card-done .title-testing-step-name {
  color: var(--text-text);
}

.title-testing-check {
  position: absolute;
  top: -6px;
  right: -6px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--status-done);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.6rem;
  color: var(--text-text);
}

.title-testing-estimate {
  margin-top: 0.6rem;
  font-size: 0.72rem;
  font-family: var(--font-mono);
  color: var(--text-faint);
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
  /* Five narrow cards stop being readable well before 1000px, so the stage
     grid wraps from here and stacks to a single column at 620px. */
  .title-testing-stages {
    grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr));
  }
  .columns {
    grid-template-columns: 1fr;
    gap: 0;
  }
  .coverage {
    grid-template-columns: 1fr;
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
  .title-testing-title {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.35rem;
  }
  .title-testing-stages {
    grid-template-columns: 1fr;
  }
}
</style>
