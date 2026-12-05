export type Lang = 'en' | 'pt'
export type TabId = 'simple' | 'advanced' | 'ranking'
export type TrackId = 'studies' | 'pocs' | 'core' | 'bench'
export type StageState = 'done' | 'active' | 'pending'
export type GateState = 'pass' | 'fail' | 'unknown'
export type RunState = 'success' | 'failure' | 'running' | 'unknown'

export interface TabContent {
  title: string
  intro: string
  sections: Section[]
}

export interface Section {
  id: string
  heading: string
  paragraphs: string[]
  bullets?: string[]
  code?: string
}

export interface Feature {
  meta: string
  title: string
  body: string
  tag: string
}

export interface FaqItem {
  question: string
  answer: string
}

export interface SiteData {
  tabs: Record<TabId, TabContent>
  features: Feature[]
  faq: FaqItem[]
  ui: UiStrings
}

export interface UiStrings {
  languageName: string
  languageToggle: string
  skipTo: string
  contentEyebrow: string
  nav: {
    status: string
    simple: string
    advanced: string
    ranking: string
    faq: string
    contribute: string
    features: string
    source: string
  }
  hero: {
    eyebrow: string
    title: string
    titleAccent: string
    lead: string
    license: string
    stageWord: string
    ofWord: string
    core: string
    statStages: string
    statTasks: string
    statGates: string
    statStack: string
    statStackValue: string
    scrollHint: string
  }
  features: {
    eyebrow: string
    title: string
    intro: string
  }
  faq: {
    eyebrow: string
    title: string
    intro: string
  }
  contribute: {
    eyebrow: string
    title: string
    intro: string
    stepsTitle: string
    steps: { title: string; body: string }[]
    commandsTitle: string
    rulesTitle: string
    rules: string[]
    ctaRepo: string
    ctaGuide: string
    ctaIssues: string
    commandNote: string
  }
  status: {
    title: string
    intro: string
    updated: string
    stageTitle: string
    stageNote: string
    gatesTitle: string
    gatesNote: string
    stageProgress: string
    tracksTitle: string
    tracksNote: string
    ciTitle: string
    ciSuccess: string
    ciFailure: string
    ciUnknown: string
    ciLastRun: string
    done: string
    active: string
    queued: string
    ofTasks: string
    stateLabels: Record<StageState, string>
    gateLabels: Record<GateState, string>
    runLabels: Record<RunState, string>
    stageNames: Record<string, string>
    gateNames: Record<string, { name: string; checks: string }>
    trackNames: Record<TrackId, string>
    snapshotNote: string
  }
  footer: {
    license: string
    licenseNote: string
    built: string
    linksTitle: string
    backToTop: string
  }
}

export interface StatusData {
  updated: string
  stage: { current: number; total: number }
  stages: { id: number; state: StageState; percent: number }[]
  gates: { id: string; state: GateState }[]
  tracks: { id: TrackId; done: number; active: number; queued: number; total: number }[]
  totals: { done: number; active: number; queued: number; total: number }
  ci: { workflow: string; conclusion: RunState; branch: string; at: string | null }
}
