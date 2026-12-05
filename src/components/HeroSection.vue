<script setup lang="ts">
import { computed } from 'vue'
import type { StatusData, UiStrings } from '../content/types'

const props = defineProps<{
  ui: UiStrings
  status: StatusData
}>()

const gatesTotal = computed(() => props.status.gates.length)
const gatesPassing = computed(() => props.status.gates.filter((gate) => gate.state === 'pass').length)

const pipelineSteps = [
  { id: 1, what: 'title.exe', note: 'x64, GDK' },
  { id: 2, what: 'PE loader', note: 'sections, imports' },
  { id: 3, what: 'D3D12.X → D3D12', note: 'device, queues' },
  { id: 4, what: 'RDNA2 → DXIL', note: 'shaders' },
  { id: 5, what: 'Host GPU', note: 'frame presented' },
]
</script>

<template>
  <section class="hero relative pb-0 border-b border-border overflow-hidden">
    <div class="glow absolute inset-[-30%_-10%_auto_40%] h-[34rem] blur-[10px] pointer-events-none" aria-hidden="true"></div>

    <div class="wrap relative z-10">
      <div class="grid grid-cols-[minmax(0_,_1.3fr)_minmax(0_,_0.82fr)] gap-[3.25rem] items-start">
        <div class="copy">
          <p class="eyebrow live inline-flex items-center gap-2 text-muted mb-[1.1rem]" aria-hidden="false">
            <span class="pip"></span>
            {{ ui.hero.eyebrow }}
          </p>
          <h1 class="text-[clamp(2.15rem_,_4.9vw_,_3.75rem)] leading-[1.04] tracking-[-0.04em] max-w-[24ch] font-[650] mb-[1.35rem] fade-in">
            {{ ui.hero.title }}
            <span class="accent block">{{ ui.hero.titleAccent }}</span>
          </h1>
          <p class="lead text-muted text-[1.03rem] leading-[1.7] max-w-[56ch] mb-[1.7rem] fade-in" style="animation-delay: 0.1s">
            {{ ui.hero.lead }}
          </p>

          <ul class="chips flex flex-wrap gap-2 list-none p-0 m-[1.7rem_0_0] fade-in" role="list" style="animation-delay: 0.2s">
            <li class="chip chip-accent text-accent border border-[rgba(91_,_200_,_242_,_0.45)] bg-[var(--accent-dim)] rounded-full text-[0.72rem] tracking-[0.04em] px-[0.7rem] py-[0.28rem]">
              {{ ui.hero.stageWord }} {{ status.stage.current }} {{ ui.hero.ofWord }} {{ status.stage.total }}
            </li>
            <li class="chip text-muted border border-border-strong bg-[rgba(14_,_20_,_29_,_0.6)] rounded-full text-[0.72rem] tracking-[0.04em] px-[0.7rem] py-[0.28rem]">
              {{ ui.hero.core }}
            </li>
            <li class="chip text-muted border border-border-strong bg-[rgba(14_,_20_,_29_,_0.6)] rounded-full text-[0.72rem] tracking-[0.04em] px-[0.7rem] py-[0.28rem]">
              {{ ui.hero.license }}
            </li>
          </ul>

          <div class="actions flex flex-wrap gap-4 mt-[2rem] fade-in" style="animation-delay: 0.3s">
            <a class="btn btn-primary inline-flex items-center gap-[0.45rem] rounded-[9px] px-[1.2rem] py-[0.66rem] text-[0.9rem] font-[550] transition-all duration-150 ease-out hover:-translate-y-[1px]" href="#status">
              {{ ui.nav.status }}
              <svg class="w-[0.95rem] h-[0.95rem]" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                <path d="M8 3v8M4.5 7.5 8 11l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </a>
            <a class="btn btn-ghost inline-flex items-center gap-[0.45rem] rounded-[9px] px-[1.2rem] py-[0.66rem] text-[0.9rem] font-[550] text-text border border-border-strong transition-all duration-150 ease-out" href="#content">{{ ui.nav.advanced }}</a>
          </div>
        </div>

        <aside class="panel relative bg-[linear-gradient(180deg,_var(--panel-2)_,_var(--panel))] border border-border rounded-[var(--radius)] p-[1rem_1.1rem_1.25rem] shadow-[0_30px_70px_-34px_rgba(0_,_0_,_0_,_0.95)] slide-up" aria-hidden="true" style="animation-delay: 0.2s">
          <div class="panel-head flex align-center gap-[0.55rem] pb-[0.8rem] mb-[0.35rem] border-b border-border">
            <span class="dot w-[7px] h-[7px] rounded-full bg-ok shadow-[0_0_0_3px_rgba(74_,_222_,_128_,_0.14)]"></span>
            <span class="mono text-[0.72rem] tracking-[0.12em] uppercase text-muted">pipeline</span>
            <span class="hint ml-auto mono text-[0.7rem] text-faint">x64 · GDK</span>
          </div>
          <ol class="flow list-none m-0 p-0">
            <li class="grid grid-cols-[2rem_1fr] gap-[0.5rem] py-[0.7rem] pl-0 relative" v-for="(step, i) in pipelineSteps" :key="step.id">
              <span class="step mono text-[0.66rem] text-accent tracking-[0.06em] pt-[0.18rem]">{{ i + 1 }}</span>
              <span class="what text-[0.9rem] text-text">{{ step.what }}</span>
              <span class="note mono text-[0.68rem] text-faint tracking-[0.02em]">{{ step.note }}</span>
            </li>
          </ol>
        </aside>
      </div>

      <dl class="stats grid grid-cols-[repeat(3,_minmax(0_,_0.7fr))_minmax(0_,_1.3fr)] gap-[1px] mt-[3rem] border border-border border-b-0 rounded-t-[var(--radius)] overflow-hidden bg-border relative fade-in" style="animation-delay: 0.4s">
        <div class="stat bg-[rgba(10_,_14_,_21_,_0.92)] p-[1rem_1.35rem_1.1rem]">
          <dt class="mono text-[0.66rem] tracking-[0.13em] uppercase text-faint">{{ ui.hero.statStages }}</dt>
          <dd class="mt-[0.3rem] text-[1.55rem] font-[650] tracking-[-0.03em] leading-[1.15]">
            {{ status.stage.current }}<span class="of text-faint text-[0.95rem] font-[500] ml-[0.1rem]">/{{ status.stage.total }}</span>
          </dd>
        </div>
        <div class="stat bg-[rgba(10_,_14_,_21_,_0.92)] p-[1rem_1.35rem_1.1rem]">
          <dt class="mono text-[0.66rem] tracking-[0.13em] uppercase text-faint">{{ ui.hero.statTasks }}</dt>
          <dd class="mt-[0.3rem] text-[1.55rem] font-[650] tracking-[-0.03em] leading-[1.15]">
            {{ status.totals.done }}<span class="of text-faint text-[0.95rem] font-[500] ml-[0.1rem]">/{{ status.totals.total }}</span>
          </dd>
        </div>
        <div class="stat bg-[rgba(10_,_14_,_21_,_0.92)] p-[1rem_1.35rem_1.1rem]">
          <dt class="mono text-[0.66rem] tracking-[0.13em] uppercase text-faint">{{ ui.hero.statGates }}</dt>
          <dd class="mt-[0.3rem] text-[1.55rem] font-[650] tracking-[-0.03em] leading-[1.15] text-ok">
            {{ gatesPassing }}<span class="of text-faint text-[0.95rem] font-[500] ml-[0.1rem]">/{{ gatesTotal }}</span>
          </dd>
        </div>
        <div class="stat wide bg-[rgba(10_,_14_,_21_,_0.92)] p-[1rem_1.35rem_1.1rem] border-t border-border">
          <dt class="mono text-[0.66rem] tracking-[0.13em] uppercase text-faint">{{ ui.hero.statStack }}</dt>
          <dd class="mt-[0.45rem] text-[0.86rem] font-[500] tracking-[0.02em] text-text stack mono">{{ ui.hero.statStackValue }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<style scoped>
.hero {
  padding: 3.5rem 0 0;
}

.glow {
  background:
    radial-gradient(closest-side, rgba(91, 200, 242, 0.16), transparent 70%),
    radial-gradient(closest-side at 30% 40%, rgba(238, 178, 100, 0.12), transparent 72%);
}

.panel::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: 1px;
  background: linear-gradient(180deg, var(--border-strong), transparent);
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: destination-out;
  mask-composite: exclude;
  pointer-events: none;
}

.flow li:not(.last)::after {
  content: '';
  position: absolute;
  left: 0.62rem;
  top: 2.15rem;
  bottom: -0.15rem;
  width: 1px;
  background: linear-gradient(180deg, var(--border-strong), transparent);
}

.pip {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--ok);
  box-shadow: 0 0 0 4px rgba(74, 222, 128, 0.13);
}

.accent {
  background: linear-gradient(96deg, #8fd9f7 0%, var(--accent) 42%, #a7b8ff 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.btn-primary {
  background: var(--accent);
  color: #04141c;
}

.btn-primary:hover {
  background: #7ad6f7;
  text-decoration: none;
}

.btn-ghost {
  color: var(--text);
}

.btn-ghost:hover {
  border-color: var(--accent);
  color: var(--accent);
  text-decoration: none;
}

.stat dd .of {
  color: var(--faint);
  font-size: 0.95rem;
  font-weight: 500;
  margin-left: 0.1rem;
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
