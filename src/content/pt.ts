import type { SiteData } from './types'

export const pt: SiteData = {
  tabs: {
    simple: {
      title: 'O que é o Blackwall?',
      intro:
        'O Blackwall é um runner experimental para títulos do Xbox Series X|S no Windows x64. Ele mapeia o código x64 do título para a CPU do host, substitui as bibliotecas do console e traduz D3D12.X para D3D12 de PC e shaders RDNA2 para DXIL.',
      sections: [
        {
          id: 'overview',
          heading: 'Visão geral',
          paragraphs: [
            'O Blackwall não emula o hardware do console. Ele traduz chamadas de API do console para equivalentes de PC, executando o código do título nativamente no host.',
            'O projeto é dividido em estágios: fundação, estudos, PoCs, núcleo (estágio 3) e fidelidade/alcance (estágio 4).',
          ],
        },
        {
          id: 'license',
          heading: 'Licença',
          paragraphs: [
            'O código do núcleo é licenciado sob GPL-3.0-or-later.',
            'Não são incluídas chaves de varejo, binários proprietários da Microsoft/Xbox ou dados de jogo comerciais.',
          ],
        },
      ],
    },
    advanced: {
      title: 'Detalhes técnicos',
      intro:
        'O núcleo do Blackwall é escrito em C++20 (base ScarlettX) e inclui carregador PE, tradução de descritores, tradução de shaders RDNA2 → DXIL, mapeamento de memória XMem e tradução de camada D3D12.X.',
      sections: [
        {
          id: 'architecture',
          heading: 'Arquitetura',
          paragraphs: [
            'Estágio 2: PoCs de tradutor de shader, mapeamento de endereço XMem, tradução de descritores e instrumentação de fila de comando.',
            'Estágio 3: núcleo do runner em C++ (setup, carregador PE, camada D3D12.X, integração XMem).',
          ],
        },
      ],
    },
    ranking: {
      title: 'Ranking de contribuidores',
      intro:
        'Contribuidores ranqueados por impacto técnico no núcleo do runner.',
      sections: [
        {
          id: 'contributors',
          heading: 'Contribuidores',
          paragraphs: [
            'O ranking é calculado automaticamente a partir de dados externos.',
            'Veja scripts/ranking.mjs para detalhes do cálculo.',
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
