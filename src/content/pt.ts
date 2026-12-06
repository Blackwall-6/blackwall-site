import type { SiteData } from './types'

export const pt: SiteData = {
  tabs: {
    simple: {
      title: 'O que é o Blackwall',
      intro:
        'O Blackwall é um runner nativo x64 de títulos do Xbox Series X|S no Windows x64, e não é um emulador: não emula hardware da consola. Foi feito para pegar no código x64 do próprio título, mapeá-lo para a CPU do computador, substituir as bibliotecas da consola que o Windows não tem e traduzir as chamadas gráficas para os equivalentes de PC. Hoje não corre nenhum título de ponta a ponta.',
      sections: [
        {
          id: 'overview',
          heading: 'Numa frase',
          paragraphs: [
            'A consola já traz silício de classe PC: uma CPU x86-64, uma GPU RDNA2 e bibliotecas de sistema assentes em Windows. Emular esse hardware seria lento e inútil, por isso o Blackwall traduz em vez de emular.',
            'Cada chamada que o título faz a uma biblioteca da consola é encaminhada para um equivalente no computador, e cada shader que o título traz é convertido para uma forma que o driver da GPU do computador aceita.',
          ],
          bullets: [
            'CPU: o código x86-64 do título corre nativamente, mapeado para as threads do computador.',
            'Bibliotecas: as APIs só da consola são substituídas por implementações locais com o mesmo comportamento.',
            'Gráficos: as chamadas D3D12.X tornam-se D3D12 de PC, e os contentores de shaders RDNA2 tornam-se DXIL.',
          ],
        },
        {
          id: 'non-goals',
          heading: 'O que não faz',
          paragraphs: [
            'O âmbito é estreito de propósito, e estes limites fazem parte do desenho, não são uma funcionalidade em falta.',
          ],
          bullets: [
            'Não emula a CPU nem o hardware da consola.',
            'Não ajuda a encontrar nem a obter jogos: o runner recebe títulos já descompactados que o utilizador possui.',
            'Não inclui dados de jogo, chaves de retalho ou binários proprietários em nenhum repositório do projeto.',
          ],
        },
        {
          id: 'license',
          heading: 'Licença',
          paragraphs: [
            'O código do núcleo está licenciado sob GPL-3.0-or-later, para que qualquer derivação futura do ecossistema de compatibilidade Xbox existente esteja conforme desde o primeiro commit.',
            'Não são incluídas chaves de retalho, binários proprietários da Microsoft ou da Xbox, nem dados de jogos comerciais em nenhuma parte do projeto.',
          ],
        },
      ],
    },
    advanced: {
      title: 'Como funciona por dentro',
      intro:
        'O núcleo é C++20 (base ScarlettX) e GPL-3.0-or-later. Inclui um carregador PE, tradução de descritores, um caminho de shaders RDNA2 para DXIL e a camada de tradução de D3D12.X para D3D12 de PC. O mapeamento de memória XMem está em curso no runner, não é uma camada concluída.',
      sections: [
        {
          id: 'pipeline',
          heading: 'O percurso de um frame',
          paragraphs: [
            'O trabalho divide-se entre o carregador, a camada de memória e a camada gráfica. Cada peça tem uma função e um custo medido, para que um frame lento possa ser atribuído a uma delas.',
          ],
          code: `title.exe (x64, GDK)\n  |\n  +-- Carregador PE ... mapeia secções, encaminha imports\n  +-- XMem ............ endereço do jogo -> endereço do host\n  +-- Camada D3D12.X .. device, filas, descritores\n  |     |\n  |     +-- Shaders RDNA2 --> DXIL\n  |     +-- D3D12 de PC ---> driver da GPU\n  |\n  +-- PresentX ........ entrega do frame`,
        },
        {
          id: 'architecture',
          heading: 'Etapas do trabalho',
          paragraphs: [],
          bullets: [
            'Etapa 1, estudos: comportamento do XCL, superfície D3D12.X e contentores de shaders RDNA2, cada um fechado com um nível de evidência.',
            'Etapa 2, provas de conceito: tradutor de shaders, mapeamento de endereços XMem, tradução de descritores e instrumentação de filas de comando, cada uma atrás do seu interruptor e da sua métrica.',
            'Etapa 3, núcleo: o runner em si, em C++20 com CMake, construído sobre a evidência da etapa 2.',
            'Etapa 4, fidelidade e alcance: mais títulos, tempo de frame, caches e arranque a quente, medidos por título.',
          ],
        },
        {
          id: 'method',
          heading: 'Como entram as alterações',
          paragraphs: [
            'Tudo entra por pull request com âmbito fechado, e as verificações do repositório correm em cada pull request e em cada push para a main: a G1 procura caminhos pessoais e extensões de binários ou dados de jogo proibidas, a G2 valida o cabeçalho das tarefas e as ligações relativas, a G3 verifica a sintaxe dos scripts de automação.',
            'Outra linguagem além de C++ é permitida por componente, mas só com uma medição anexada à decisão.',
          ],
        },
      ],
    },
    ranking: {
      title: 'Ranking de contribuidores',
      intro:
        'O ranking mede impacto técnico no núcleo do runner, não o número de commits. Cada alteração integrada é pontuada pelo quanto do runner desbloqueia, e cada revisão vale meio ponto.',
      sections: [
        {
          id: 'how-it-works',
          heading: 'Como a pontuação é construída',
          paragraphs: [
            'As pontuações vêm do registo de revisão das alterações integradas. O impacto é a pontuação da alteração mais meio ponto por revisão substantiva, e a tabela é publicada nesta página quando o processo tiver dados suficientes para ser útil.',
          ],
          bullets: [
            'Conta o impacto revisto; o volume de alterações não conta.',
            'A pontuação é recalculada a partir de dados externos, nunca editada à mão.',
          ],
        },
        {
          id: 'current-state',
          heading: 'Estado atual',
          paragraphs: [
            'O projeto está na etapa do núcleo, por isso o ranking ainda não está publicado. Enquanto o primeiro título não chegar a um frame, o painel de estado acima é o retrato honesto de onde o trabalho está.',
          ],
        },
      ],
    },
  },
  features: [
    {
      meta: 'Etapa 1 · Carregador',
      title: 'Carregador PE',
      body: 'Lê o executável do título, mapeia as secções onde a imagem as espera e encaminha cada símbolo importado para uma implementação local com o mesmo contrato.',
      tag: 'imagem x64',
    },
    {
      meta: 'Etapa 3 · Memória',
      title: 'Mapeamento de endereços XMem',
      body: 'Foi desenhado para traduzir endereços do jogo em endereços do computador com uma tabela de páginas que mantém reservas e páginas de guarda visíveis para o título, não só para o runner. A integração no runner ainda está em curso.',
      tag: 'em curso',
    },
    {
      meta: 'Etapa 2 · Gráficos',
      title: 'D3D12.X para D3D12 de PC',
      body: 'A criação de dispositivo, fila e descritores é traduzida chamada a chamada, por isso o driver recebe trabalho D3D12 comum, sem objetos que só existem na consola.',
      tag: 'contrato de descritores',
    },
    {
      meta: 'Etapa 2 · Shaders',
      title: 'RDNA2 para DXIL',
      body: 'Os contentores de shaders são descodificados, reescritos e entregues ao compilador do computador. O contrato do contentor é a referência fixa, para que uma falha seja reproduzível.',
      tag: 'contrato do contentor',
    },
    {
      meta: 'Etapa 3 · Frame',
      title: 'Entrega em PresentX',
      body: 'Foi desenhado para apresentar o frame terminado na swap chain do computador, com tempos registados por camada, para que um frame lento seja atribuído ao carregador, à memória ou à GPU. Nenhum título chega ainda a este ponto.',
      tag: 'tempo de frame',
    },
    {
      meta: 'Em cada pull request',
      title: 'Verificações do repositório',
      body: 'Três verificações correm em cada pull request e em cada push para a main: G1 higiene, G2 documentação e tarefas, G3 scripts. Uma alteração que falhe uma verificação não chega à main.',
      tag: 'G1 · G2 · G3',
    },
  ],
  faq: [
    {
      question: 'O Blackwall é um emulador?',
      answer:
        'Não. O código do título é x86-64, o mesmo conjunto de instruções da CPU do computador, por isso corre nativamente. Emular uma CPU de consola custaria desempenho sem ganho. O Blackwall traduz: bibliotecas da consola tornam-se bibliotecas locais e chamadas gráficas da consola tornam-se chamadas gráficas de PC.',
    },
    {
      question: 'Já corre jogos?',
      answer:
        'Não. Hoje nada corre de ponta a ponta: o runner ainda está a ser construído (etapa 3, o núcleo) sobre as provas de conceito já fechadas, e nenhum título comercial chegou a um arranque completo com um frame jogável. O painel de estado desta página é o retrato honesto: vem do quadro de tarefas, não é escrito à mão.',
    },
    {
      question: 'Posso descarregar hoje?',
      answer:
        'Não. Não há release, nem download, nem instalador, porque ainda nada corre de ponta a ponta. Quando houver uma build publicada, será primeiro uma build de teste para testadores convidados, anunciada no Discord e no painel de estado desta página.',
    },
    {
      question: 'Onde está o projeto no conjunto?',
      answer:
        'A fundação, os estudos e as quatro provas de conceito estão fechados, o núcleo está em curso e a fidelidade e alcance ainda não começou. As verificações G1 a G3 passam em cada alteração, e é por isso que os números acima merecem confiança.',
    },
    {
      question: 'Qual é a licença?',
      answer:
        'O código do núcleo e as ferramentas são GPL-3.0-or-later. O projeto deriva de um ecossistema de compatibilidade Xbox já existente, por isso a posição de copyleft fica resolvida no primeiro commit em vez de ser negociada mais tarde.',
    },
    {
      question: 'Ficheiros de jogos ou chaves fazem parte do projeto?',
      answer:
        'Nunca. Não há chaves de retalho, binários proprietários da Microsoft ou da Xbox, nem dados de jogos comerciais em repositório algum. O runner trabalha sobre títulos já descompactados que o utilizador possui, e essa é uma fronteira, não uma promessa.',
    },
    {
      question: 'Qual é a idade destes números?',
      answer:
        'Vêm de um retrato guardado no repositório: a data da última sincronização está impressa na secção de estado. Um comando, npm run status, atualiza-o a partir do quadro de tarefas e da última execução de CI, por isso a página nunca chama a API do GitHub enquanto alguém a lê.',
    },
    {
      question: 'O projeto é open source? Como contribuo?',
      answer:
        'O núcleo do runner é desenvolvido num repositório privado e publicado sob GPL-3.0-or-later; este site é público. A contribuição é por convite: entra no Discord e fala com o maintainer antes de começar. O quadro de tarefas é privado e o painel de estado desta página é o retrato público.',
    },
  ],
  ui: {
    languageName: 'Português',
    languageToggle: 'English',
    skipTo: 'Saltar para o estado do projeto',
    contentEyebrow: 'O projeto',
    nav: {
      status: 'Estado',
      simple: 'Simples',
      advanced: 'Avançado',
      ranking: 'Ranking',
      faq: 'Perguntas',
      features: 'Runner',
      contribute: 'Contribuir',
      discord: 'Discord',
      menu: 'Menu',
      close: 'Fechar',
    },
    a11y: {
      primaryNav: 'Navegação principal',
      contentTabs: 'Vistas de conteúdo',
      discord: 'Entrar no Discord do Blackwall',
      brandHome: 'Blackwall, voltar ao topo',
      languageGroup: 'Idioma',
    },
    hero: {
      eyebrow: 'Runner experimental de títulos · Windows x64',
      title: 'Títulos do Xbox Series X|S,',
      titleAccent: 'feitos para correr nativamente no Windows x64.',
      lead:
        'O Blackwall foi feito para mapear o código x64 do próprio título para a CPU do computador, substituir as bibliotecas da consola que o Windows não tem e traduzir D3D12.X para D3D12 de PC e shaders RDNA2 para DXIL. Sem emulação do hardware da consola, e hoje nenhum título corre de ponta a ponta.',
      privacyLabel: 'Repositório privado',
      privacy:
        'O Blackwall é desenvolvido num repositório privado. Este site é a janela pública de estado; o acesso ao código é por convite.',
      privacyLink: 'Como contribuir',
      license: 'GPL-3.0-or-later',
      stageWord: 'Etapa',
      ofWord: 'de',
      core: 'Núcleo em C++20',
      statStages: 'Etapa',
      statTasks: 'tarefas concluídas',
      noBuild: 'Ainda não há build para descarregar: sem release, sem instalador.',
      statGates: 'Verificações a passar',
      statStack: 'Stack do núcleo',
      statStackValue: 'C++20 · D3D12 · DXIL',
      scrollHint: 'Estado atual',
      pipeline: {
        label: 'Pipeline',
        hint: 'x64 · GDK',
        steps: [
          { what: 'title.exe', note: 'x64, GDK' },
          { what: 'Carregador PE', note: 'secções, importações' },
          { what: 'D3D12.X → D3D12', note: 'dispositivo, filas' },
          { what: 'RDNA2 → DXIL', note: 'shaders' },
          { what: 'GPU do host', note: 'frame apresentado' },
        ],
      },
    },
    features: {
      eyebrow: 'Dentro do runner',
      title: 'Cinco camadas e as verificações',
      intro:
        'Cada camada do runner tem uma responsabilidade e um custo medido. É essa divisão que torna um frame lento atribuível em vez de misterioso.',
    },
    faq: {
      eyebrow: 'Respostas diretas',
      title: 'Perguntas que aparecem primeiro',
      intro: 'As respostas curtas, com a parte que costuma ficar de fora incluída.',
    },
    status: {
      title: 'Estado do projeto',
      intro:
        'Etapas, verificações do repositório e progresso das tarefas, retirados do quadro privado do plano (Blackwall-6/blackwall-plan-tasks) e da última execução de CI.',
      updated: 'Retrato atualizado a',
      stageTitle: 'Etapas',
      stageNote:
        'A etapa 2 fechou com as quatro provas de conceito concluídas; o trabalho está agora na etapa 3, o núcleo.',
      gatesTitle: 'Verificações',
      gatesNote:
        'Correm no repositório privado do plano em cada pull request e em cada push para a main, não neste site.',
      stageProgress: 'progresso',
      tracksTitle: 'Progresso das tarefas',
      tracksNote:
        'Tarefas fechadas estão concluídas; abertas com a etiqueta «in-progress» estão ativas; bloqueadas estão bloqueadas; as restantes estão em fila.',
      ciTitle: 'Integração contínua',
      ciSuccess: 'A passar',
      ciFailure: 'A falhar',
      ciUnknown: 'Sem resultado',
      ciLastRun: 'Última execução',
      done: 'concluídas',
      active: 'ativas',
      blocked: 'bloqueadas',
      queued: 'em fila',
      ofTasks: 'tarefas',
      stateLabels: { done: 'Concluída', active: 'Em curso', pending: 'Não iniciada' },
      gateLabels: { pass: 'A passar', fail: 'A falhar', unknown: 'Desconhecido' },
      runLabels: { success: 'A passar', failure: 'A falhar', running: 'A correr', unknown: 'Desconhecido' },
      stageNames: {
        '0': 'Fundação',
        '1': 'Estudos',
        '2': 'Provas de conceito',
        '3': 'Núcleo',
        '4': 'Fidelidade e alcance',
      },
      gateNames: {
        G1: { name: 'Higiene', checks: 'Sem caminhos pessoais nem binários proibidos nos ficheiros versionados' },
        G2: { name: 'Documentação e tarefas', checks: 'Cabeçalho das tarefas válido e ligações relativas a resolver' },
        G3: { name: 'Scripts', checks: 'Verificação de sintaxe da automação do repositório' },
      },
      trackNames: {
        studies: 'Estudos',
        pocs: 'Provas de conceito',
        core: 'Núcleo do runner',
        bench: 'Benchmark',
      },
      snapshotNote:
        'Um retrato versionado do quadro privado do plano (Blackwall-6/blackwall-plan-tasks): a página nunca chama a API do GitHub em execução, e os números são atualizados com um comando.',
    },
    contribute: {
      eyebrow: 'Acesso',
      title: 'Núcleo privado, estado público.',
      intro:
        'O Blackwall é desenvolvido num repositório privado. Este site é a janela pública de estado. Se queres contribuir, entra no Discord e fala com o maintainer antes de escreveres qualquer coisa.',
      ctaDiscord: 'Entrar no Discord',
      ctaStatus: 'Ver o estado',
      stepsTitle: 'Como funciona o acesso',
      steps: [
        {
          title: 'Entra no Discord',
          body: 'Usa o convite na barra de navegação ou o botão acima. Apresenta-te e diz no que gostarias de trabalhar.',
        },
        {
          title: 'Fala com o maintainer',
          body: 'A contribuição é por convite. Combina o âmbito primeiro; o quadro de tarefas é privado e cada tarefa tem um dono.',
        },
        {
          title: 'Recebe o convite',
          body: 'O maintainer envia o convite e indica a tarefa que encaixa. Não abras um PR público para trabalho do núcleo.',
        },
      ],
      boardTitle: 'Quadro de tarefas',
      boardRows: [
        { label: 'Quadro', value: 'Privado' },
        { label: 'Esta página', value: 'Retrato público' },
        { label: 'Acesso', value: 'Por convite' },
      ],
      boardNote:
        'O quadro é privado. O painel de estado acima é gerado a partir do mesmo retrato, para os números ficarem alinhados sem expor o repositório.',
      rulesTitle: 'Antes de pedires acesso',
      rules: [
        'Sem dados de jogo, chaves, capturas ou binários proprietários em repositório algum.',
        'O núcleo é clean-room; não copies código de outro runner.',
        'Cada alteração entra por pull request com âmbito de tarefa e uma segunda revisão.',
      ],
    },
    footer: {
      license: 'Licença',
      licenseNote: 'Código do núcleo e ferramentas, para toda a organização.',
      linksTitle: 'Projeto',
      backToTop: 'Voltar ao topo',
      discord: 'Discord',
      tagline: 'Janela pública de estado',
      blurb:
        'O Blackwall pega no código x64 do próprio título e tradu-lo para Windows x64 em vez de emular hardware de consola. O núcleo e o quadro de tarefas ficam privados; este site é o registo público de onde o trabalho está.',
      siteRepo: 'Repositório do site',
    },
  },
}
