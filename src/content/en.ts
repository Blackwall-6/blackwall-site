import type { SiteData } from './types'

export const en: SiteData = {
  tabs: {
    simple: {
      title: 'What is Blackwall?',
      intro:
        'Blackwall is an experimental runner for Xbox Series X|S titles on Windows x64. It maps title x64 code to the host CPU, replaces console libraries, and translates D3D12.X to PC D3D12 and RDNA2 shaders to DXIL.',
      sections: [
        {
          id: 'overview',
          heading: 'Overview',
          paragraphs: [
            'Blackwall does not emulate console hardware. It translates console API calls to PC equivalents, running title code natively on the host.',
            'The project is divided into stages: foundation, studies, PoCs, core (stage 3) and fidelity/reach (stage 4).',
          ],
        },
        {
          id: 'license',
          heading: 'License',
          paragraphs: [
            'Core code is licensed under GPL-3.0-or-later.',
            'No retail keys, proprietary Microsoft/Xbox binaries, or commercial game data are included.',
          ],
        },
      ],
    },
    advanced: {
      title: 'Technical details',
      intro:
        'The Blackwall core is written in C++20 (ScarlettX base) and includes a PE loader, descriptor translation, RDNA2 → DXIL shader translation, XMem memory mapping, and D3D12.X translation layer.',
      sections: [
        {
          id: 'architecture',
          heading: 'Architecture',
          paragraphs: [
            'Stage 2: PoCs for shader translator, XMem address mapping, descriptor translation, and command queue instrumentation.',
            'Stage 3: C++ core runner (setup, PE loader, D3D12.X layer, XMem integration).',
          ],
        },
      ],
    },
    ranking: {
      title: 'Contributor ranking',
      intro:
        'Contributors ranked by technical impact on the runner core.',
      sections: [
        {
          id: 'contributors',
          heading: 'Contributors',
          paragraphs: [
            'The ranking is calculated automatically from external data.',
            'See scripts/ranking.mjs for calculation details.',
          ],
        },
      ],
    },
  },
  languages: {
    pt: {
      simpleTab: 'Simples',
      advancedTab: 'Avançado',
      rankingTab: 'Ranking',
      languageToggle: 'English',
      projectName: 'Blackwall',
      projectTagline: 'Xbox Series X|S title runner for Windows x64',
    },
    en: {
      simpleTab: 'Simple',
      advancedTab: 'Advanced',
      rankingTab: 'Ranking',
      languageToggle: 'Português',
      projectName: 'Blackwall',
      projectTagline: 'Xbox Series X|S title runner for Windows x64',
    },
  },
}
