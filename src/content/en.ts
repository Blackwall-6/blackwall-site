import type { SiteData } from './types'

export const en: SiteData = {
  tabs: {
    simple: {
      title: 'What Blackwall is',
      intro:
        'Blackwall is a native x64 title runner for Xbox Series X|S software on Windows x64, and it is not an emulator: no console hardware is emulated. It is built to take a title\'s own x64 code, map it onto the host CPU, replace the console libraries Windows does not have and translate the graphics calls to their PC equivalents. No title runs end to end on it today.',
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
        'The core is C++20 (ScarlettX base) and GPL-3.0-or-later. It carries a PE loader, descriptor translation, an RDNA2 to DXIL shader path, and the D3D12.X to PC D3D12 translation layer. The XMem memory mapping is a work in progress in the runner, not a finished layer.',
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
  features: [
    {
      meta: 'Stage 1 · Loader',
      title: 'PE loader',
      body: 'Reads the title executable, maps its sections where the image expects them, and routes every imported symbol to a host implementation with the same contract.',
      tag: 'x64 image',
    },
    {
      meta: 'Stage 3 · Memory',
      title: 'XMem address mapping',
      body: 'Designed to translate game addresses to host addresses with a page table that keeps reservations and guard pages visible to the title, not just to the runner. The integration into the runner is a work in progress.',
      tag: 'work in progress',
    },
    {
      meta: 'Stage 2 · Graphics',
      title: 'D3D12.X to PC D3D12',
      body: 'Device, queue and descriptor creation are translated call by call, so the host driver receives an ordinary D3D12 workload with no console-only objects left in it.',
      tag: 'descriptor contract',
    },
    {
      meta: 'Stage 2 · Shaders',
      title: 'RDNA2 to DXIL',
      body: 'Shader containers are decoded, rewritten and handed to the host compiler. The container contract is the fixed reference, so a failure is reproducible.',
      tag: 'container contract',
    },
    {
      meta: 'Stage 3 · Frame',
      title: 'PresentX hand-off',
      body: 'Designed to present the finished frame on the host swap chain with timing recorded per layer, so a slow frame is attributed to the loader, the memory layer or the GPU path. No title reaches this point yet.',
      tag: 'frame time',
    },
    {
      meta: 'Every pull request',
      title: 'Repository gates',
      body: 'Three gates run on every pull request and every push to main: G1 hygiene, G2 docs and tasks, G3 scripts. A change that fails a gate never reaches main.',
      tag: 'G1 · G2 · G3',
    },
  ],
  faq: [
    {
      question: 'Is Blackwall an emulator?',
      answer:
        'No. The title code is x86-64, the same instruction set the host CPU runs, so it executes natively. Emulating a console CPU would cost performance for no gain. What Blackwall does is translate: console libraries become host libraries, and console graphics calls become PC graphics calls.',
    },
    {
      question: 'Does it run games today?',
      answer:
        'No. Nothing runs end to end today: the runner is still being built (stage 3, the core) on top of the proofs of concept that already closed, and no commercial title has been taken through a full boot to a playable frame. The status panel on this page is the honest picture: it comes from the task board, not written by hand.',
    },
    {
      question: 'Can I download it today?',
      answer:
        'No. There is no release, no download and no installer, because nothing runs end to end yet. When a build is published it will be a test build for invited testers first, announced on the Discord and in the status panel here.',
    },
    {
      question: 'Where does the project stand overall?',
      answer:
        'Foundation, studies and the four proofs of concept are closed, the core is in progress, and fidelity and reach has not started. Gates G1 to G3 pass on every change, which is why the numbers above can be trusted.',
    },
    {
      question: 'What is the licence?',
      answer:
        'Core code and tooling are GPL-3.0-or-later. The project derives from an existing Xbox compatibility ecosystem, so the copyleft position is settled from the first commit rather than negotiated later.',
    },
    {
      question: 'Are game files or keys part of the project?',
      answer:
        'Never. No retail keys, no proprietary Microsoft or Xbox binaries, and no commercial game data live in any repository. The runner works on unpacked titles that the user already owns, and that is a boundary, not a promise.',
    },
    {
      question: 'How current are the numbers on this page?',
      answer:
        'They come from a committed snapshot: the last sync date is printed in the status section. One command, npm run status, refreshes it from the task board and the last CI run, so the page never calls the GitHub API while a visitor is reading it.',
    },
    {
      question: 'Is the project open source? How do I contribute?',
      answer:
        'The runner core is developed in a private repository and released under GPL-3.0-or-later; this site is public. Contribution is invite-only: join the Discord and talk to the maintainer before you start. The task board is private, and the status panel on this page is the public snapshot.',
    },
  ],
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
      faq: 'FAQ',
      features: 'Runner',
      contribute: 'Contribute',
      discord: 'Discord',
      menu: 'Menu',
      close: 'Close',
    },
    a11y: {
      primaryNav: 'Primary',
      contentTabs: 'Content views',
      discord: 'Join the Blackwall Discord',
      brandHome: 'Blackwall, back to top',
      languageGroup: 'Language',
    },
    hero: {
      eyebrow: 'Experimental title runner · Windows x64',
      title: 'Xbox Series X|S titles,',
      titleAccent: 'built to run natively on Windows x64.',
      lead:
        'Blackwall is built to map a title\'s own x64 code onto the host CPU, replace the console libraries Windows does not have, and translate D3D12.X to PC D3D12 and RDNA2 shaders to DXIL. No console hardware emulation, and no title runs end to end today.',
      privacyLabel: 'Private repository',
      privacy:
        'Blackwall is built in a private repository. This site is the public status window; access to the code is by invitation.',
      privacyLink: 'How to contribute',
      license: 'GPL-3.0-or-later',
      stageWord: 'Stage',
      ofWord: 'of',
      core: 'C++20 core',
      statStages: 'Stage',
      statTasks: 'tasks done',
      noBuild: 'No build to download yet: no release, no installer.',
      statGates: 'Gates passing',
      statStack: 'Core stack',
      statStackValue: 'C++20 · D3D12 · DXIL',
      scrollHint: 'Current state',
      pipeline: {
        label: 'Pipeline',
        hint: 'x64 · GDK',
        steps: [
          { what: 'title.exe', note: 'x64, GDK' },
          { what: 'PE loader', note: 'sections, imports' },
          { what: 'D3D12.X → D3D12', note: 'device, queues' },
          { what: 'RDNA2 → DXIL', note: 'shaders' },
          { what: 'Host GPU', note: 'frame presented' },
        ],
      },
    },
    features: {
      eyebrow: 'Inside the runner',
      title: 'Five layers and the gates',
      intro:
        'Each layer of the runner has a single responsibility and a measured cost. That split is what makes a slow frame attributable instead of mysterious.',
    },
    faq: {
      eyebrow: 'Straight answers',
      title: 'Questions people ask first',
      intro: 'The short answers, with the parts that usually get glossed over left in.',
    },
    status: {
      title: 'Project status',
      intro:
        'Stages, repository gates and task progress, taken from the private plan board (Blackwall-6/blackwall-plan-tasks) and the last CI run.',
      updated: 'Snapshot updated',
      stageTitle: 'Stages',
      stageNote:
        'Stage 2 closed with all four proofs of concept done; the work is now in stage 3, the core.',
      gatesTitle: 'Gates',
      gatesNote:
        'Run in the private plan repository on every pull request and every push to main, not on this site.',
      stageProgress: 'progress',
      tracksTitle: 'Task progress',
      tracksNote:
        'Closed tasks are done; open tasks with an in-progress label are active; blocked tasks are blocked; the rest are queued.',
      ciTitle: 'Continuous integration',
      ciSuccess: 'Passing',
      ciFailure: 'Failing',
      ciUnknown: 'Not reported yet',
      ciLastRun: 'Last run',
      done: 'done',
      active: 'active',
      blocked: 'blocked',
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
        'A committed snapshot of the private plan board (Blackwall-6/blackwall-plan-tasks): the page never calls the GitHub API at runtime, and the numbers are refreshed with one command.',
    },
    contribute: {
      eyebrow: 'Access',
      title: 'Private core, public status.',
      intro:
        'Blackwall is developed in a private repository. This site is the public status window. If you want to contribute, join the Discord and talk to the maintainer before you write anything.',
      ctaDiscord: 'Join the Discord',
      ctaStatus: 'See the status',
      stepsTitle: 'How access works',
      steps: [
        {
          title: 'Join the Discord',
          body: 'Use the invite in the header or the button above. Say hello and what you would like to work on.',
        },
        {
          title: 'Talk to the maintainer',
          body: 'Contribution is invite-only. Agree the scope first; the task board is private and one task has one owner.',
        },
        {
          title: 'Get the repository invite',
          body: 'The maintainer sends the invite and points you at the task that fits. Do not open a public PR for core work.',
        },
      ],
      boardTitle: 'Task board',
      boardRows: [
        { label: 'Board', value: 'Private' },
        { label: 'This page', value: 'Public snapshot' },
        { label: 'Access', value: 'Invite only' },
      ],
      boardNote:
        'The board is private. The status panel above is generated from the same snapshot, so the numbers stay aligned without exposing the repository.',
      rulesTitle: 'Before you ask',
      rules: [
        'No game data, keys, captures or proprietary binaries in any repository.',
        'The core is clean-room; do not copy code from another runner.',
        'Every change lands through a task-scoped pull request with a second reviewer.',
      ],
    },
    footer: {
      license: 'License',
      licenseNote: 'Core code and tooling, org-wide.',
      linksTitle: 'Project',
      backToTop: 'Back to top',
      discord: 'Discord',
      tagline: 'Public status window',
      blurb:
        'Blackwall takes a title\'s own x64 code and translates it onto Windows x64 instead of emulating console hardware. The runner core and its task board stay private; this site is the public record of where the work stands.',
      siteRepo: 'Site repository',
    },
  },
}
