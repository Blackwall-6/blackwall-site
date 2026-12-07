<script setup lang="ts">
import type { FaqItem, UiStrings } from '../content/types'

defineProps<{
  ui: UiStrings
  items: FaqItem[]
}>()

// Decoration only: cyan, violet and ash. No status hue is used as an accent.
const accents = ['var(--signal-cyan)', 'var(--signal-violet)', 'var(--faint)']

const accent = (index: number) => accents[index % accents.length]
</script>

<template>
  <section id="faq" class="faq" aria-labelledby="faq-title">
    <div class="wrap">
      <header class="head">
        <p class="eyebrow">{{ ui.faq.eyebrow }}</p>
        <h2 id="faq-title">{{ ui.faq.title }}</h2>
        <p class="intro">{{ ui.faq.intro }}</p>
      </header>

      <div class="list">
        <details
          v-for="(item, index) in items"
          :key="item.question"
          class="item"
          :style="{ '--faq-accent': accent(index) }"
        >
          <summary>
            <span class="q">{{ item.question }}</span>
            <span class="mark" aria-hidden="true"></span>
          </summary>
          <p class="a">{{ item.answer }}</p>
        </details>
      </div>
    </div>
  </section>
</template>

<style scoped>
.faq {
  padding: 3.75rem 0;
  border-bottom: 1px solid var(--border);
}

.head {
  max-width: 62ch;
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

.list {
  margin-top: 1.9rem;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.75rem;
  align-items: start;
}

.item {
  border: 1px solid var(--border);
  border-left: 2px solid var(--faq-accent, var(--signal-cyan));
  border-radius: var(--radius);
  background: var(--panel);
  overflow: hidden;
}

.item[open] {
  border-color: color-mix(in srgb, var(--faq-accent, var(--signal-cyan)) 55%, var(--border));
  border-left-color: var(--faq-accent, var(--signal-cyan));
  background: linear-gradient(180deg, color-mix(in srgb, var(--faq-accent, var(--signal-cyan)) 6%, var(--panel)), var(--panel));
}

summary {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  padding: 0.95rem 1.1rem;
  cursor: pointer;
  list-style: none;
  font-size: 0.92rem;
  font-weight: 550;
  color: var(--text);
}

summary::-webkit-details-marker {
  display: none;
}

summary:hover {
  background: color-mix(in srgb, var(--faq-accent, var(--signal-cyan)) 5%, transparent);
}

.q {
  flex: 1;
  min-width: 0;
}

.mark {
  position: relative;
  flex: none;
  width: 0.75rem;
  height: 0.75rem;
}

.mark::before,
.mark::after {
  content: '';
  position: absolute;
  background: var(--faq-accent, var(--signal-cyan));
  border-radius: var(--radius-pill);
  transition: transform 0.05s steps(1);
}

.mark::before {
  left: 0;
  right: 0;
  top: 50%;
  height: 1.5px;
  margin-top: -0.75px;
}

.mark::after {
  top: 0;
  bottom: 0;
  left: 50%;
  width: 1.5px;
  margin-left: -0.75px;
}

.item[open] .mark::after {
  transform: scaleY(0);
}

.a {
  padding: 0 1.1rem 1.05rem;
  color: var(--muted);
  font-size: 0.87rem;
  line-height: 1.7;
  max-width: 72ch;
}

@media (max-width: 820px) {
  .faq {
    padding: 2.75rem 0;
  }
  .list {
    grid-template-columns: 1fr;
  }
}
</style>
