import type { SiteData } from './types'

export const en: SiteData = {
  tabs: {
    simple: {
      title: 'What Blackwall is',
      intro:
        'Blackwall runs Xbox Series X|S titles on Windows x64 without emulating console hardware. It takes the title\'s own x64 code, maps it onto the host CPU, replaces the console libraries Windows does not have, and translates the graphics calls to their PC equivalents.',
      sections: [
        {
          id: 'overview',
          heading: 'One sentence',
          paragraphs: [
            'The console already ships PC-class silicon: an x86-64 CPU, an RDNA2 GPU, and Windows-based system libraries. Emulating that hardware would be slow and pointless, so Blackwall translates instead of emulating.',
            'Every call the title makes to a console library is routed to an equivalent on the host, and every shader the title ships is converted to a form the host GPU driver accepts.',
          ],
          bullets: [
            'CPU: the title\'s x86-64 code runs natively, mapped onto the host threads.',
            'Libraries: console-only APIs are replaced by host implementations that behave the same way.',
            'Graphics: D3D12.X calls become PC D3D12, and RDNA2 shader containers become DXIL.',
          ],
        },
        {
          id: 'non-goals',
          heading: 'What it will not do',
          paragraphs: [
            'The scope is deliberately narrow, and these limits are part of the design rather than a missing feature.',
          ],
          bullets: [
            'No emulation of console CPU or console hardware.',
            'No help finding or obtaining games: the runner takes unpacked titles the user already owns.',
            'No game data, retail keys or proprietary binaries in any repository of the project.',
          ],
        },
        {
          id: 'license',
          heading: 'License',
          paragraphs: [
            'Core code is licensed under GPL-3.0-or-later, so any future derivation from the existing Xbox compatibility ecosystem is compliant from the first commit.',
            'No retail keys, proprietary Microsoft or Xbox binaries, or commercial game data are included anywhere in the project.',
          ],
        },
      ],
    },
    advanced: {
      title: 'How it works inside',
      intro:
        'The core is C++20 (ScarlettX base) and GPL-3.0-or-later. It carries a PE loader, descriptor translation, an RDNA2 to DXIL shader path, XMem memory mapping, and the D3D12.X to PC D3D12 translation layer.',
      sections: [
        {
          id: 'pipeline',
          heading: 'The path of one frame',
          paragraphs: [
            'Work is split between the loader, the memory layer and the graphics layer. Each piece has one job and a measured cost, so a slow frame can be attributed to one of them.',
          ],
          code: `title.exe (x64, GDK)\n  |\n  +-- PE loader ....... map sections, route imports\n  +-- XMem ............ game address -> host address\n  +-- D3D12.X layer ... device, queues, descriptors\n  |     |\n  |     +-- RDNA2 shaders --> DXIL\n  |     +-- PC D3D12 ------> host GPU driver\n  |\n  +-- PresentX ........ frame hand-off`,
        },
        {
          id: 'architecture',
          heading: 'Stages of the work',
          paragraphs: [],
          bullets: [
            'Stage 1, studies: XCL behaviour, the D3D12.X surface, and RDNA2 shader containers, each closed with an evidence level.',
            'Stage 2, proofs of concept: shader translator, XMem address mapping, descriptor translation, command queue instrumentation, each behind its own switch and metric.',
            'Stage 3, core: the runner itself, in C++20 with CMake, built on the stage 2 evidence.',
            'Stage 4, fidelity and reach: more titles, frame time, caches and warm-up, measured per title.',
          ],
        },
        {
          id: 'method',
          heading: 'How changes land',
          paragraphs: [
            'Everything goes through a pull request with closed scope, and repository gates run on every pull request and every push to main: G1 checks for personal paths and forbidden binary or game-asset extensions, G2 validates task front matter and relative links, G3 syntax-checks the automation scripts.',
            'A language other than C++ is allowed per component, but only with a measurement attached to the decision.',
          ],
        },
      ],
    },
    ranking: {
      title: 'Contributor ranking',
      intro:
        'The ranking scores technical impact on the runner core, not commit count. Each merged change is scored on how much of the runner it unblocks, and reviews weigh in at half a point each.',
      sections: [
        {
          id: 'how-it-works',
          heading: 'How the score is built',
          paragraphs: [
            'Scores come from the review record of merged changes. Impact is the change score plus half a point per substantive review, and the table is published on this page once the pipeline has enough data to be meaningful.',
          ],
          bullets: [
            'Reviewed impact counts; drive-by volume does not.',
            'The score is recomputed from external data, never edited by hand.',
          ],
        },
        {
          id: 'current-state',
          heading: 'Current state',
          paragraphs: [
            'The project is in its core stage, so the ranking is not published yet. Until the first title reaches a frame, the project status panel above is the honest picture of where the work stands.',
          ],
        },
      ],
    },
  },
  ui: {
    languageName: 'English',
    languageToggle: 'Português',
    skipTo: 'Skip to project status',
    contentEyebrow: 'The project',
    nav: {
      status: 'Status',
      simple: 'Simple',
      advanced: 'Advanced',
      ranking: 'Ranking',
      source: 'Source',
    },
    hero: {
      eyebrow: 'Experimental title runner · Windows x64',
      title: 'Xbox Series X|S titles, running natively on Windows x64.',
      lead:
        'Blackwall maps a title\'s own x64 code onto the host CPU, replaces the console libraries Windows does not have, and translates D3D12.X to PC D3D12 and RDNA2 shaders to DXIL. No console hardware emulation.',
      license: 'GPL-3.0-or-later',
      stageWord: 'Stage',
      ofWord: 'of',
      core: 'C++20 core',
    },
    status: {
      title: 'Project status',
      intro: 'Stages, repository gates and task progress, taken from the task board and the last CI run.',
      updated: 'Snapshot updated',
      stageTitle: 'Stages',
      stageNote:
        'Stages 2 and 3 are open at the same time: core work started on the proofs of concept that are already closed.',
      gatesTitle: 'Gates',
      gatesNote: 'Run on every pull request and every push to main.',
      tracksTitle: 'Task progress',
      tracksNote: 'Closed tasks are done; open tasks with an in-progress label are active; the rest are queued.',
      ciTitle: 'Continuous integration',
      ciSuccess: 'Passing',
      ciFailure: 'Failing',
      ciUnknown: 'Not reported yet',
      ciLastRun: 'Last run',
      done: 'done',
      active: 'active',
      queued: 'queued',
      ofTasks: 'tasks',
      stateLabels: { done: 'Done', active: 'In progress', pending: 'Not started' },
      gateLabels: { pass: 'Passing', fail: 'Failing', unknown: 'Unknown' },
      runLabels: { success: 'Passing', failure: 'Failing', running: 'Running', unknown: 'Unknown' },
      stageNames: {
        '0': 'Foundation',
        '1': 'Studies',
        '2': 'Proofs of concept',
        '3': 'Core',
        '4': 'Fidelity and reach',
      },
      gateNames: {
        G1: { name: 'Hygiene', checks: 'No personal paths or forbidden binary assets in tracked files' },
        G2: { name: 'Docs and tasks', checks: 'Valid task front matter and resolving relative links' },
        G3: { name: 'Scripts', checks: 'Syntax check on the repository automation' },
      },
      trackNames: {
        studies: 'Studies',
        pocs: 'Proofs of concept',
        core: 'Core runner',
        bench: 'Benchmark',
      },
      snapshotNote:
        'A committed snapshot: the page never calls the GitHub API at runtime, and the numbers are refreshed from the task board with one command.',
    },
    footer: {
      license: 'License',
      licenseNote: 'Core code and tooling, org-wide.',
      built: 'Static site built with Vite, Vue and TypeScript. No trackers, no cookies.',
      linksTitle: 'Project',
    },
  },
}
