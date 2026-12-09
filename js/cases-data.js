/* Fonte única dos cases do portfólio.
   Usada por cases.html (lista e detalhe), dashboard.html (gráficos e KPIs) e index.html (contadores).
   Para adicionar um case, basta incluir um objeto aqui: os números do site são recalculados sozinhos.
   tags de área: plataforma, dashboards, ia, ecommerce, mobile, publico, financeiro
   client: use quando o mesmo cliente tiver mais de um case (senão vale o title).
   Empresas atendidas = clientes distintos (exceto Órgão Público) + EXTRA_CLIENTS. */
window.CASES = [
      {
      id:'clinexcrm',
      client:'Clínica Clinex',
      kind:'Agente de IA · CRM · Funil de Aquisição',
      loc:'Belém (PA)',
      niche:'Saúde',
      title:'Clinex Atendimento & CRM',
      year:'2026',
      tags:['plataforma','ia','dashboards'],
      short:'Agente de IA no WhatsApp, CRM com envio automático e funil do anúncio ao paciente atendido.',
      sub:'Plataforma feita para a Clinex, rede de clínicas com duas unidades em Belém (PA). Junta três frentes: o atendimento ao paciente no WhatsApp, feito por uma agente de IA; a gestão comercial dos orçamentos, num CRM com envio automático de mensagens; e a análise de marketing, do anúncio até o atendimento.',
      nums:[
        {n:'24h',l:'atendimento com IA'},
        {n:'13',l:'etapas nos funis'},
        {n:'7',l:'painéis de análise'}
      ],
      chips:['Node.js','Claude API','WhatsApp API','Supabase','+8'],
      metrics:[
        {n:'24h',l:'de atendimento no WhatsApp pela Amanda, com texto, áudio e imagem'},
        {n:'13',l:'etapas em 2 funis (orçamentos e no-show), com cadência guiada'},
        {n:'10min',l:'entre as rodadas da IA de disparo, com conferência no Clinilink antes de enviar'},
        {n:'7',l:'painéis de análise, do executivo ao custo por anúncio'}
      ],
      stack:['TypeScript','Node.js','Express','HTML/CSS/JS puros','Vercel (serverless)','Vercel Cron','Supabase (PostgreSQL)','Claude API (Anthropic)','OpenAI','Clinilink','Inovstar (WhatsApp Business API)','Meta Ads'],
      challenge:'A clínica recebia muitos contatos pelo WhatsApp e gerava dezenas de orçamentos por dia no sistema de gestão (Clinilink). Muitos ficavam sem retorno. O atendimento dependia da disponibilidade da recepção, o acompanhamento dos orçamentos era manual, e não havia como saber quais anúncios viravam pacientes de verdade.',
      solutionIntro:'Construí uma plataforma em quatro módulos que conversam entre si, com entregas contínuas a partir dos pedidos da clínica:',
      solution:[
        'Amanda, a agente de atendimento: atende 24 horas em linguagem natural, entende texto, áudio e imagem (lê pedidos médicos e confere comprovantes) e consulta em tempo real serviços, preços, unidades e horários no Clinilink',
        'Cadastro e agendamento sem duplicidade: confere CPF, telefone e nome com data de nascimento antes de criar um paciente, e reconhece quem chegou por anúncio',
        'Travas no código, além do prompt: não confirma serviço em unidade que não o oferece, não cita preço errado e passa para a equipe nos casos sensíveis, com nota do que já foi feito',
        'CRM comercial: orçamentos em aberto e faltas do Clinilink viram cards toda madrugada, com sincronização idempotente, kanban, regras por etapa e cadência de contatos (dias 1, 3, 4 e 7)',
        'Card e lead sincronizados: o que a equipe faz no funil reflete no lead, e o que a IA faz move o card',
        'IA de disparo pela API oficial do WhatsApp: primeiro contato, nova tentativa, desconto, encerramento e convite para quem faltou, além da recuperação gradual da base antiga',
        'Proteções de envio: janela de horário, uma mensagem automática por dia por paciente, sem repetição em 24 horas, sem atropelar atendimento em andamento e com disjuntor automático',
        'Modos de operação (desligada, simulação, sombra e ligada) e IA Manager com gatilhos, limites, pausas de feriado, fila com o motivo de cada decisão e respostas classificadas por intenção',
        'Funil de aquisição e BI: do anúncio da Meta à conversa, agendamento, pagamento e atendimento, com custo por etapa e campanha, receita projetada e efetivada e motivo de quem não agendou'
      ],
      result:'A clínica passou a ter atendimento automático no WhatsApp, acompanhamento de todos os orçamentos e faltas sem trabalho manual de importação, e uma IA que faz o primeiro contato e a cadência sozinha. A equipe ficou com as conversas que precisam de uma pessoa, e a gestão passou a ver em números quanto cada anúncio, cada atendente e a IA trazem de resultado.',
      visuals:[
        {type:'flow',title:'Do anúncio ao paciente atendido',items:[
          {i:'📣',t:'Anúncio',d:'Meta Ads no Facebook e Instagram'},
          {i:'💬',t:'Amanda',d:'Atende, tira dúvidas e agenda 24h'},
          {i:'🗂️',t:'CRM',d:'Orçamentos e faltas viram cards'},
          {i:'📲',t:'IA de disparo',d:'Cadência automática pelo WhatsApp'},
          {i:'📊',t:'BI',d:'Custo e receita por anúncio e atendente'}
        ]},
        {type:'istats',title:'Em números',items:[
          {n:'24h',l:'atendimento com IA'},
          {n:'13',l:'etapas nos funis'},
          {n:'4',l:'modos de operação da IA'},
          {n:'7',l:'painéis de análise'}
        ]},
        {type:'mods',title:'Amanda, a agente de atendimento',items:[
          {i:'🗣️',t:'Linguagem natural',d:'Texto, áudio transcrito e imagem'},
          {i:'🧾',t:'Pedido médico',d:'Lê a imagem e identifica os exames'},
          {i:'💳',t:'Comprovantes',d:'Confere pagamentos enviados'},
          {i:'📅',t:'Agendamento',d:'Horários livres em tempo real no Clinilink'},
          {i:'🪪',t:'Sem duplicidade',d:'CPF, telefone, nome e nascimento'},
          {i:'🎯',t:'Lead de anúncio',d:'Já responde com valor e horários'},
          {i:'🛑',t:'Travas no código',d:'Unidade, preço e casos sensíveis'},
          {i:'🔔',t:'Lembretes',d:'E encerramento quando o paciente some'}
        ]},
        {type:'mods',title:'CRM e IA de disparo',items:[
          {i:'🌙',t:'Entrada automática',d:'Orçamentos e no-show toda madrugada'},
          {i:'🧲',t:'Funil de orçamentos',d:'8 etapas, do aberto ao convertido'},
          {i:'↩️',t:'Funil de no-show',d:'5 etapas, da falta à recuperação'},
          {i:'🗓️',t:'Cadência guiada',d:'Contatos nos dias 1, 3, 4 e 7'},
          {i:'📲',t:'Disparo automático',d:'Modelos aprovados pela Meta'},
          {i:'🔎',t:'Conferência prévia',d:'Não envia se já agendou ou fechou'},
          {i:'🧪',t:'Simulação e sombra',d:'Testa decisões sem enviar nada'},
          {i:'🎛️',t:'IA Manager',d:'Liga, limita, pausa e explica cada envio'}
        ]},
        {type:'flow',title:'Proteções de envio',items:[
          {i:'🕘',t:'Janela',d:'Só em horários definidos por etapa'},
          {i:'1️⃣',t:'Limite',d:'Uma mensagem automática por dia por paciente'},
          {i:'🔁',t:'Sem repetição',d:'Nunca a mesma mensagem em 24 horas'},
          {i:'🤝',t:'Respeito',d:'Não atropela atendimento em andamento'},
          {i:'⚡',t:'Disjuntor',d:'Desliga sozinha se a operadora recusar'}
        ]},
        {type:'mods',title:'Análises e indicadores',items:[
          {i:'📈',t:'Executivo',d:'Receita, conversão, ticket e valor parado'},
          {i:'📆',t:'Evolução',d:'Séries diárias e comparação de períodos'},
          {i:'👥',t:'Time',d:'Desempenho por atendente, IA inclusa'},
          {i:'🤖',t:'IA Performance',d:'Envios, respostas e receita recuperada'},
          {i:'↩️',t:'No-show',d:'Faltas, retomadas e valor recuperado'},
          {i:'🎯',t:'Funil de aquisição',d:'Custo e conversão por anúncio'},
          {i:'📝',t:'Relatório e log',d:'Quem mudou o quê e alertas do dia'}
        ]},
        {type:'arch',title:'Arquitetura em camadas',items:[
          {name:'Interface',items:['HTML, CSS e JS puros','Design system próprio','Tema claro e escuro','Versão para celular']},
          {name:'Servidor',items:['TypeScript + Node.js (Express)','Vercel serverless','Vercel Cron: sync diário e IA a cada 10 min','Testes contra serviços falsos']},
          {name:'IA',items:['Claude (Anthropic)','OpenAI','Conversa, imagem e transcrição de áudio','Travas de negócio no código']},
          {name:'Dados e integrações',items:['Supabase (PostgreSQL)','Clinilink (pacientes, orçamentos, agenda)','Inovstar (WhatsApp Business API)','Meta Ads']}
        ]}
      ]
    },
  {
      id:'clinexlab',
      client:'Clínica Clinex',
      kind:'Painel de Gestão · Laboratório de Análises Clínicas · BI',
      loc:'Belém (PA)',
      niche:'Saúde',
      title:'Clinex Laboratório',
      year:'2026',
      tags:['plataforma','dashboards'],
      short:'Painel quase em tempo real de atrasos, custos e margem por exame, lido do Unilab sem alterá-lo.',
      sub:'Painel web em tempo quase real para laboratório de análises clínicas. Lê o sistema de gestão do laboratório (Unilab) sem alterá-lo e transforma o banco de dados em indicadores de operação, prazos e custos, com cada número auditável até o exame que o compõe.',
      nums:[
        {n:'97k',l:'exames por consulta'},
        {n:'8',l:'telas de gestão'},
        {n:'15min',l:'de atualização'}
      ],
      chips:['React 19','Python','MariaDB','AWS EC2','+12'],
      metrics:[
        {n:'97k',l:'exames em ~98 dias processados a cada consulta'},
        {n:'2,4<i>x</i>',l:'mais rápida a primeira consulta (de 34 para 14 segundos)'},
        {n:'84',l:'divergências encontradas entre o painel e a planilha do cliente (51 prazos e 33 custos)'},
        {n:'15min',l:'de ciclo de atualização, sem tocar no banco de produção'}
      ],
      stack:['React 19','TypeScript','Vite','React Router','Recharts','Framer Motion','Lucide','Python','PyMySQL','systemd','Caddy','MariaDB (Unilab, só leitura)','AWS EC2','Hostinger','GitHub Actions','Playwright'],
      challenge:'O laboratório já tinha um sistema de gestão (Unilab), mas ele não respondia às perguntas do dia a dia da gestão: quais setores estão atrasados agora, quantos exames estão parados sem coleta, triagem ou liberação, quanto custa cada exame e quanto sobra de margem, e quais exames estouram o prazo prometido ao paciente.',
      solutionIntro:'Construí um painel web que lê o banco do Unilab em modo somente leitura, calcula os indicadores e os mostra em telas clicáveis. Cada número abre a lista dos exames que o compõem, e a gestão consegue auditar qualquer valor contra o sistema original:',
      solution:[
        'Setores ok hoje?: semáforo por setor (OK, Atenção, Crítico), com o que está atrasado agora e o que fazer para sair do crítico',
        'Operação: fluxo dos exames por etapa (cadastro, coleta, triagem, digitação e liberação), mostrando onde há acúmulo',
        'Recoletas: exames repetidos com motivo, coletador e histórico completo, inclusive fora do período filtrado',
        'Financeiro: receita por exame, por posto e por convênio',
        'Custos e curvas ABC: por quantidade, custo ou receita, com CMV em R$ e em %, margem por exame e variação do custo ao longo dos meses',
        'TAT: tempo entre cadastro e liberação, com os exames atrasados por exame, setor e convênio',
        'Postos e convênios: comparação de desempenho entre unidades e convênios',
        'Parâmetros e regras: a fórmula e o campo do banco de cada indicador documentados, com limites de alerta editáveis',
        'Ajuste manual de CMV com duplo clique e recálculo imediato em todas as telas',
        'Desafios resolvidos: API estabilizada num servidor de 1 GB (swap, leitura em fluxo e cache com descarte), regra de prazo migrada de fixa para a cadastrada por exame e duas fontes de verdade (Unilab e planilha do cliente) conciliadas'
      ],
      result:'A gestão passou a ver os atrasos e o custo por exame sem abrir relatórios do Unilab. Cada indicador é auditável, com a lista de exames por trás e a regra documentada, e a conciliação com a planilha do cliente revelou 84 divergências de prazo e custo. Os dados se atualizam a cada 15 minutos sem tocar no banco de produção, e a primeira consulta ficou 2,4x mais rápida, processando cerca de 97 mil exames.',
      visuals:[
        {type:'flow',title:'Do banco do Unilab à decisão da gestão',items:[
          {i:'🗄️',t:'Unilab',d:'MariaDB lido só em modo leitura'},
          {i:'🐍',t:'API Python',d:'Consulta SQL em fluxo na AWS EC2'},
          {i:'📦',t:'Cache',d:'Conjunto compacto, comprimido, 15 min'},
          {i:'⚡',t:'Painel React',d:'Cálculo no navegador, filtros na hora'},
          {i:'🔍',t:'Auditoria',d:'Todo número abre a lista de exames'}
        ]},
        {type:'istats',title:'Em números',items:[
          {n:'97k',l:'exames por consulta'},
          {n:'2,4<i>x</i>',l:'consulta mais rápida'},
          {n:'84',l:'divergências encontradas'},
          {n:'15min',l:'de atualização'}
        ]},
        {type:'mods',title:'Telas do painel',items:[
          {i:'🚦',t:'Setores ok hoje?',d:'Semáforo OK, Atenção e Crítico'},
          {i:'🔄',t:'Operação',d:'Fluxo por etapa e acúmulos'},
          {i:'🧪',t:'Recoletas',d:'Motivo, coletador e histórico'},
          {i:'💰',t:'Financeiro',d:'Receita por exame, posto e convênio'},
          {i:'📊',t:'Custos e curvas ABC',d:'CMV, margem e variação de custo'},
          {i:'⏱️',t:'TAT',d:'Atrasos por exame, setor e convênio'},
          {i:'🏥',t:'Postos e convênios',d:'Comparação de desempenho'},
          {i:'📐',t:'Parâmetros e regras',d:'Fórmulas e limites editáveis'}
        ]},
        {type:'mods',title:'Análises realizadas',items:[
          {i:'📈',t:'Curva ABC (Pareto)',d:'A até 80%, B até 95%, C o restante'},
          {i:'🧾',t:'CMV',d:'Custo unitário, total e % da receita'},
          {i:'💹',t:'Margem por exame',d:'Venda menos CMV, recoletas como custo'},
          {i:'📅',t:'Prazo e atraso',d:'Data prevista = coleta + prazo do exame'},
          {i:'📉',t:'Variação de CMV',d:'3 meses e histórico, sem custos de R$ 0,01'},
          {i:'🔔',t:'Alertas operacionais',d:'Não triados, não digitados, não liberados'},
          {i:'✏️',t:'Ajuste manual de CMV',d:'Duplo clique e recálculo em todas as telas'}
        ]},
        {type:'mods',title:'Desafios resolvidos',items:[
          {i:'🧠',t:'Instabilidade da API',d:'Swap, leitura em fluxo e cache: de 34 para 14 s'},
          {i:'🔍',t:'Dados auditáveis',d:'Regras documentadas e 84 divergências mapeadas'},
          {i:'📏',t:'Regra de prazo nova',d:'Alerta conta da data prevista, não do cadastro'},
          {i:'⚖️',t:'Duas fontes de verdade',d:'Unilab e planilha conciliados, ajuste manual acima'}
        ]},
        {type:'arch',title:'Arquitetura em camadas',items:[
          {name:'Frontend',items:['React 19 + TypeScript','Vite e React Router','Recharts e Framer Motion','Hostinger (deploy via GitHub Actions)']},
          {name:'Backend',items:['API em Python (PyMySQL)','AWS EC2 com systemd','Caddy (HTTPS e proxy reverso)','Cache comprimido de 15 min']},
          {name:'Dados',items:['MariaDB do Unilab','Sessão somente leitura','Planilha do cliente como fonte provisória']},
          {name:'Segurança e qualidade',items:['Login com token','Nenhuma credencial no front-end','Testes da API e tipagem estrita','Verificação visual com Playwright']}
        ]}
      ]
    },
  {
      id:'clinex',
      client:'Clínica Clinex',
      kind:'Sistema de Gestão Interna · Clínica · IA',
      loc:'Belém (PA)',
      niche:'Saúde',
      title:'Clinex Gestor',
      year:'2026',
      tags:['plataforma','ia'],
      short:'Rotinas, tarefas, reuniões, treinamentos e ponto da clínica num só sistema, com IA.',
      sub:'Sistema web feito sob medida e em português, que junta a operação do dia a dia, a gestão e as pessoas da clínica num lugar só. Funciona no computador e no celular, sem instalar nada, e as mudanças aparecem em tempo real em todos os aparelhos.',
      nums:[
        {n:'14',l:'módulos'},
        {n:'7',l:'análises automáticas'},
        {n:'0',l:'saldos alterados na migração'}
      ],
      chips:['React 19','Supabase','Claude API','Vercel','+11'],
      metrics:[
        {n:'14',l:'módulos em 3 frentes: dia a dia, gestão e pessoas'},
        {n:'7',l:'análises automáticas, do cumprimento de rotinas ao banco de horas'},
        {n:'2',l:'perfis de acesso: a gestão vê tudo, o funcionário vê só o que é dele'},
        {n:'0',l:'saldos de banco de horas alterados na migração de dados'}
      ],
      stack:['React 19','TypeScript','Vite','Supabase (PostgreSQL)','Supabase Auth','Supabase Realtime','Vercel (site e funções no servidor)','Claude API (Anthropic)','mammoth (Word)','SheetJS (Excel)','Leitura de PDF e imagens','Lucide','Vitest','Playwright','Claude Code'],
      challenge:'A clínica organizava rotinas, tarefas, avisos, reuniões, treinamentos e controle de ponto em lugares diferentes: WhatsApp, planilhas, papel e memória. A gestão não via com clareza o que tinha sido feito, quem estava atrasado nem como andava o banco de horas da equipe.',
      solutionIntro:'Fui o idealizador e o gestor do produto: levantei as necessidades da clínica, defini as regras de negócio (jornada, tolerância, banco de horas e permissões), escrevi a especificação de cada função e validei cada entrega com a equipe, construindo com a ajuda de IA (Claude Code). O sistema cobre três frentes:',
      solution:[
        'Painel: rotinas cumpridas nos últimos 7 dias, projetos em andamento, o que precisa de atenção e desempenho por setor e por pessoa',
        'Meu dia: cada funcionário vê as próprias rotinas, tarefas, treinamentos, solicitações e avisos, e a gestão pode abrir o dia de qualquer pessoa',
        'Rotinas, tarefas e manutenção: passo a passo, horários (inclusive de sábado), prazos, responsáveis e pedidos com foto acompanhados até a solução',
        'Mural: avisos por setor, com a IA reescrevendo o texto num tom claro, pronto para mandar no WhatsApp',
        'Projetos e Playbook: etapas, andamento e fluxogramas gerados automaticamente; procedimentos importados de Word, PDF ou imagem e organizados em passos pela IA',
        'Reuniões: pauta, gravação com transcrição, ata escrita pela IA e tarefas criadas direto da ata',
        'Análise SWOT com notas, prioridades e planos de ação, com sugestões da IA',
        'Pessoas: equipe e organograma, treinamentos criados pela IA, PDI visível só para a gestão',
        'RH e ponto: jornada, banco de horas com tolerância, ajustes com motivo e histórico, exportação para planilha, sugestão de folgas pela IA e conferência com o relatório do TopPonto',
        'Assistente por voz, resumo do dia e busca geral, com dados de RH, ponto e PDI nunca enviados ao chat de IA'
      ],
      result:'Rotinas, tarefas, reuniões, treinamentos e ponto saíram de vários lugares e foram para um só. A gestão passou a ver o cumprimento das rotinas e o banco de horas sem montar planilha, os procedimentos documentados em fluxogramas viraram base para treinar quem chega, e atas e tarefas passaram a sair direto das reuniões. A migração dos ajustes do banco de horas foi feita com backup e conferência de totais, sem alterar nenhum saldo.',
      visuals:[
        {type:'flow',title:'Do WhatsApp e da planilha para um lugar só',items:[
          {i:'💬',t:'Antes',d:'WhatsApp, planilhas, papel e memória'},
          {i:'🧭',t:'Regras',d:'Jornada, tolerância, banco de horas e permissões'},
          {i:'🧩',t:'Sistema',d:'14 módulos em dia a dia, gestão e pessoas'},
          {i:'⚡',t:'Tempo real',d:'Mudou no celular, aparece no computador'},
          {i:'📊',t:'Gestão',d:'Rotinas e banco de horas sem montar planilha'}
        ]},
        {type:'istats',title:'Em números',items:[
          {n:'14',l:'módulos'},
          {n:'7',l:'análises automáticas'},
          {n:'2',l:'perfis de acesso'},
          {n:'0',l:'saldos alterados na migração'}
        ]},
        {type:'mods',title:'Dia a dia',items:[
          {i:'📋',t:'Painel',d:'Rotinas de 7 dias, atenção e desempenho'},
          {i:'☀️',t:'Meu dia',d:'Rotinas, tarefas e avisos de cada pessoa'},
          {i:'🔁',t:'Rotinas',d:'Passo a passo e horário de sábado'},
          {i:'✅',t:'Tarefas',d:'Prazo, responsável e passos marcados'},
          {i:'🛠️',t:'Manutenção',d:'Pedidos com foto até a solução'},
          {i:'📣',t:'Mural',d:'Avisos por setor reescritos pela IA'}
        ]},
        {type:'mods',title:'Gestão e pessoas',items:[
          {i:'🗂️',t:'Projetos',d:'Etapas, andamento e fluxograma automático'},
          {i:'📘',t:'Playbook',d:'Procedimentos de Word, PDF ou imagem em fluxogramas'},
          {i:'🎙️',t:'Reuniões',d:'Gravação, transcrição, ata e tarefas'},
          {i:'🧭',t:'SWOT',d:'Notas, prioridades e planos de ação'},
          {i:'👥',t:'Equipe',d:'Setores, cargos e organograma'},
          {i:'🎓',t:'Treinamentos',d:'Criados pela IA a partir do Playbook'},
          {i:'🌱',t:'PDI',d:'Metas e ações, visível só para a gestão'},
          {i:'⏱️',t:'RH e ponto',d:'Banco de horas, folgas e TopPonto'}
        ]},
        {type:'mods',title:'Análises que o sistema faz',items:[
          {i:'📈',t:'Cumprimento de rotinas',d:'Por pessoa, setor e período'},
          {i:'⚠️',t:'Pendências',d:'Atrasos que precisam de atenção'},
          {i:'🏗️',t:'Projetos',d:'Andamento de cada um'},
          {i:'⏳',t:'Banco de horas',d:'Saldo diário e acumulado, com tolerância'},
          {i:'🎯',t:'Prioridades SWOT',d:'Ordenadas a partir das notas'},
          {i:'🏖️',t:'Folgas',d:'Sugestão da IA conforme o saldo'},
          {i:'🔎',t:'Conferência de ponto',d:'Relatório eletrônico × registros internos'}
        ]},
        {type:'flow',title:'Confiabilidade',items:[
          {i:'🧪',t:'Testes',d:'Cálculos de ponto separados da interface e testados (Vitest)'},
          {i:'🖱️',t:'Ponta a ponta',d:'Uso real simulado no navegador (Playwright)'},
          {i:'💾',t:'Gravação',d:'Só confirma depois de salvar'},
          {i:'🗄️',t:'Migração',d:'Backup e conferência de totais'},
          {i:'🔒',t:'Privacidade',d:'RH, ponto e PDI fora do chat de IA'}
        ]},
        {type:'arch',title:'Arquitetura em camadas',items:[
          {name:'Frontend',items:['React 19 + TypeScript','Vite','Lucide, Montserrat e Raleway','Computador e celular, sem instalar']},
          {name:'Backend',items:['Vercel (site e funções no servidor)','Chave da IA nunca exposta no navegador','Leitura de Word, Excel, PDF e imagens']},
          {name:'IA',items:['Claude API (Anthropic)','Atas, treinamentos e Playbook','Mural, SWOT e sugestão de folgas','Assistente por voz']},
          {name:'Dados',items:['Supabase (PostgreSQL)','Login e perfis de acesso','Atualização em tempo real','Importação do TopPonto']}
        ]}
      ]
    },
    {
      id:'brbarbearia',
      kind:'Plataforma de Inteligência · Rede de Franquias · IA',
      loc:'Belém (PA)',
      niche:'Barbearia',
      title:'BR Barbearia',
      year:'2026',
      tags:['plataforma','ia','bi','dashboards'],
      short:'Painel de inteligência da rede: vendas, clima, feriados, Censo e trânsito, com chat de IA.',
      sub:'Painel web que junta os dados de vendas de uma rede de barbearias franqueadas com fontes externas (clima, feriados, Censo do IBGE, concorrência e trânsito) e mostra a cada dono de loja como a loja está, o que esperar dos próximos dias e onde agir. Tem também um chat com IA que responde perguntas sobre os números consultando os dados reais.',
      nums:[
        {n:'40',l:'lojas'},
        {n:'8',l:'fontes externas'},
        {n:'2a',l:'de histórico'}
      ],
      chips:['Node.js','Claude API','IBGE Censo','TomTom','+12'],
      metrics:[
        {n:'40',l:'lojas monitoradas (16 próprias e 24 franqueadas)'},
        {n:'8',l:'fontes de dados externas integradas'},
        {n:'2a',l:'de histórico por loja'},
        {n:'3k<i>+</i>',l:'dias medidos para testar o efeito da chuva'}
      ],
      stack:['Node.js 20 (ESM)','JavaScript','Python','HTML/CSS','Claude API (Anthropic)','Google Gemini (fallback)','MET Norway','NASA POWER','BrasilAPI','IBGE Censo 2022','Econodata','TomTom Traffic','OpenStreetMap / Nominatim','Photon','Render','Supabase (PostgreSQL)','GitHub'],
      challenge:'A rede tem cerca de 40 lojas ativas, 16 próprias e 24 franqueadas, em vários estados. Os dados existiam, mas estavam espalhados. O dono de uma loja não tinha como saber se o dia estava fraco, se a chuva atrapalhava, quanto rendia uma véspera de feriado, quais horários ficavam vazios ou como a loja se comparava com o bairro. A franqueadora também não tinha uma visão única da rede.',
      solutionIntro:'Construí um painel com dois tipos de acesso (franqueadora vê a rede inteira, franqueado vê só a própria loja, com a permissão decidida no servidor) e telas que respondem às perguntas do dia a dia:',
      solution:[
        'Hoje: serviços do dia por barbeiro, o mês até agora, o trânsito em frente à loja e alertas em "Fique de olho"',
        'O que vem pela frente: previsão de serviços dos próximos 7 dias, ajustada por clima, feriado, véspera e feriadão',
        'Histórico e Equipe: faturamento mês a mês, horários de pico, ocupação das cadeiras, check-in dos barbeiros e cortes por cadeira contra a média',
        'O Seu Bairro: homens de 15 a 59 anos e renda num raio de 1 km (Censo 2022 por setor), concorrentes em volta e mapa por setor censitário',
        'O Seu Mês: projeção de fechamento do mês, já descontando feriados',
        'Chat com IA (Claude) em português comum, com tool use: antes de responder, a IA consulta os números reais por ferramentas próprias do sistema',
        'Visão da franqueadora: movimento da semana de cada loja contra o esperado, alertas, unidades lado a lado, mapa da rede e conferência entre fontes'
      ],
      result:'Uma visão única da rede e de cada loja, com previsões ajustadas por clima e calendário e análises com teste de confiança. A crença de que "chuva derruba o movimento" foi refutada em mais de 3 mil dias medidos e a recomendação de reduzir a equipe na chuva saiu do painel, enquanto os efeitos de feriado, véspera e feriadão foram confirmados. A análise de bairro mostrou que o tipo de ponto pesa mais que a demografia.',
      visuals:[
        {type:'flow',title:'Do dado à decisão do franqueado',items:[
          {i:'🔌',t:'Coleta',d:'API da rede, SMC e 8 fontes externas'},
          {i:'🧮',t:'Cálculo',d:'Cache, efeitos e previsão no servidor'},
          {i:'🧪',t:'Validação',d:'Amostra mínima, 2 erros-padrão e réplica na rede'},
          {i:'📊',t:'Painel',d:'Hoje, próximos 7 dias, bairro e mês'},
          {i:'🤖',t:'Chat com IA',d:'Respostas com dados reais via tool use'}
        ]},
        {type:'istats',title:'Em números',items:[
          {n:'40',l:'lojas monitoradas'},
          {n:'8',l:'fontes externas'},
          {n:'3k<i>+</i>',l:'dias analisados'},
          {n:'2a',l:'de histórico por loja'}
        ]},
        {type:'mods',title:'Telas do franqueado',items:[
          {i:'📅',t:'Hoje',d:'Serviços por barbeiro, trânsito e alertas'},
          {i:'🌦️',t:'O que vem pela frente',d:'Previsão de 7 dias por clima e calendário'},
          {i:'📈',t:'Histórico',d:'Faturamento, picos e ocupação das cadeiras'},
          {i:'💈',t:'Equipe',d:'Check-in semanal e cortes por cadeira'},
          {i:'🗺️',t:'O Seu Bairro',d:'Censo 2022 em 1 km e concorrentes'},
          {i:'🎯',t:'O Seu Mês',d:'Projeção de fechamento sem feriados'},
          {i:'🔔',t:'Alertas',d:'Sino em todas as telas'},
          {i:'💬',t:'Chat com IA',d:'Perguntas em português comum'}
        ]},
        {type:'mods',title:'Análises estatísticas',items:[
          {i:'🌧️',t:'Efeito do clima',d:'Chuva só no horário de funcionamento, por loja e dia da semana'},
          {i:'🎉',t:'Efeito do calendário',d:'Feriado, véspera, dia seguinte e feriadão'},
          {i:'🧪',t:'Teste de confiança',d:'Amostra mínima e diferença acima de 2 erros-padrão'},
          {i:'🔁',t:'Validação na rede',d:'O efeito precisa se repetir em lojas do mesmo tipo de ponto'},
          {i:'📉',t:'Shrinkage',d:'Média × n ÷ (n + 6) quando há poucos casos'},
          {i:'🪑',t:'Ociosidade',d:'Cadeira vazia com barbeiro na loja'}
        ]},
        {type:'flow',title:'Segurança e acesso',items:[
          {i:'🔑',t:'Login',d:'Senha da franqueadora ou de cada loja'},
          {i:'🍪',t:'Sessão',d:'Cookie HMAC-SHA256, HttpOnly, SameSite e Secure'},
          {i:'🛡️',t:'Proteção',d:'Senha em tempo constante e bloqueio de IP'},
          {i:'🔒',t:'Isolamento',d:'Franqueado preso à própria loja no servidor'}
        ]},
        {type:'arch',title:'Arquitetura em camadas',items:[
          {name:'Frontend',items:['HTML/CSS/JS puros','Painel gerado por script Python','Mapas por setor censitário']},
          {name:'Backend',items:['Node.js 20 (ESM)','Sem framework, 1 dependência','Cache em disco','Auth e permissões','Render (deploy por push)']},
          {name:'IA',items:['Claude API com tool use','Streaming e cache de prompt','Gemini como reserva','Assistente sem IA como último recurso']},
          {name:'Dados',items:['API da rede + SMC','Reconciliação notas × SMC','Supabase (histórico de trânsito)','Detecção de falha de registro']}
        ]},
        {type:'arch',title:'Fontes de dados',items:[
          {name:'Fontes',items:['API de Inteligência da rede','SMC (câmeras por cadeira)','MET Norway','NASA POWER','BrasilAPI','IBGE Censo 2022','Econodata','TomTom Traffic','OpenStreetMap / Nominatim','Photon']}
        ]}
      ]
    },
    {
      id:'anser',
      kind:'SaaS · Gestão Estratégica & BPO · IA',
      loc:'Belém (PA)',
      niche:'Finanças',
      title:'Anser Insights',
      year:'2025',
      tags:['plataforma','ia','multiportal'],
      short:'Gestão estratégica, operacional e financeira da consultoria num só ambiente.',
      sub:'Plataforma web que reúne, em um único ambiente, ferramentas de gestão estratégica, operacional e financeira, tanto para a equipe interna da Anser Consultoria quanto para os empresários por ela atendidos.',
      nums:[
        {n:'8',l:'módulos'},
        {n:'4',l:'perfis'},
        {n:'3',l:'integrações'}
      ],
      chips:['React 18','Supabase','Claude','ClickUp','+8'],
      metrics:[
        {n:'8',l:'módulos independentes num só ambiente'},
        {n:'4',l:'perfis de acesso (admin, colaborador, 2 clientes)'},
        {n:'3',l:'integrações externas (ClickUp, Nibo, WhatsApp)'},
        {n:'2',l:'portais externos com dados isolados por cliente'}
      ],
      stack:['React 18','TypeScript','Tailwind','Vite (SWC)','Supabase','PostgreSQL','RLS','Claude','Recharts','ClickUp API','Nibo API','Tesseract.js (OCR)'],
      challenge:'A consultoria operava com dados espalhados entre planilhas, ferramentas de terceiros e controles manuais. Faltava uma visão consolidada da saúde financeira dos clientes, um fluxo de tarefas unificado e um canal próprio para o empresário acompanhar seus indicadores, tudo isso com níveis de acesso distintos por perfil.',
      solutionIntro:'Desenvolvi uma plataforma modular, com controle de acesso por role (admin, colaborador, cliente), onde cada área é acessada por um seletor de módulos após o login:',
      solution:[
        'Consultoria Estratégica com Radar Executivo (visão de todos os clientes, rankings, faturamento vs ponto de equilíbrio e gamificação dos consultores)',
        'Ficha de cliente com métricas financeiras, score de risco, atas e tarefas integradas ao ClickUp',
        'Consultor IA (Claude) com contexto dos clientes, que identifica riscos, resume atas e gera planos de ação',
        'Gestão BPO com Health Score por empresa, integração ao Nibo e conversor de faturas via OCR',
        'Dashboard Builder: criador de painéis com widgets configuráveis e campos calculados em JavaScript',
        'Portais externos (Cliente e Empresário) com login próprio e isolamento total de dados entre clientes',
        'Módulos de Credenciamentos, Labels (etiquetagem de e-mail por IA) e um CMS visual para a landing page'
      ],
      result:'Um só ambiente que substitui planilhas e ferramentas dispersas, com quatro perfis de acesso, integrações a ClickUp, Nibo e WhatsApp, e IA embarcada para transformar dados financeiros em recomendações acionáveis, para o consultor e para o cliente final.',
      visuals:[
        {type:'flow',title:'Ciclo da consultoria, ponta a ponta',items:[
          {i:'🏢',t:'Onboarding',d:'Cadastro do cliente e critérios de risco'},
          {i:'🔗',t:'Integração',d:'Dados do Nibo e tarefas do ClickUp'},
          {i:'📈',t:'Análise',d:'Health Score e Radar Executivo'},
          {i:'🤖',t:'Recomendação',d:'Consultor IA gera plano de ação'},
          {i:'📊',t:'Acompanhamento',d:'Cliente vê tudo no seu portal'}
        ]},
        {type:'mods',title:'Módulos da plataforma',items:[
          {i:'🎯',t:'Consultoria Estratégica',d:'Radar executivo, ficha de cliente e gamificação'},
          {i:'🤖',t:'Consultor IA',d:'Claude com contexto dos clientes e planos de ação'},
          {i:'📊',t:'Gestão BPO',d:'Health Score, Nibo e OCR de faturas'},
          {i:'🧩',t:'Dashboard Builder',d:'Widgets configuráveis e campos calculados'},
          {i:'📁',t:'Credenciamentos',d:'Contratos, certificações e histórico'},
          {i:'🏢',t:'Portal do Empresário',d:'Dados financeiros das próprias empresas'},
          {i:'🏷️',t:'Labels IA',d:'Etiquetagem automática de e-mail'},
          {i:'⚙️',t:'Administração + CMS',d:'Usuários, empresas e landing page'}
        ]},
        {type:'flow',title:'Controle de acesso por perfil',items:[
          {i:'🔑',t:'Login único',d:'Autenticação via Supabase'},
          {i:'🗂️',t:'Seletor de módulos',d:'Rota conforme a role'},
          {i:'👥',t:'4 perfis',d:'Admin · Colaborador · 2× Cliente'},
          {i:'🔒',t:'Dados isolados',d:'RLS por cliente no banco'}
        ]},
        {type:'mods',title:'Dados & Integrações',items:[
          {i:'💰',t:'Nibo',d:'Dados financeiros das empresas'},
          {i:'✅',t:'ClickUp',d:'Sincronização de tarefas externas'},
          {i:'📷',t:'OCR de Faturas',d:'Leitura de PDF/imagem com Tesseract.js'},
          {i:'❤️',t:'Health Score',d:'Cálculo de saúde financeira por empresa'}
        ]},
        {type:'arch',title:'Arquitetura em camadas',items:[
          {name:'Frontend',items:['React 18','TypeScript','Tailwind','Vite (SWC)','Recharts']},
          {name:'Backend',items:['Supabase','PostgreSQL','Auth','Storage','RLS']},
          {name:'IA & Integrações',items:['Claude','ClickUp API','Nibo API','Tesseract.js (OCR)','WhatsApp (Zappy)']},
          {name:'Dados',items:['Métricas financeiras','Health Score','OCR de faturas','DFC / fluxo de caixa','Isolamento por RLS']}
        ]}
      ]
    },
    {
      id:'praefectus',
      kind:'SaaS B2B · Licitações Públicas · IA',
      loc:'Belém (PA)',
      niche:'Licitação',
      title:'Praefectus',
      year:'2025',
      tags:['plataforma','ia','b2b'],
      short:'Gestão de licitações públicas com IA, do edital à execução do contrato.',
      sub:'Plataforma SaaS de gestão inteligente de licitações públicas brasileiras, que apoia empresas fornecedoras do setor público em todas as etapas do processo, da descoberta do edital à execução do contrato.',
      nums:[
        {n:'12',l:'módulos'},
        {n:'15<i>+</i>',l:'integrações'},
        {n:'3',l:'planos SaaS'}
      ],
      chips:['React 18','Supabase','pgvector','Claude','+12'],
      metrics:[
        {n:'12',l:'módulos integrados numa só plataforma'},
        {n:'15<i>+</i>',l:'integrações externas (PNCP, Receita, SEFAZ, Stripe…)'},
        {n:'2',l:'modelos de IA com roteamento por tarefa'},
        {n:'4',l:'camadas de autorização e permissão'}
      ],
      stack:['React 18','TypeScript','Vite','Tailwind','Shadcn/ui','React Query','Supabase','PostgreSQL','Edge Functions (Deno)','pgvector','pgmq','pg_cron','Claude','GPT-4o','Stripe','Capacitor / PWA'],
      challenge:'O processo licitatório é fragmentado, burocrático e disperso em dezenas de portais e leis. Empresas perdem oportunidades por não monitorar editais a tempo, erram na precificação e gastam horas em análise jurídica manual. O objetivo era centralizar tudo em uma plataforma com IA de ponta a ponta.',
      solutionIntro:'Construí uma plataforma completa com 12 módulos integrados, roteamento inteligente entre modelos de IA (Claude e GPT-4o por tipo de tarefa) e automações que cobrem todo o ciclo da licitação:',
      solution:[
        'Monitoramento automático de editais via crawler do PNCP, rodando por UF a cada hora, com busca full-text e semântica (pgvector) e score de viabilidade por IA',
        'Gestão de processos em Kanban, do "Publicado" ao "Ganho/Perdido", com workspace próprio por edital',
        'Extração automática de itens do edital com 4 camadas de fallback e cotação de preços em múltiplas fontes',
        'AURÉLIA, IA jurídica sobre a Lei 14.133/2021: resumo, checklist, análise de riscos e geração de peças (impugnação, recurso, reequilíbrio)',
        'Robô de lances para pregão eletrônico, com estratégia configurável, kill switch e auditoria em tempo real',
        'Módulos de contratos, financeiro (DRE, fluxo de caixa, NF-e, Open Finance) e WhatsApp CRM'
      ],
      result:'Uma plataforma B2B monetizada em três planos (R$197 a R$997/mês), com autorização granular em 4 camadas e mais de 15 integrações externas (PNCP, Receita Federal, SEFAZ, Stripe, Pluggy, WhatsApp). Um único produto que substitui planilhas, consultorias jurídicas e monitoramento manual.',
      visuals:[
        {type:'flow',title:'Ciclo da licitação, ponta a ponta',items:[
          {i:'📡',t:'Descoberta',d:'Crawler do PNCP + score de IA'},
          {i:'📋',t:'Análise',d:'AURÉLIA lê o edital (Lei 14.133)'},
          {i:'💰',t:'Proposta',d:'Extração de itens + cotação'},
          {i:'⚡',t:'Disputa',d:'Robô de lances em tempo real'},
          {i:'📝',t:'Contrato',d:'Aditivos, NF-e e financeiro'}
        ]},
        {type:'istats',title:'Em números',items:[
          {n:'12',l:'módulos integrados'},
          {n:'15<i>+</i>',l:'integrações externas'},
          {n:'9',l:'segmentos do crawler / UF'},
          {n:'3',l:'planos SaaS (R$197-997)'}
        ]},
        {type:'mods',title:'Módulos em destaque',items:[
          {i:'📡',t:'Monitoramento',d:'Editais do PNCP com busca semântica'},
          {i:'🗂️',t:'Processos Kanban',d:'Do "Publicado" ao "Ganho/Perdido"'},
          {i:'⚖️',t:'AURÉLIA IA Jurídica',d:'Análises e peças sobre a Lei 14.133'},
          {i:'🤖',t:'Robô de Lances',d:'Pregão automático com kill switch'},
          {i:'🧮',t:'Precificação',d:'Cotação multi-fonte e tributação'},
          {i:'📄',t:'Contratos',d:'Aditivos, SRP e auditoria por IA'},
          {i:'💹',t:'Financeiro',d:'DRE, fluxo de caixa e Open Finance'},
          {i:'💬',t:'WhatsApp CRM',d:'Pipeline de leads e broadcast'}
        ]},
        {type:'arch',title:'Arquitetura em camadas',items:[
          {name:'Frontend',items:['React 18','TypeScript','Vite','Tailwind','Shadcn/ui','React Query']},
          {name:'Backend',items:['Supabase','PostgreSQL','Edge Functions (Deno)','pgmq','pg_cron','pgvector']},
          {name:'IA & Serviços',items:['Claude','GPT-4o','Stripe','PNCP','Receita Federal','Pluggy']},
          {name:'Dados',items:['pgvector (busca semântica)','Full-text search','Cache 2 camadas','Fila pgmq','Cron pg_cron']}
        ]},
        {type:'mods',title:'Dados & Inteligência',items:[
          {i:'🔎',t:'Busca Semântica',d:'Editais vetorizados com pgvector'},
          {i:'🧠',t:'Roteamento de IA',d:'Claude e GPT-4o por tipo de tarefa'},
          {i:'⚡',t:'Cache & Rate Limit',d:'2 camadas de cache por tenant'},
          {i:'🗃️',t:'Enriquecimento',d:'CNPJ, certidões e Painel de Preços'}
        ]},
        {type:'arch',title:'Fontes de dados',items:[
          {name:'Fontes',items:['PNCP','ComprasGov','Portal da Transparência','Receita Federal','SEFAZ','Mercado Livre','IBGE','SINAPI / SICRO','Painel de Preços']}
        ]}
      ]
    },
    {
      id:'facilgestor',
      kind:'SaaS Multi-tenant · Gestão Financeira · ERP',
      loc:'Belém (PA)',
      niche:'Finanças',
      title:'Fácil Gestor',
      year:'2026',
      tags:['plataforma','financeiro','b2b'],
      short:'ERP financeiro para PMEs: conciliação bancária, rateio e DRE/DFC automáticos.',
      note:'multi-tenant',
      sub:'Sistema web de gestão financeira empresarial para pequenas e médias empresas. Um ERP financeiro simplificado, com fluxo de caixa, conciliação bancária, rateio por centro de custo e relatórios gerenciais (DRE e DFC) gerados automaticamente.',
      nums:[
        {n:'10',l:'módulos'},
        {n:'35<i>~</i>',l:'categorias'},
        {n:'100<i>%</i>',l:'conciliado'}
      ],
      chips:['React','Supabase','PostgreSQL','OFX/CSV','+8'],
      metrics:[
        {n:'10',l:'módulos no ciclo financeiro completo'},
        {n:'35<i>~</i>',l:'categorias padrão mapeadas para DRE e DFC'},
        {n:'100<i>%</i>',l:'das movimentações conciliadas no saldo real'},
        {n:'100<i>%</i>',l:'isolamento multi-tenant por organização'}
      ],
      stack:['React','TypeScript','Vite','Tailwind','Shadcn/ui','Supabase','PostgreSQL','Auth','Storage','date-fns','Lucide React','OFX / CSV'],
      challenge:'PMEs controlam o financeiro em planilhas soltas: o extrato bancário fica de um lado, os lançamentos internos de outro, e ninguém sabe o saldo real do dia. Sem taxonomia padronizada de categorias, gerar um DRE ou um fluxo de caixa gerencial exige retrabalho manual todo mês, e o resultado raramente bate. Além disso, o sistema precisava servir várias empresas com isolamento total de dados entre elas.',
      solutionIntro:'Desenvolvi uma aplicação SaaS multi-tenant onde cada empresa opera em sua própria organização isolada, com 10 módulos que cobrem o ciclo financeiro completo:',
      solution:[
        'Dashboard com entradas e saídas do mês, saldo atual e contas vencidas a pagar e a receber',
        'Movimentações com cadastro, categorização e suporte a lançamentos recorrentes por grupo de recorrência',
        'Contas a Pagar e a Receber derivadas das movimentações, com controle de vencimento e status',
        'Conciliação bancária com importação de extrato (OFX/CSV), associação a lançamentos internos e marcação de itens ignorados',
        'Rateio de uma movimentação em múltiplas categorias e centros de custo, por valor ou percentual',
        'Taxonomia padrão de ~35 categorias pré-definidas, cada uma mapeada para uma atividade do DFC e uma linha do DRE, na qual as categorias do usuário se ancoram',
        'DRE e DFC (método direto) gerados automaticamente, com linhas clicáveis que abrem o detalhamento das movimentações e respeitam os rateios'
      ],
      result:'Relatórios gerenciais que antes levavam dias de planilha passaram a ser consequência do lançamento do dia a dia. A conciliação garante que o saldo exibido seja o saldo real (saldo inicial + movimentações reconciliadas), e a taxonomia padrão faz o DRE e o DFC saírem consistentes entre empresas diferentes, sem configuração contábil por cliente.',
      visuals:[
        {type:'flow',title:'Do lançamento ao relatório gerencial',items:[
          {i:'✍️',t:'Lançamento',d:'Movimentações manuais e recorrentes'},
          {i:'📥',t:'Importação',d:'Extrato bancário em OFX ou CSV'},
          {i:'🔗',t:'Conciliação',d:'Extrato associado ao lançamento interno'},
          {i:'🧩',t:'Rateio',d:'Divisão por categoria e centro de custo'},
          {i:'📊',t:'Relatórios',d:'DRE e DFC prontos e detalháveis'}
        ]},
        {type:'istats',title:'Em números',items:[
          {n:'10',l:'módulos do sistema'},
          {n:'35<i>~</i>',l:'categorias padrão'},
          {n:'8',l:'subgrupos operacionais no DFC'},
          {n:'3',l:'seções do fluxo de caixa'}
        ]},
        {type:'mods',title:'Módulos do sistema',items:[
          {i:'🏠',t:'Dashboard',d:'Entradas, saídas, saldo e vencidos do mês'},
          {i:'🔁',t:'Movimentações',d:'Cadastro, categorização e recorrência'},
          {i:'📤',t:'Contas a Pagar',d:'Vencimento e status das despesas'},
          {i:'📥',t:'Contas a Receber',d:'Controle de recebimento das receitas'},
          {i:'🧾',t:'Extrato de Caixa',d:'Cronologia com saldo acumulado por dia'},
          {i:'🔗',t:'Conciliação',d:'Importação OFX/CSV e rateio'},
          {i:'🏷️',t:'Categorias',d:'Taxonomia padrão, DRE e tipo'},
          {i:'🏦',t:'Contas Bancárias',d:'Saldo calculado dinamicamente'}
        ]},
        {type:'mods',title:'Relatórios gerenciais',items:[
          {i:'📈',t:'DRE',d:'Receita bruta, deduções, CMV, despesas e EBITDA'},
          {i:'💧',t:'DFC (método direto)',d:'Operacional, investimento e financiamento'},
          {i:'🔍',t:'Drill-down',d:'Cada linha abre as movimentações que a compõem'},
          {i:'⚖️',t:'Rateio respeitado',d:'Parcelas aparecem em cada categoria de destino'}
        ]},
        {type:'flow',title:'Multi-tenancy e carga de dados',items:[
          {i:'🔑',t:'Login',d:'Autenticação via Supabase Auth'},
          {i:'🏢',t:'Organização',d:'useOrganization() resolve o tenant'},
          {i:'⚡',t:'Carga paralela',d:'useDashboardData() em páginas de 1.000'},
          {i:'🔒',t:'Filtro por tenant',d:'organization_id em toda query'}
        ]},
        {type:'arch',title:'Arquitetura em camadas',items:[
          {name:'Frontend',items:['React','TypeScript','Vite','Tailwind','Shadcn/ui','Lucide React','date-fns']},
          {name:'Backend',items:['Supabase','PostgreSQL','Auth','Storage','Multi-tenant por organization_id']},
          {name:'Domínio',items:['Movimentações','Rateios (apportionments)','Categorias padrão','Contas bancárias','Conciliação']},
          {name:'Saídas',items:['Dashboard','Extrato de caixa','DRE por linha','DFC método direto','Contas a pagar / receber']}
        ]}
      ]
    },
    {
      id:'greenfish',
      kind:'SaaS · Gestão de Estoque · Pescados',
      loc:'Belém (PA)',
      niche:'Pesca',
      title:'GreenFish',
      year:'2026',
      tags:['plataforma','financeiro','realtime'],
      short:'Controle de estoque de pescados: rendimento por lote, custo médio e margem real.',
      sub:'Aplicação web de gestão de estoque e controle financeiro para a GF Brasil, do setor de beneficiamento e comercialização de pescados. Rastreia o ciclo completo do peixe, da compra da matéria-prima fresca à venda do produto acabado, calculando custos, rendimentos e margens em cada etapa.',
      nums:[
        {n:'8',l:'módulos'},
        {n:'100<i>%</i>',l:'rastreável'},
        {n:'3',l:'exportações'}
      ],
      chips:['React 18','Supabase','Recharts','SheetJS','+8'],
      metrics:[
        {n:'8',l:'módulos do cadastro à análise de margem'},
        {n:'100<i>%</i>',l:'rastreabilidade do fornecedor ao cliente'},
        {n:'3',l:'visões exportáveis: lotes, estoque e saídas'},
        {n:'2',l:'formatos de exportação: Excel e PDF'}
      ],
      stack:['React 18','TypeScript','Vite 5','Tailwind CSS','Supabase','PostgreSQL (JSONB)','Realtime','Supabase Auth','Recharts','SheetJS (xlsx)','jsPDF','jsPDF-autotable'],
      challenge:'No beneficiamento de pescado, o custo real só aparece depois do processamento: o peixe fresco entra em quilos e sai em quilos de produto acabado, com um rendimento que varia por fornecedor e por lote. Sem esse cálculo, a empresa vendia sem saber a margem verdadeira, não conseguia comparar fornecedores e perdia a rastreabilidade entre a compra, o lote processado e a venda.',
      solutionIntro:'Desenvolvi uma aplicação que acompanha o ciclo completo do peixe, calculando custo e rendimento automaticamente a cada etapa:',
      solution:[
        'Cadastros de matéria-prima (espécie, unidade, preço da última compra e rendimento médio histórico) e de embalagens, com custo por kg calculado automaticamente',
        'Fichas técnicas que vinculam espécie e embalagem, gerando o código do produto acabado e o custo de embalagem por kg',
        'Lançamento de lotes com fornecedores, kg e preço por kg, classificação de tamanho e os produtos acabados gerados, numerados com prefixo GFE',
        'Cálculo automático de rendimento do lote (kg de produto ÷ kg fresco) e de custo médio por kg, somando matéria-prima, processamento e embalagem',
        'Estoque com custo médio ponderado pelo kg disponível de cada lote, refletindo o custo real de reposição quando há lotes com custos diferentes',
        'Saídas de venda com validação de estoque, margem bruta e margem percentual calculadas na hora, mais gráficos de faturamento e ranking de clientes',
        'Exportação de lotes, estoque e saídas em Excel com valores brutos e em PDF formatado com a identidade visual da GF Brasil, com bibliotecas carregadas sob demanda'
      ],
      result:'A empresa passou a saber a margem real de cada venda e o rendimento de cada fornecedor, com rastreabilidade completa: dá para seguir qual fornecedor vendeu o peixe, em qual lote foi processado, para qual cliente foi e qual margem gerou. As alterações se propagam em tempo real entre os usuários conectados, e cada venda registra autor e horário para auditoria.',
      visuals:[
        {type:'flow',title:'Do peixe fresco ao resultado da venda',items:[
          {i:'🐟',t:'Compra',d:'Fornecedor, kg e preço por tamanho'},
          {i:'🏭',t:'Processamento',d:'Lote GFE com rendimento calculado'},
          {i:'📦',t:'Produto acabado',d:'Ficha técnica com espécie e embalagem'},
          {i:'⚖️',t:'Custo médio',d:'MP + processamento + embalagem'},
          {i:'💵',t:'Venda',d:'Margem bruta e % na hora do registro'}
        ]},
        {type:'istats',title:'Em números',items:[
          {n:'8',l:'módulos do sistema'},
          {n:'5',l:'coleções de dados em JSONB'},
          {n:'3',l:'visões exportáveis'},
          {n:'2',l:'formatos de relatório'}
        ]},
        {type:'mods',title:'Módulos do sistema',items:[
          {i:'🐟',t:'Matéria-Prima',d:'Espécies, preço de compra e rendimento histórico'},
          {i:'📦',t:'Embalagens',d:'Custo por kg de produto embalado'},
          {i:'📋',t:'Fichas Técnicas',d:'Espécie + embalagem viram produto acabado'},
          {i:'🏭',t:'Lotes',d:'Entrada, processamento e rendimento por lote'},
          {i:'🗃️',t:'Produtos',d:'Consolidação dos lotes por produto'},
          {i:'⚖️',t:'Estoque',d:'Custo médio ponderado e composição'},
          {i:'💵',t:'Saídas',d:'Vendas com margem e ranking de clientes'},
          {i:'📊',t:'Dashboard',d:'Faturamento, margem e volume em estoque'}
        ]},
        {type:'mods',title:'Cálculos automáticos',items:[
          {i:'📈',t:'Rendimento',d:'kg de produto ÷ kg de peixe fresco'},
          {i:'🧮',t:'Custo médio/kg',d:'MP + processamento + embalagem'},
          {i:'⚖️',t:'Média ponderada',d:'Pelo kg disponível de cada lote'},
          {i:'💰',t:'Margem',d:'Preço − custo médio, em R$ e em %'}
        ]},
        {type:'flow',title:'Rastreabilidade ponta a ponta',items:[
          {i:'🚚',t:'Fornecedor',d:'Quem vendeu o peixe e a que preço'},
          {i:'🏭',t:'Lote GFE',d:'Onde foi processado e com que rendimento'},
          {i:'📦',t:'Produto',d:'O que saiu do processamento'},
          {i:'🧾',t:'Cliente',d:'Nota fiscal, margem real e auditoria'}
        ]},
        {type:'arch',title:'Arquitetura em camadas',items:[
          {name:'Frontend',items:['React 18','TypeScript','Vite 5','Tailwind CSS','Recharts']},
          {name:'Backend',items:['Supabase','PostgreSQL','JSONB (app_data)','Realtime','Supabase Auth']},
          {name:'Domínio',items:['Matérias-primas','Embalagens','Fichas técnicas','Lotes','Saídas']},
          {name:'Saídas',items:['Custo médio ponderado','Rendimento por lote','Margem por venda','Excel (SheetJS)','PDF (jsPDF)']}
        ]}
      ]
    },
    {
      id:'bira',
      kind:'SaaS · Automotivo · BI & Integração',
      loc:'Belém (PA)',
      niche:'Concessionária',
      title:'Bira Veículos',
      year:'2026',
      tags:['plataforma','b2b'],
      short:'Gestão comercial de concessionária: vendas, estoque e margem por veículo.',
      sub:'Plataforma web de gestão comercial e financeira do Grupo Bira Veículos, em Belém (PA). Consolida vendas, estoque, lucratividade e equipe num só painel, integrando direto com as APIs da Autoconf e eliminando a dependência de planilhas manuais.',
      nums:[
        {n:'10',l:'módulos'},
        {n:'5',l:'perfis'},
        {n:'78',l:'colunas/venda'}
      ],
      chips:['React 18','Supabase','React Query','Autoconf API','+8'],
      metrics:[
        {n:'10',l:'módulos, entre entregues e em evolução'},
        {n:'5',l:'perfis na hierarquia de permissões'},
        {n:'2',l:'APIs Autoconf integradas (estoque e relatórios)'},
        {n:'78',l:'colunas por venda tratadas no CSV financeiro'}
      ],
      stack:['React 18','TypeScript','Vite','Tailwind CSS','Shadcn/ui','Recharts','TanStack React Query v5','Supabase','PostgreSQL','Auth','RLS','Autoconf API'],
      challenge:'O grupo acompanhava vendas, estoque e lucratividade em planilhas manuais, alimentadas à mão a partir da Autoconf. O dado existia, mas chegava tarde e desencontrado: o estoque real do showroom ficava numa API, o resultado financeiro do mês vinha em CSV por outra, e ninguém conseguia ver margem por veículo, por marca ou por vendedor sem retrabalho. Faltava também controle de quem enxerga o quê, num grupo com várias unidades e níveis de gestão.',
      solutionIntro:'Construí uma plataforma que lê as duas APIs da Autoconf e transforma o dado bruto em análise de margem, com acesso controlado por perfil:',
      solution:[
        'Integração com a API de Site da Autoconf para exibir em tempo real os veículos de showroom e atacado, em abas de varejo, atacado, vendidos e devolvidos',
        'Integração com a API de Relatórios, que devolve um CSV de cerca de 78 colunas por venda, com parse e mapeamento dos campos financeiros',
        'Cálculo de KPIs por venda: lucro bruto, margem, markup, percentual por categoria de custo e tempo em estoque',
        'Aba de Resumos com tabelas analíticas por placa, modalidade e marca, filtráveis por mês, modalidade, revenda de origem e placa',
        'Gráficos de performance por vendedor, modalidade, marca e evolução no tempo, além de módulo análogo para a operação de motos',
        'Autenticação com hierarquia de cinco perfis (admin, diretor, gerente, operacional e funcionário) e rotas protegidas com RLS no banco',
        'Estoque interno em cadastro manual no Supabase, complementando o que vem da API, junto de gestão de equipe e unidades'
      ],
      result:'As planilhas manuais deram lugar a um painel único, em que a margem de cada veículo vendido aparece já calculada e segmentada por placa, marca, modalidade e revenda. Os módulos de funil, leads, captação, metas e relatórios seguem em desenvolvimento, ampliando a plataforma do resultado financeiro para todo o ciclo comercial.',
      visuals:[
        {type:'flow',title:'Do CSV da Autoconf à margem por veículo',items:[
          {i:'🔌',t:'Autoconf',d:'APIs de estoque e de relatórios'},
          {i:'📄',t:'Parse do CSV',d:'~78 colunas mapeadas por venda'},
          {i:'🧮',t:'KPIs',d:'Lucro, margem, markup e tempo em estoque'},
          {i:'🔎',t:'Filtros',d:'Mês, modalidade, origem e placa'},
          {i:'📊',t:'Resumos',d:'Por placa, marca e modalidade'}
        ]},
        {type:'istats',title:'Em números',items:[
          {n:'10',l:'módulos da plataforma'},
          {n:'5',l:'perfis de permissão'},
          {n:'2',l:'APIs Autoconf integradas'},
          {n:'78',l:'colunas por venda no CSV'}
        ]},
        {type:'mods',title:'Módulos da plataforma',items:[
          {i:'🚗',t:'Lucratividade Veículos',d:'Vendas, estoque e resumos integrados'},
          {i:'🏍️',t:'Lucratividade Motos',d:'Mesma análise para a operação de motos'},
          {i:'📈',t:'Visão Geral',d:'KPIs consolidados de todas as unidades'},
          {i:'👥',t:'Gestão de Equipe',d:'Vendedores, perfis e permissões'},
          {i:'⚙️',t:'Configurações',d:'Unidades e parâmetros do sistema'},
          {i:'🔻',t:'Funil de Vendas',d:'Pipeline de negociações · em evolução'},
          {i:'🎯',t:'Leads e Metas',d:'Captação e acompanhamento · em evolução'},
          {i:'📑',t:'Relatórios',d:'Exportações por período · em evolução'}
        ]},
        {type:'mods',title:'Integração Autoconf',items:[
          {i:'🏬',t:'API de Site',d:'Showroom e atacado em tempo real'},
          {i:'💹',t:'API de Relatórios',d:'CSV financeiro atualizado diariamente'},
          {i:'🔑',t:'Autenticação',d:'Header bearer e credenciais em query'},
          {i:'🗺️',t:'Mapeamento',d:'Placa, revenda, custos, comissão e margem'}
        ]},
        {type:'flow',title:'Hierarquia de acesso',items:[
          {i:'🛡️',t:'Admin',d:'Controle total da plataforma'},
          {i:'🏢',t:'Diretor',d:'Visão consolidada do grupo'},
          {i:'📋',t:'Gerente',d:'Resultado da própria unidade'},
          {i:'🧑‍💼',t:'Operacional e funcionário',d:'Acesso restrito por papel'}
        ]},
        {type:'arch',title:'Arquitetura em camadas',items:[
          {name:'Frontend',items:['React 18','TypeScript','Vite','Tailwind CSS','Shadcn/ui','Recharts']},
          {name:'Estado',items:['TanStack React Query v5','Cache por consulta','Refetch por período']},
          {name:'Backend',items:['Supabase','PostgreSQL','Auth','RLS','profiles / user_roles']},
          {name:'Integrações',items:['Autoconf Site API','Autoconf Relatórios API','CSV financeiro','Estoque em tempo real']}
        ]}
      ]
    },
    {
      id:'unidas',
      kind:'BI & Data · Atribuição de Canal',
      loc:'Belo Horizonte (MG)',
      niche:'Concessionária',
      title:'Unidas',
      year:'2021-2024',
      tags:['dashboards','bi'],
      short:'Vendas por canal, loja e modelo nas três bandeiras do grupo.',
      sub:'Estruturação de dados e dashboards de vendas para as três bandeiras do grupo Unidas (RAC, Seminovos e Frotas), medindo de onde vem cada venda entre 15 canais de origem, como gira o estoque por loja e quais modelos sustentam o resultado.',
      nums:[
        {n:'3',l:'bandeiras'},
        {n:'15',l:'canais'},
        {n:'3<i>a</i>',l:'de atuação'}
      ],
      chips:['Power BI','SQL','Looker Studio','Excel','+4'],
      metrics:[
        {n:'3',l:'bandeiras atendidas (RAC, Seminovos e Frotas)'},
        {n:'15',l:'canais de origem medidos por venda'},
        {n:'3<i>a</i>',l:'de estruturação e evolução da análise'},
        {n:'100<i>%</i>',l:'das vendas atribuídas ao canal de origem'}
      ],
      stack:['Power BI','SQL','Looker Studio','Excel','Google Analytics','Modelagem de dados','Web Analytics','Storytelling de dados'],
      challenge:'O grupo vendia por muitos caminhos ao mesmo tempo: site próprio, loja física, portais como Webmotors, OLX e Mercado Livre, redes sociais, e-mail, telefone e retorno de cliente. Sabia-se o total vendido, mas não o que cada canal trazia de fato, então o investimento em mídia era decidido no achismo. Do lado do estoque, faltava enxergar quanto tempo um carro demorava para sair e quais modelos giravam rápido, informação que define o que comprar na próxima reposição.',
      solutionIntro:'Estruturei a coleta e a modelagem dos dados de venda das três bandeiras, ligando cada negócio fechado à sua origem e ao giro do estoque:',
      solution:[
        'Modelagem da venda com o canal de origem atribuído, cobrindo 15 caminhos entre site próprio, loja física, portais, redes sociais, e-mail, telefone e retorno de cliente',
        'Consultas em SQL para extrair e cruzar as bases de venda, estoque e mídia, padronizando o que era comparável entre as três bandeiras',
        'Indicador de tempo médio para venda de um veículo, expondo o giro do estoque e onde o capital ficava parado',
        'Ranking de marcas e modelos por volume vendido, orientando a decisão de reposição e de composição do pátio',
        'Comparação de desempenho entre lojas, mostrando a distribuição do resultado dentro da rede',
        'Painéis em Power BI e Looker Studio com filtros de loja, marca, modelo e período, atualizados no ritmo da operação',
        'Séries de acompanhamento mensal, revelando a sazonalidade da venda ao longo do ano'
      ],
      result:'A discussão de mídia passou a ter base: dava para ver quanto o site próprio trazia frente aos portais pagos e às redes sociais, e redirecionar investimento a partir disso. O tempo médio de venda e o ranking de modelos passaram a orientar a reposição do estoque, e a comparação entre lojas tornou visível onde a operação rendia mais, tudo sob o mesmo padrão nas três bandeiras.',
      visuals:[
        {type:'flow',title:'Da venda registrada à decisão de investimento',items:[
          {i:'🗄️',t:'Bases',d:'Venda, estoque e mídia por bandeira'},
          {i:'🧹',t:'Tratamento',d:'SQL e Excel padronizando as fontes'},
          {i:'🔗',t:'Atribuição',d:'Cada venda ligada ao canal de origem'},
          {i:'📊',t:'Painéis',d:'Power BI e Looker Studio'},
          {i:'🎯',t:'Decisão',d:'Mídia, reposição e metas por loja'}
        ]},
        {type:'istats',title:'Em números',items:[
          {n:'3',l:'bandeiras do grupo'},
          {n:'15',l:'canais de origem'},
          {n:'3<i>a</i>',l:'de acompanhamento'},
          {n:'100<i>%</i>',l:'das vendas atribuídas'}
        ]},
        {type:'mods',title:'As três bandeiras',items:[
          {i:'🚗',t:'Unidas RAC',d:'Aluguel de carros e uso da frota'},
          {i:'🏷️',t:'Unidas Seminovos',d:'Venda de veículos por canal e loja'},
          {i:'🚙',t:'Unidas Frotas',d:'Gestão de frotas e contratos'}
        ]},
        {type:'mods',title:'Canais de origem medidos',items:[
          {i:'🌐',t:'Próprios',d:'Site próprio e loja física'},
          {i:'🏪',t:'Portais',d:'Webmotors, OLX e Mercado Livre'},
          {i:'📱',t:'Redes',d:'Instagram e Facebook'},
          {i:'📞',t:'Direto',d:'Telefone, e-mail e retorno de cliente'}
        ]},
        {type:'flow',title:'O que os painéis respondiam',items:[
          {i:'📍',t:'De onde vem',d:'Canal que originou cada venda'},
          {i:'⏱️',t:'Quanto demora',d:'Tempo médio para vender um carro'},
          {i:'🚙',t:'O que gira',d:'Marcas e modelos mais vendidos'},
          {i:'🏬',t:'Qual loja',d:'Distribuição do resultado na rede'}
        ]},
        {type:'arch',title:'Camadas do trabalho analítico',items:[
          {name:'Coleta',items:['Bases de venda','Estoque','Canais de mídia','Google Analytics']},
          {name:'Tratamento',items:['SQL','Excel','Padronização entre bandeiras','Modelagem de dados']},
          {name:'Visualização',items:['Power BI','Looker Studio','Filtros por loja, marca e modelo','Séries mensais']},
          {name:'Entrega',items:['Times de operação','Diretoria','Decisão de mídia','Reposição de estoque']}
        ]}
      ]
    },
    {
      id:'rubenslopes',
      kind:'SaaS · Advocacia · IA Jurídica',
      loc:'Belém (PA)',
      niche:'Advocacia',
      title:'Rubens Lopes Advocacia',
      year:'2026',
      tags:['plataforma','ia','b2b'],
      short:'Sistema operacional jurídico com IA, da captação ao relatório.',
      sub:'Sistema operacional jurídico com inteligência artificial para escritórios de advocacia. Cobre o ciclo completo do escritório (captação e triagem, clientes, casos e processos, documentos, comunicação e relatórios), com IA embarcada na triagem, na análise de documentos e no assistente jurídico.',
      nums:[
        {n:'10',l:'módulos'},
        {n:'9',l:'tabelas'},
        {n:'3',l:'frentes de IA'}
      ],
      chips:['React','TypeScript','Supabase','Gemini','+8'],
      metrics:[
        {n:'10',l:'módulos cobrindo o ciclo do escritório'},
        {n:'9',l:'tabelas no banco, de clientes a mensagens de IA'},
        {n:'3',l:'frentes de IA: triagem, documentos e assistente'},
        {n:'2',l:'canais de comunicação integrados (WhatsApp e e-mail)'}
      ],
      stack:['React','TypeScript','Shadcn/ui','Tailwind CSS','Supabase','PostgreSQL','Supabase Auth','Supabase Storage','Google Gemini','Kanban customizável','Geração de documentos','Exportação em PDF'],
      challenge:'Escritórios de advocacia operam em ferramentas desconectadas: o contato do possível cliente chega pelo WhatsApp, o caso vive numa planilha, os documentos ficam espalhados em pastas e o relatório para o sócio é montado à mão no fim do mês. O conhecimento do escritório, como petições, pareceres e histórico de casos, fica preso em arquivos que ninguém consegue consultar rápido. Faltava um ambiente único que ligasse a captação ao resultado, com a IA ajudando onde o trabalho é mais repetitivo.',
      solutionIntro:'Desenvolvi um sistema operacional jurídico com dez módulos integrados, autenticação por e-mail e senha e IA aplicada em três frentes distintas:',
      solution:[
        'Captação e Triagem com classificação por IA do possível cliente, que qualifica o contato e permite criar o caso já a partir da triagem',
        'Gestão de Clientes com cadastro completo, quadro Kanban customizável e listas suspensas dinâmicas, configuráveis pelo próprio escritório',
        'Perfil do cliente reunindo seus casos e processos, gerenciador de documentos e uma base de conhecimento por cliente que alimenta a IA',
        'Casos e Processos em quadro visual, acompanhando cada processo do início ao desfecho',
        'LawAgent IA, assistente de conversa sobre o Google Gemini, com histórico persistido no banco',
        'Cérebro Jurídico com análise de documentos por IA, análise preditiva e apoio à estratégia jurídica',
        'Automação Documental para geração de petições, procurações e demais peças recorrentes',
        'Comunicação em caixa de entrada única de WhatsApp e e-mail, e Relatórios de produtividade, receita e conversão com exportação em PDF'
      ],
      result:'O escritório passou a operar num ambiente só: o contato entra pela triagem, vira cliente e caso, acumula documentos e conversas, e chega ao relatório sem passar por planilha. A base de conhecimento por cliente e o assistente jurídico transformam o acervo do escritório em consulta imediata, e a automação documental tira da mão o que era repetitivo na produção de peças.',
      visuals:[
        {type:'flow',title:'Do primeiro contato ao relatório',items:[
          {i:'📥',t:'Captação',d:'Triagem com classificação por IA'},
          {i:'👤',t:'Cliente',d:'Cadastro e Kanban customizável'},
          {i:'⚖️',t:'Caso',d:'Processo acompanhado em quadro visual'},
          {i:'📄',t:'Documentos',d:'Peças geradas e acervo por cliente'},
          {i:'📊',t:'Relatório',d:'Produtividade, receita e conversão'}
        ]},
        {type:'istats',title:'Em números',items:[
          {n:'10',l:'módulos integrados'},
          {n:'9',l:'tabelas no banco'},
          {n:'3',l:'frentes de IA'},
          {n:'2',l:'canais de comunicação'}
        ]},
        {type:'mods',title:'Módulos do sistema',items:[
          {i:'🏠',t:'Painel Principal',d:'Indicadores e visão geral do escritório'},
          {i:'📥',t:'Captação e Triagem',d:'Qualificação do possível cliente por IA'},
          {i:'👥',t:'Clientes',d:'Cadastro, Kanban e campos customizáveis'},
          {i:'⚖️',t:'Casos e Processos',d:'Acompanhamento visual de cada processo'},
          {i:'🤖',t:'LawAgent IA',d:'Assistente jurídico com histórico salvo'},
          {i:'🧠',t:'Cérebro Jurídico',d:'Análise de documentos e estratégia'},
          {i:'📝',t:'Automação Documental',d:'Petições, procurações e peças'},
          {i:'💬',t:'Comunicação',d:'WhatsApp e e-mail em caixa única'}
        ]},
        {type:'mods',title:'IA aplicada',items:[
          {i:'🔍',t:'Triagem',d:'Classificação do possível cliente na entrada'},
          {i:'📑',t:'Análise documental',d:'Leitura e interpretação de peças'},
          {i:'💬',t:'LawAgent',d:'Conversa sobre Gemini com contexto do escritório'},
          {i:'📚',t:'Base por cliente',d:'Acervo que alimenta a inteligência do sistema'}
        ]},
        {type:'flow',title:'Perfil do cliente, em três frentes',items:[
          {i:'⚖️',t:'Casos',d:'Processos vinculados ao cliente'},
          {i:'📁',t:'Documentos',d:'Envio, consulta e exclusão de arquivos'},
          {i:'📚',t:'Base de conhecimento',d:'Material que alimenta a IA do cliente'},
          {i:'🔗',t:'Tudo conectado',d:'Um histórico só por cliente'}
        ]},
        {type:'arch',title:'Arquitetura em camadas',items:[
          {name:'Frontend',items:['React','TypeScript','Shadcn/ui','Tailwind CSS','Kanban customizável']},
          {name:'Backend',items:['Supabase','PostgreSQL','Auth','Storage','9 tabelas']},
          {name:'IA',items:['Google Gemini','Triagem de leads','Análise documental','Histórico de conversas']},
          {name:'Saídas',items:['Petições e procurações','Relatórios em PDF','Caixa de WhatsApp e e-mail','Indicadores do escritório']}
        ]}
      ]
    },
    {
      id:'fella',
      kind:'SaaS · Varejo de Moda · IA',
      loc:'Belém (PA)',
      niche:'Moda',
      title:'Fella Company',
      year:'2026',
      tags:['plataforma','ia','realtime'],
      short:'Vendas no WhatsApp com IA: funil, compliance e LTV num painel só.',
      sub:'Plataforma comercial inteligente para o varejo de moda, que acompanha o atendimento de vendas no WhatsApp com duas IAs em paralelo: uma que apoia o vendedor na conversa e outra que audita cada mensagem contra a política comercial, alertando a gerência em tempo real.',
      nums:[
        {n:'100<i>%</i>',l:'auditado'},
        {n:'8',l:'violações detectadas'},
        {n:'30<i>s</i>',l:'por relatório'}
      ],
      chips:['Claude','WhatsApp','SVG Charts','Registry','+6'],
      metrics:[
        {n:'100<i>%</i>',l:'das mensagens auditadas, geradas ou digitadas'},
        {n:'8',l:'tipos de violação detectados automaticamente'},
        {n:'3',l:'níveis de alerta ao gerente (crítico, alto, médio)'},
        {n:'30<i>s</i>',l:'entre relatórios automáticos de performance'}
      ],
      stack:['Claude','WhatsApp','JavaScript','SVG (gráficos)','Registry pattern','Dark mode','Filtros de período','Análise de sentimento'],
      challenge:'No varejo de moda, a venda acontece no WhatsApp e some ali dentro. A gerência não enxerga o funil, não sabe quantas conversas viraram venda, e principalmente não tem como auditar o que foi prometido: desconto acima do permitido, Pix fora da conta oficial, conversa levada para canal pessoal. Quando o desvio aparece, já virou prejuízo ou problema. Faltava enxergar o atendimento enquanto ele acontece, sem colocar um supervisor lendo conversa por conversa.',
      solutionIntro:'Construí uma plataforma com duas inteligências rodando em paralelo sobre o mesmo atendimento, uma apoiando a venda e outra auditando a conduta:',
      solution:[
        'IA de vendas com prompt dedicado que sugere a resposta ideal do vendedor e devolve, em JSON estruturado, o estágio do funil, o score de conversão, o sentimento do cliente e a aderência ao script',
        'IA de compliance com prompt separado, que analisa toda mensagem enviada, tanto a gerada pela IA quanto a digitada pelo vendedor, e detecta 8 tipos de violação de política comercial',
        'Alerta em tempo real no painel do gerente, classificado em crítico, alto e médio, atualizando contadores, score de risco por vendedor e log de ocorrências',
        'Relatório automático de performance a cada 30 segundos, disparado só quando há conversa nova, com ranking de vendedores por conversão e recomendação de ação',
        'Dashboard com filtros de hoje, semana, mês e período personalizado, e gráficos SVG cujo eixo se adapta ao recorte escolhido',
        'Performance individual por vendedor, com conversão, conversas, vendas, receita, aderência ao script e taxa de fechamento real',
        'Funil e CRM filtráveis por vendedor, gestão de clientes em recorrentes, compra única e follow-up, e módulo de reativação com score de recompra',
        'Análise de LTV e distribuição de pedidos, separando o comportamento do cliente recorrente do cliente de compra única'
      ],
      result:'A gerência passou a ver o funil e a conduta do time no mesmo painel, enquanto o atendimento acontece. O desvio de política deixou de ser descoberto depois do fato e passa a gerar alerta na hora, com registro de quem, quando e qual regra foi violada. A leitura de LTV e recompra separa o cliente recorrente do eventual, mostrando onde a reativação tem mais chance de retorno.',
      visuals:[
        {type:'flow',title:'Da mensagem ao alerta do gerente',items:[
          {i:'💬',t:'Conversa',d:'Cliente e vendedor no WhatsApp'},
          {i:'🤖',t:'IA de vendas',d:'Resposta ideal e leitura do funil'},
          {i:'🛡️',t:'IA de compliance',d:'Auditoria de toda mensagem enviada'},
          {i:'🚨',t:'Alerta',d:'Crítico, alto ou médio ao gerente'},
          {i:'📊',t:'Relatório',d:'Performance consolidada a cada 30s'}
        ]},
        {type:'istats',title:'Em números',items:[
          {n:'2',l:'IAs em paralelo'},
          {n:'8',l:'tipos de violação'},
          {n:'3',l:'níveis de alerta'},
          {n:'30<i>s</i>',l:'ciclo de relatório'}
        ]},
        {type:'mods',title:'Módulos do painel',items:[
          {i:'📈',t:'Visão Geral',d:'KPIs e atividade em gráfico SVG'},
          {i:'🏅',t:'Performance Individual',d:'Conversão, receita e script por vendedor'},
          {i:'🔻',t:'Funil e CRM',d:'Etapas filtráveis por vendedor'},
          {i:'💬',t:'Histórico de Conversas',d:'Resultado, score e ocorrências'},
          {i:'👥',t:'Gestão de Clientes',d:'Recorrentes, compra única e follow-up'},
          {i:'💰',t:'LTV e Pedidos',d:'Ticket, margem e faixas de pedido'},
          {i:'🛡️',t:'Compliance',d:'Log completo com ação e status'},
          {i:'🔄',t:'Reativação',d:'Score de recompra e tempo sem comprar'}
        ]},
        {type:'mods',title:'O que a IA de compliance detecta',items:[
          {i:'🏷️',t:'Desconto e preço',d:'Desconto excedido e valor fora da faixa'},
          {i:'💳',t:'Pagamento',d:'Pix não autorizado fora da conta oficial'},
          {i:'📵',t:'Canal e promessa',d:'Desvio de canal e promessa fora da política'},
          {i:'🔒',t:'Informação',d:'Dado interno revelado e dado sensível'}
        ]},
        {type:'flow',title:'O que a IA de vendas devolve',items:[
          {i:'💡',t:'Resposta',d:'Sugestão ideal para o vendedor'},
          {i:'🔻',t:'Estágio',d:'Onde a conversa está no funil'},
          {i:'🎯',t:'Score',d:'Probabilidade de conversão'},
          {i:'😊',t:'Sentimento',d:'Humor do cliente e aderência ao script'}
        ]},
        {type:'arch',title:'Arquitetura em camadas',items:[
          {name:'Atendimento',items:['WhatsApp','Distribuição round-robin','Histórico por conversa']},
          {name:'Inteligência',items:['Prompt de vendas','Prompt de compliance','JSON estruturado','Análise de sentimento']},
          {name:'Painel',items:['Gráficos SVG','Filtros de período','Registry de modais','Dark mode']},
          {name:'Saídas',items:['Alertas por severidade','Relatório automático','Score de risco','LTV e reativação']}
        ]}
      ]
    },
    {
      id:'allianz',
      kind:'BI & Data · Tracking · Seguros',
      loc:'São Paulo (SP)',
      niche:'Seguros',
      title:'Allianz Brasil',
      year:'2019-2020',
      tags:['tracking','bi'],
      short:'Dados de site e sistema cruzados com o comercial em dashboards.',
      sub:'Estruturação de tracking de eventos e dashboards de alta complexidade para as bandeiras Allianz Seguros e Allianz Net, cruzando o comportamento digital no site e no sistema com os dados comerciais vindos de CRM e planilhas.',
      nums:[
        {n:'2',l:'bandeiras'},
        {n:'3',l:'fontes cruzadas'},
        {n:'100<i>%</i>',l:'rastreado'}
      ],
      chips:['Google Analytics','Data Studio','SQL','Tagueamento','+4'],
      metrics:[
        {n:'2',l:'bandeiras atendidas (Allianz Seguros e Allianz Net)'},
        {n:'3',l:'origens cruzadas: site, sistema e comercial'},
        {n:'2<i>a</i>',l:'de estruturação e evolução do tracking'},
        {n:'100<i>%</i>',l:'das cotações rastreadas da origem ao desfecho'}
      ],
      stack:['Google Analytics','Google Data Studio','SQL','Excel','Tagueamento','Web Analytics','Modelagem de dados','Integração de CRM'],
      challenge:'O digital e o comercial viviam separados. O site e o sistema registravam navegação, cotação e comportamento do usuário, enquanto o resultado de venda ficava no CRM e em planilhas do time comercial. Sem uma chave que ligasse os dois lados, dava para saber quantas cotações começaram, mas não quais viraram apólice, nem qual etapa da jornada derrubava a conversão. E, sem um plano de tagueamento consistente, cada evento era medido de um jeito, o que inviabilizava comparar as duas bandeiras.',
      solutionIntro:'Estruturei a medição do digital de ponta a ponta e liguei esse dado ao resultado comercial das duas bandeiras:',
      solution:[
        'Plano de tagueamento e implementação do tracking de eventos no site e no sistema, padronizando o que era medido nas duas bandeiras',
        'Captura do comportamento ao longo da jornada: navegação, etapas de cotação e pontos de abandono no funil digital',
        'Ingestão dos dados comerciais vindos do CRM e de planilhas, com tratamento das diferenças de formato e granularidade entre as fontes',
        'Modelagem que conecta o evento digital ao desfecho comercial, permitindo enxergar da visita à venda efetivada',
        'Dashboards de alta complexidade em Data Studio, com recortes por bandeira, produto e etapa da jornada',
        'Indicadores de conversão por etapa, revelando onde o usuário abandonava e qual origem trazia o lead que de fato convertia'
      ],
      result:'As áreas de marketing e comercial passaram a discutir o mesmo número. O tracking padronizado tornou as duas bandeiras comparáveis, e o cruzamento com CRM e planilhas mostrou não só quantas cotações o site gerava, mas quais delas viravam venda, deslocando a conversa de volume de tráfego para qualidade de conversão.',
      visuals:[
        {type:'flow',title:'Do evento no site à venda no CRM',items:[
          {i:'🏷️',t:'Tagueamento',d:'Plano de eventos no site e no sistema'},
          {i:'👣',t:'Comportamento',d:'Navegação, cotação e abandono'},
          {i:'🔗',t:'Cruzamento',d:'Dados comerciais de CRM e planilhas'},
          {i:'🧩',t:'Modelagem',d:'Evento digital ligado ao desfecho'},
          {i:'📊',t:'Dashboard',d:'Da visita à apólice, por bandeira'}
        ]},
        {type:'istats',title:'Em números',items:[
          {n:'2',l:'bandeiras atendidas'},
          {n:'3',l:'origens de dados cruzadas'},
          {n:'2<i>a</i>',l:'de atuação'},
          {n:'1',l:'visão única do funil'}
        ]},
        {type:'mods',title:'As duas bandeiras',items:[
          {i:'🛡️',t:'Allianz Seguros',d:'Jornada de cotação e contratação de seguros'},
          {i:'🌐',t:'Allianz Net',d:'Operação digital e comportamento no sistema'},
          {i:'🔀',t:'Visão comparável',d:'Mesmo padrão de evento nas duas frentes'}
        ]},
        {type:'mods',title:'Fontes cruzadas',items:[
          {i:'🖥️',t:'Site',d:'Navegação, páginas e etapas de cotação'},
          {i:'⚙️',t:'Sistema',d:'Eventos da operação e do fluxo interno'},
          {i:'📇',t:'CRM',d:'Oportunidades e desfecho comercial'},
          {i:'📋',t:'Planilhas',d:'Bases do time comercial tratadas e integradas'}
        ]},
        {type:'flow',title:'O que o cruzamento respondia',items:[
          {i:'📉',t:'Onde perde',d:'Etapa da jornada que derruba a conversão'},
          {i:'🎯',t:'Qual origem',d:'De onde vem o lead que converte'},
          {i:'💰',t:'Quanto vale',d:'Cotação que vira venda efetivada'},
          {i:'⚖️',t:'Comparação',d:'Performance entre as duas bandeiras'}
        ]},
        {type:'arch',title:'Camadas do trabalho analítico',items:[
          {name:'Coleta',items:['Tagueamento','Google Analytics','Eventos do sistema','Exportações de CRM']},
          {name:'Tratamento',items:['SQL','Excel','Padronização de eventos','Modelagem de dados']},
          {name:'Visualização',items:['Google Data Studio','Recortes por bandeira','Funil por etapa']},
          {name:'Entrega',items:['Marketing','Comercial','Conversão por origem','Leitura do digital ao resultado']}
        ]}
      ]
    },
    {
      id:'stone',
      kind:'BI & Data · Meios de Pagamento',
      loc:'São Paulo (SP)',
      niche:'Finanças',
      title:'Stone Pagamentos',
      year:'2019-2020',
      tags:['mobile','dashboards','bi'],
      short:'Dashboards de transações por status, método, bandeira e região.',
      sub:'Estruturação de tracking e dashboards de alta complexidade para a Stone Pagamentos, analisando o comportamento transacional dos clientes (aprovação, método, bandeira, cashback e setor) a partir de dados consultados direto no banco e do uso do aplicativo.',
      nums:[
        {n:'6<i>+</i>',l:'dimensões'},
        {n:'3',l:'status'},
        {n:'2<i>a</i>',l:'de atuação'}
      ],
      chips:['SQL','Data Studio','Firebase','Google Analytics','+4'],
      metrics:[
        {n:'6<i>+</i>',l:'dimensões cruzadas numa só leitura'},
        {n:'3',l:'status de transação monitorados'},
        {n:'2<i>a</i>',l:'de estruturação e evolução da medição'},
        {n:'100<i>%</i>',l:'das transações classificadas por dimensão'}
      ],
      stack:['SQL','Google Data Studio','Firebase','Google Analytics','Excel','Tagueamento de eventos','Modelagem de dados','App Analytics'],
      challenge:'Numa operação de meios de pagamento, o volume por si só diz pouco. O que importa é a composição: qual percentual das transações é aprovado, negado ou estornado, qual método o cliente escolhe, qual bandeira predomina, que setor transaciona mais e como isso varia por estado. Esse dado estava no banco, acessível só por consulta técnica, enquanto o comportamento no aplicativo ficava noutra instrumentação. Sem juntar as duas frentes num painel legível, cada pergunta de negócio virava um pedido de extração.',
      solutionIntro:'Estruturei a medição transacional e o tracking do aplicativo, unindo as duas frentes em painéis que o time de negócio consulta sozinho:',
      solution:[
        'Consultas em SQL direto nas bases transacionais para extrair volume, valor e composição das transações, com a granularidade que o negócio precisava',
        'Modelagem das dimensões de análise: status da transação, método de pagamento, bandeira do cartão, setor do cliente, estado e adesão ao cashback',
        'Tagueamento de eventos e instrumentação do uso do aplicativo, ligando o comportamento do cliente ao que ele efetivamente transaciona',
        'Dashboards de alta complexidade em Data Studio, com filtros combináveis por tipo de cliente, estado, status da transação e período',
        'Séries temporais de faturamento ao longo do ano, com ranking de estados e setores por volume de transação e por número de clientes',
        'Distribuições de composição em aprovação, método, bandeira e cashback, que expõem a saúde da operação num relance'
      ],
      result:'O time passou a responder sozinho perguntas que antes dependiam de extração técnica: onde o estorno cresce, qual setor sustenta o volume, como Pix avança sobre crédito e débito, que estados concentram cliente e transação. A leitura de composição, e não só de volume, tornou visível a saúde da operação, e o cruzamento com o uso do aplicativo ligou o comportamento do cliente ao seu resultado transacional.',
      visuals:[
        {type:'flow',title:'Do banco ao painel de negócio',items:[
          {i:'🗄️',t:'Banco',d:'Consulta SQL às bases transacionais'},
          {i:'📱',t:'Aplicativo',d:'Eventos de uso instrumentados'},
          {i:'🧩',t:'Modelagem',d:'Dimensões de status, método e setor'},
          {i:'📊',t:'Dashboard',d:'Filtros combináveis por período'},
          {i:'🎯',t:'Decisão',d:'Composição e saúde da operação'}
        ]},
        {type:'istats',title:'Em números',items:[
          {n:'6<i>+</i>',l:'dimensões cruzadas'},
          {n:'3',l:'status de transação'},
          {n:'2<i>a</i>',l:'de atuação'},
          {n:'1',l:'painel único'}
        ]},
        {type:'mods',title:'Dimensões analisadas',items:[
          {i:'✅',t:'Status',d:'Aprovada, negada e estornada'},
          {i:'💳',t:'Método',d:'Pix, crédito e débito'},
          {i:'🏦',t:'Bandeira',d:'Visa, MasterCard, Elo e Amex'},
          {i:'🏪',t:'Setor',d:'Farmácia, restaurante, varejo e e-commerce'},
          {i:'🗺️',t:'Estado',d:'Distribuição regional de clientes'},
          {i:'💸',t:'Cashback',d:'Adesão ao benefício'},
          {i:'📅',t:'Período',d:'Série temporal de faturamento'},
          {i:'👤',t:'Tipo de cliente',d:'Recorte por perfil na base'}
        ]},
        {type:'mods',title:'O que o painel respondia',items:[
          {i:'⚠️',t:'Onde cresce o estorno',d:'Composição de status por recorte'},
          {i:'📈',t:'Quem sustenta o volume',d:'Ranking de setor e estado'},
          {i:'🔀',t:'Como o método muda',d:'Avanço do Pix sobre cartão'},
          {i:'🎁',t:'Cashback vale a pena',d:'Adesão frente ao comportamento'}
        ]},
        {type:'flow',title:'Leitura de composição, não só de volume',items:[
          {i:'💰',t:'Faturamento',d:'Série do ano com variação mês a mês'},
          {i:'🧮',t:'Distribuição',d:'Percentual por status e método'},
          {i:'🏅',t:'Concentração',d:'Estados e setores que puxam o número'},
          {i:'🔍',t:'Detalhe',d:'Filtro combinável até o recorte final'}
        ]},
        {type:'arch',title:'Camadas do trabalho analítico',items:[
          {name:'Coleta',items:['Bases transacionais','Firebase','Google Analytics','Eventos do aplicativo']},
          {name:'Tratamento',items:['SQL','Excel','Modelagem de dimensões','Padronização de eventos']},
          {name:'Visualização',items:['Google Data Studio','Séries temporais','Distribuições','Rankings por estado e setor']},
          {name:'Entrega',items:['Times de negócio','Autonomia de consulta','Composição da operação','Comportamento ligado à transação']}
        ]}
      ]
    },
    {
      id:'latam',
      kind:'BI & Data · Rotas & Receita',
      loc:'Espanha',
      niche:'Streaming',
      title:'Latam',
      year:'2022-2024',
      tags:['dashboards','bi'],
      short:'Rotas, classe e perfil do passageiro cruzados com a receita.',
      sub:'Estruturação de dados e dashboards para análise de viagens aéreas, cruzando origem e destino, classe de serviço, perfil etário do passageiro e valor da passagem numa leitura única de malha e receita.',
      nums:[
        {n:'4',l:'eixos de análise'},
        {n:'3',l:'classes'},
        {n:'25<i>+</i>',l:'origens'}
      ],
      chips:['Power BI','SQL','Looker Studio','Excel','+4'],
      metrics:[
        {n:'4',l:'eixos cruzados: origem, destino, classe e perfil'},
        {n:'3',l:'classes de serviço analisadas'},
        {n:'25<i>+</i>',l:'origens e destinos monitorados por rota'},
        {n:'100<i>%</i>',l:'das viagens cruzadas por rota, classe e perfil'}
      ],
      stack:['Power BI','SQL','Looker Studio','Excel','Google Analytics','Modelagem de dados','Análise de séries temporais','Storytelling de dados'],
      challenge:'Numa operação aérea, volume e receita contam histórias diferentes: uma rota pode transportar muita gente e render pouco, enquanto outra move menos passageiros com bilhete muito mais caro. O dado existia espalhado por origem, destino, classe e perfil do passageiro, mas sem um cruzamento estruturado não dava para responder o que interessa: qual rota sustenta a receita, qual classe carrega a margem, qual perfil de passageiro voa em cada trecho e como tudo isso oscila ao longo do ano.',
      solutionIntro:'Estruturei a modelagem dos dados de viagem e construí painéis que leem volume e receita lado a lado, em quatro eixos simultâneos:',
      solution:[
        'Modelagem da viagem com origem, destino, classe de serviço, perfil etário do passageiro e valor da passagem como dimensões cruzáveis',
        'Consultas em SQL para extrair e consolidar as bases, padronizando a granularidade entre trecho, bilhete e passageiro',
        'Leitura pareada de quantidade de viagens e valor por passagem, expondo onde volume e receita divergem',
        'Ranking de origens e destinos por número de viagens e por ticket médio, revelando as rotas que sustentam o resultado',
        'Distribuição por classe (econômica, executiva e primeira), medindo a participação de cada uma no volume e na receita',
        'Recorte por faixa etária do passageiro, mostrando qual perfil viaja em cada rota e em qual classe',
        'Séries temporais mensais de viagens e de preço, evidenciando sazonalidade e variação de tarifa ao longo do ano',
        'Painéis em Power BI e Looker Studio com filtros de classe e período, entregues para consulta autônoma dos times'
      ],
      result:'A leitura de malha deixou de ser só contagem de voo. Ficou visível quais rotas concentram volume sem concentrar receita, quanto a executiva e a primeira classe pesam no faturamento apesar do volume menor, e como a tarifa média se move ao longo do ano. O recorte por perfil etário acrescentou a leitura de quem viaja em cada trecho, informação que sustenta decisão de oferta e de comunicação por rota.',
      visuals:[
        {type:'flow',title:'Da viagem registrada à leitura de malha',items:[
          {i:'🗄️',t:'Bases',d:'Viagens, bilhetes e passageiros'},
          {i:'🧹',t:'Tratamento',d:'SQL padronizando a granularidade'},
          {i:'🧩',t:'Modelagem',d:'Origem, destino, classe e perfil'},
          {i:'📊',t:'Painéis',d:'Volume e receita lado a lado'},
          {i:'🎯',t:'Decisão',d:'Oferta, tarifa e foco por rota'}
        ]},
        {type:'istats',title:'Em números',items:[
          {n:'4',l:'eixos de análise'},
          {n:'3',l:'classes de serviço'},
          {n:'25<i>+</i>',l:'origens monitoradas'},
          {n:'100<i>%</i>',l:'das viagens cruzadas'}
        ]},
        {type:'mods',title:'Eixos de análise',items:[
          {i:'🛫',t:'Origem',d:'De onde parte a viagem e quanto rende'},
          {i:'🛬',t:'Destino',d:'Para onde vai e qual o ticket médio'},
          {i:'💺',t:'Classe',d:'Econômica, executiva e primeira'},
          {i:'👤',t:'Perfil',d:'Faixa etária do passageiro por rota'},
          {i:'💰',t:'Receita',d:'Valor total e por passagem'},
          {i:'✈️',t:'Volume',d:'Quantidade de viagens e passageiros'},
          {i:'📅',t:'Período',d:'Série mensal de viagens e tarifa'},
          {i:'🔀',t:'Cruzamento',d:'Todos os eixos combináveis por filtro'}
        ]},
        {type:'mods',title:'O que os painéis respondiam',items:[
          {i:'🏆',t:'Qual rota rende',d:'Volume alto nem sempre é receita alta'},
          {i:'📈',t:'Quanto pesa a classe',d:'Participação de cada uma no faturamento'},
          {i:'🧭',t:'Quem voa',d:'Perfil etário predominante por trecho'},
          {i:'📆',t:'Quando oscila',d:'Sazonalidade de viagem e de tarifa'}
        ]},
        {type:'flow',title:'Volume e receita, lado a lado',items:[
          {i:'✈️',t:'Viagens',d:'Contagem por origem e destino'},
          {i:'💵',t:'Valor',d:'Receita e ticket médio por rota'},
          {i:'⚖️',t:'Divergência',d:'Onde um sobe e o outro não acompanha'},
          {i:'🔍',t:'Detalhe',d:'Filtro por classe e período até o trecho'}
        ]},
        {type:'arch',title:'Camadas do trabalho analítico',items:[
          {name:'Coleta',items:['Bases de viagem','Bilhetes','Perfil de passageiro','Tarifas']},
          {name:'Tratamento',items:['SQL','Excel','Padronização de granularidade','Modelagem de dimensões']},
          {name:'Visualização',items:['Power BI','Looker Studio','Rankings por rota','Séries mensais']},
          {name:'Entrega',items:['Times de negócio','Leitura de malha','Composição por classe','Perfil por rota']}
        ]}
      ]
    },
    {
      id:'pepsi',
      kind:'BI & Data · Marketing & ROI',
      loc:'São Paulo (SP)',
      niche:'Indústria de Bebidas',
      title:'Pepsi',
      year:'2019-2020',
      tags:['dashboards','bi'],
      short:'Acompanhamento de campanhas de lançamento: investimento e ROI.',
      sub:'Projeto de acompanhamento de campanhas de lançamento, medindo o funil completo de mídia, da impressão ao lead, e o retorno de cada real investido, com quebra por campanha, tipo de campanha e canal.',
      nums:[
        {n:'4',l:'tipos de campanha'},
        {n:'5<i>+</i>',l:'canais'},
        {n:'6',l:'KPIs de mídia'}
      ],
      chips:['Power BI','SQL','Google Ads','Looker Studio','+4'],
      metrics:[
        {n:'6',l:'KPIs de mídia: impressão, clique, conversão, CPA, CPL e CTR'},
        {n:'4',l:'tipos de campanha comparados lado a lado'},
        {n:'5<i>+</i>',l:'canais de mídia medidos sob o mesmo padrão'},
        {n:'100<i>%</i>',l:'da verba rastreada até o retorno por campanha'}
      ],
      stack:['Power BI','SQL','Looker Studio','Excel','Google Ads','Meta Ads','Tagueamento','Modelagem de dados'],
      challenge:'Numa campanha de lançamento, o dinheiro sai rápido e o resultado aparece espalhado: impressão e clique ficam na plataforma de mídia, o lead cai noutro sistema e a conversão em um terceiro. Cada canal reporta do seu jeito, com métrica e janela próprias, então comparar Google Ads com TikTok ou Instagram vira discussão de metodologia. Sem consolidar tudo sob o mesmo padrão, não dava para responder o que a diretoria pergunta: qual campanha valeu o investimento e qual canal devolve mais por real aplicado.',
      solutionIntro:'Estruturei a consolidação dos dados de mídia e construí o acompanhamento das campanhas de lançamento, do topo do funil ao retorno:',
      solution:[
        'Consolidação dos dados de mídia de todos os canais sob um padrão único de métrica e janela, tornando Google Ads, YouTube, TikTok e Instagram comparáveis entre si',
        'Modelagem do funil completo (impressões, cliques, conversões e leads gerados), com as taxas de passagem entre cada etapa',
        'Cálculo dos indicadores de eficiência por campanha e por canal: CPA, CPL e CTR, medidos sempre sob o mesmo critério',
        'Leitura pareada de investimento e ROI, expondo o retorno de cada real aplicado em vez de olhar só o volume entregue',
        'Comparação por tipo de campanha (awareness, institucional, lançamento e promoção), mostrando o que cada objetivo devolve',
        'Ranking de campanhas nomeadas, permitindo avaliar cada ação de lançamento individualmente',
        'Séries mensais de leads, investimento e ROI ao longo do ano, revelando os picos de campanha e a eficiência em cada momento',
        'Painéis em Power BI e Looker Studio com filtros de campanha, tipo e período, entregues para consulta autônoma do time de marketing'
      ],
      result:'O time de marketing passou a discutir campanha com retorno na mesa, não só com entrega. Ficou visível qual tipo de campanha devolve mais por real investido, quais canais sustentam o volume de leads e quais entregam eficiência, e o acompanhamento mensal permitiu corrigir a alocação durante o lançamento, não depois que o orçamento já tinha sido gasto.',
      visuals:[
        {type:'flow',title:'Da impressão ao retorno',items:[
          {i:'👁️',t:'Impressão',d:'Alcance entregue por canal'},
          {i:'🖱️',t:'Clique',d:'Interesse medido pelo CTR'},
          {i:'🎯',t:'Conversão',d:'Ação completada na campanha'},
          {i:'👤',t:'Lead',d:'Contato gerado e custo por lead'},
          {i:'💹',t:'ROI',d:'Retorno sobre o investido'}
        ]},
        {type:'istats',title:'Em números',items:[
          {n:'6',l:'KPIs de mídia'},
          {n:'4',l:'tipos de campanha'},
          {n:'5<i>+</i>',l:'canais medidos'},
          {n:'3',l:'séries mensais'}
        ]},
        {type:'mods',title:'Indicadores acompanhados',items:[
          {i:'👁️',t:'Impressões',d:'Alcance total da campanha'},
          {i:'🖱️',t:'Cliques',d:'Volume de interação com o anúncio'},
          {i:'🎯',t:'Conversões',d:'Ações completadas no funil'},
          {i:'👤',t:'Leads',d:'Contatos gerados no período'},
          {i:'💰',t:'CPA e CPL',d:'Custo por aquisição e por lead'},
          {i:'📊',t:'CTR',d:'Taxa de clique sobre impressão'},
          {i:'💵',t:'Investimento',d:'Verba aplicada por campanha'},
          {i:'💹',t:'ROI',d:'Retorno sobre o investimento'}
        ]},
        {type:'mods',title:'Quebras de análise',items:[
          {i:'🏷️',t:'Tipo de campanha',d:'Awareness, institucional, lançamento e promoção'},
          {i:'📣',t:'Campanha',d:'Cada ação nomeada avaliada à parte'},
          {i:'📱',t:'Canal',d:'Google Ads, YouTube, TikTok e Instagram'},
          {i:'📅',t:'Período',d:'Sazonalidade e picos de lançamento'}
        ]},
        {type:'flow',title:'Investimento e retorno, lado a lado',items:[
          {i:'💵',t:'Quanto entrou',d:'Verba aplicada no período'},
          {i:'📈',t:'Quanto voltou',d:'ROI por campanha e canal'},
          {i:'⚖️',t:'Eficiência',d:'CPA e CPL sob o mesmo critério'},
          {i:'🔄',t:'Correção',d:'Realocação durante o lançamento'}
        ]},
        {type:'arch',title:'Camadas do trabalho analítico',items:[
          {name:'Coleta',items:['Google Ads','Meta Ads','YouTube','TikTok','Tagueamento']},
          {name:'Tratamento',items:['SQL','Excel','Padronização de métricas','Modelagem de funil']},
          {name:'Visualização',items:['Power BI','Looker Studio','Séries mensais','Rankings por campanha e canal']},
          {name:'Entrega',items:['Time de marketing','Diretoria','Alocação de verba','Leitura de retorno']}
        ]}
      ]
    },
    {
      id:'condolink',
      kind:'SaaS · Gestão Condominial',
      loc:'Belém (PA)',
      niche:'Imobiliária',
      title:'CondoLink',
      year:'2026',
      tags:['plataforma','financeiro','b2b'],
      short:'Cobrança, inadimplência e balancete mensal para condomínios.',
      sub:'Sistema de gestão condominial que cobre o ciclo financeiro completo do condomínio, do cadastro das unidades à prestação de contas: emissão de cobranças, controle de inadimplência, despesas por categoria e balancete mensal pronto para a assembleia.',
      nums:[
        {n:'10',l:'módulos'},
        {n:'14',l:'categorias'},
        {n:'12<i>m</i>',l:'na matriz'}
      ],
      chips:['React','Supabase','Multi-condomínio','Boletos','+6'],
      metrics:[
        {n:'10',l:'módulos do cadastro à prestação de contas'},
        {n:'14',l:'categorias de receita configuráveis'},
        {n:'3',l:'contas bancárias conciliadas por condomínio'},
        {n:'12<i>m</i>',l:'de pagamento por unidade numa só matriz'}
      ],
      stack:['React','TypeScript','Tailwind CSS','Supabase','PostgreSQL','Auth','Geração de boletos','Exportação PDF','Exportação Excel','Multi-condomínio','Controle por perfil','Recharts'],
      challenge:'Síndico e administradora tocam o condomínio em planilhas paralelas: uma para saber quem pagou, outra para as despesas, e o balancete montado à mão todo mês antes da assembleia. Com centenas de unidades, descobrir quem está inadimplente exige conferência linha a linha, e acordos parcelados viram controle à parte. Quando o condomínio opera com mais de uma conta bancária, saber quanto existe de fato em caixa passa a depender de somar extratos na mão.',
      solutionIntro:'Desenvolvi um sistema que liga cobrança, despesa e prestação de contas num fluxo só, com suporte a múltiplos condomínios no mesmo ambiente:',
      solution:[
        'Cadastro do condomínio com identificação, blocos, unidades, moradores e múltiplas contas bancárias, além de funcionários e fornecedores',
        'Contas a receber com geração de boletos, cálculo automático de multa e juros, controle de status e suporte a acordos parcelados por unidade',
        'Despesas agrupadas por categoria, com fornecedor, competência, data de pagamento e status, somando o total de cada grupo',
        'Matriz de pagamento anual que mostra, numa só tela, quais dos doze meses cada unidade quitou, tornando a inadimplência visível de imediato',
        'Balancete mensal com saldo anterior, receitas por categoria, resumo de despesas e saldo atual, exportável em PDF e Excel para a assembleia',
        'Relatório de detalhamento de saldo, mostrando onde o dinheiro está alocado entre caixa físico, contas correntes e fundo de reserva',
        'Dashboard com unidades cadastradas, percentual de inadimplência, arrecadação total, receitas e despesas vencidas e comparativo mensal do ano',
        'Categorias de receita e despesa configuráveis pelo próprio condomínio, e seletor que alterna entre os condomínios administrados'
      ],
      result:'A prestação de contas deixou de ser um trabalho de fechamento e passou a ser consequência do lançamento diário: o balancete do mês sai pronto, com saldo anterior e saldo atual conciliados. A matriz anual tornou a inadimplência visível numa olhada, sem conferência unidade por unidade, e o detalhamento de saldo mostra onde o dinheiro está entre as contas, incluindo o fundo de reserva.',
      visuals:[
        {type:'flow',title:'Do cadastro à prestação de contas',items:[
          {i:'🏢',t:'Cadastro',d:'Blocos, unidades e moradores'},
          {i:'🧾',t:'Cobrança',d:'Boletos com multa e juros'},
          {i:'💸',t:'Despesas',d:'Lançamento por categoria'},
          {i:'📊',t:'Matriz',d:'Quem pagou, mês a mês'},
          {i:'📄',t:'Balancete',d:'Fechamento pronto para a assembleia'}
        ]},
        {type:'istats',title:'Em números',items:[
          {n:'10',l:'módulos do sistema'},
          {n:'14',l:'categorias de receita'},
          {n:'3',l:'contas bancárias'},
          {n:'12<i>m</i>',l:'na matriz anual'}
        ]},
        {type:'mods',title:'Módulos do sistema',items:[
          {i:'🏠',t:'Dashboard',d:'Inadimplência, arrecadação e vencidos'},
          {i:'🗺️',t:'Mapa de Aptos',d:'Visão das unidades do condomínio'},
          {i:'🏢',t:'Cadastros',d:'Condomínio, blocos, moradores e unidades'},
          {i:'👥',t:'Pessoas',d:'Usuários, funcionários e fornecedores'},
          {i:'🧾',t:'Receber',d:'Boletos, acordos, multa e juros'},
          {i:'💸',t:'Despesas',d:'Gastos por categoria e fornecedor'},
          {i:'📅',t:'Matriz de Pagamento',d:'Doze meses por unidade numa tela'},
          {i:'📄',t:'Balancete',d:'Fechamento mensal em PDF e Excel'}
        ]},
        {type:'mods',title:'O ciclo financeiro',items:[
          {i:'📈',t:'Receitas',d:'Taxa condominial, acordos e taxas extras'},
          {i:'📉',t:'Despesas',d:'Pessoal, energia, seguros e terceiros'},
          {i:'🏦',t:'Contas',d:'Saldo distribuído entre banco e caixa'},
          {i:'🛟',t:'Fundo de reserva',d:'Reserva acompanhada à parte'}
        ]},
        {type:'flow',title:'Controle de inadimplência',items:[
          {i:'🔴',t:'Vencido',d:'Receita em aberto sinalizada'},
          {i:'🤝',t:'Acordo',d:'Parcelamento vinculado à unidade'},
          {i:'📊',t:'Percentual',d:'Unidades inadimplentes sobre o total'},
          {i:'✅',t:'Quitação',d:'Baixa refletida na matriz anual'}
        ]},
        {type:'arch',title:'Arquitetura em camadas',items:[
          {name:'Frontend',items:['React','TypeScript','Tailwind CSS','Recharts','Seletor multi-condomínio']},
          {name:'Backend',items:['Supabase','PostgreSQL','Auth','Perfis de acesso','Isolamento por condomínio']},
          {name:'Domínio',items:['Unidades e moradores','Receitas e acordos','Despesas por categoria','Contas bancárias']},
          {name:'Saídas',items:['Boletos','Matriz de pagamento','Balancete em PDF e Excel','Detalhamento de saldo']}
        ]}
      ]
    },
    {
      id:'refuturiza',
      kind:'SaaS · Empregabilidade · IA',
      loc:'São Paulo (SP)',
      niche:'RH',
      title:'Refuturiza',
      year:'2026',
      tags:['plataforma','ia','realtime'],
      short:'Agente no WhatsApp: atendente, professor e mentor de carreira.',
      sub:'Agente de inteligência artificial no WhatsApp que acompanha o candidato do primeiro contato à recolocação, acumulando três papéis: atende e encaminha para vagas, ensina através dos cursos preparatórios e mentora a evolução de carreira, sempre consultando a base de conhecimento da área.',
      nums:[
        {n:'3',l:'papéis num agente'},
        {n:'24<i>/7</i>',l:'de atendimento'},
        {n:'4<i>+</i>',l:'produtos conectados'}
      ],
      chips:['Claude','WhatsApp','pgvector','Supabase','+6'],
      metrics:[
        {n:'3',l:'papéis acumulados: atendente, professor e mentor'},
        {n:'3',l:'fases da jornada, do contato à mentoria'},
        {n:'24<i>/7</i>',l:'de atendimento sem fila nem horário'},
        {n:'4<i>+</i>',l:'produtos conectados ao mesmo agente'}
      ],
      stack:['Claude','WhatsApp','Z-API','Supabase','PostgreSQL','pgvector','RAG','Busca semântica','Node.js','Base de conhecimento','Avaliação de competências','Trilha de cursos'],
      challenge:'O candidato chega perdido: não sabe para qual vaga tem perfil, qual curso deveria fazer antes de se candidatar, nem o que precisa desenvolver para avançar. Do outro lado, a empresa tem cursos, audiolivros e conteúdo preparatório espalhados por produtos distintos, e uma base de conhecimento por área que ninguém consulta porque está em documento. Atender isso com equipe humana não escala, e um chatbot de árvore de decisão não dá conta: a orientação de carreira depende do histórico da pessoa e do conteúdo certo no momento certo.',
      solutionIntro:'Construí um agente único no WhatsApp que assume os três papéis conforme o momento do candidato, com a jornada dividida em três fases:',
      solution:[
        'Fase de atendimento: início da conversa pelo site, identificação e login do candidato, sugestão de vaga compatível com o perfil e encaminhamento da candidatura',
        'Fase de preparação: conexão com os produtos de conteúdo (audiolivros, curso preparatório e trilha de educação financeira) e acesso à área de cursos direto pela conversa',
        'Fase de mentoria: o agente passa a acompanhar a carreira, sugerindo próximos passos com base no histórico do candidato e no que ele já concluiu',
        'Base de conhecimento por área da empresa, indexada com pgvector, que o agente consulta por busca semântica antes de responder, em vez de improvisar',
        'Recomendação de curso orientada pelo RAG, ligando a lacuna identificada no candidato ao conteúdo preparatório mais adequado',
        'Avaliação do candidato antes e depois do processo, medindo a evolução de competências e a performance ao longo da trilha',
        'Histórico persistido por candidato, de modo que cada conversa continua de onde parou, sem pedir de novo o que já foi informado'
      ],
      result:'O candidato passou a ter um único ponto de contato que responde dúvida de vaga, entrega conteúdo preparatório e orienta carreira, no canal em que ele já está. A base de conhecimento por área deixou de ser documento parado e virou resposta na conversa, e a avaliação antes e depois tornou mensurável a evolução de cada pessoa na trilha, mostrando o que o preparo efetivamente mudou.',
      visuals:[
        {type:'flow',title:'As três fases da jornada',items:[
          {i:'💬',t:'Contato',d:'Site, WhatsApp, login e dados'},
          {i:'🎯',t:'Vaga',d:'Sugestão de vaga e candidatura'},
          {i:'📚',t:'Preparação',d:'Cursos, audiolivros e trilha'},
          {i:'📈',t:'Avaliação',d:'Competências antes e depois'},
          {i:'🧭',t:'Mentoria',d:'Próximos passos de carreira'}
        ]},
        {type:'istats',title:'Em números',items:[
          {n:'3',l:'papéis num só agente'},
          {n:'3',l:'fases da jornada'},
          {n:'24<i>/7</i>',l:'de atendimento'},
          {n:'4<i>+</i>',l:'produtos conectados'}
        ]},
        {type:'mods',title:'Os três papéis do agente',items:[
          {i:'🎧',t:'Atendente',d:'Recebe, identifica e encaminha para a vaga'},
          {i:'👨‍🏫',t:'Professor',d:'Entrega curso, audiolivro e conteúdo preparatório'},
          {i:'🧭',t:'Mentor',d:'Orienta carreira a partir do histórico'}
        ]},
        {type:'mods',title:'Produtos conectados',items:[
          {i:'🎧',t:'Audiolivros',d:'Conteúdo em áudio na trilha'},
          {i:'📘',t:'Prepara',d:'Curso preparatório para as vagas'},
          {i:'💰',t:'E-cash',d:'Trilha de educação financeira'},
          {i:'🎓',t:'Área de Cursos',d:'Acesso pela própria conversa'}
        ]},
        {type:'flow',title:'Como o agente decide o que indicar',items:[
          {i:'❓',t:'Pergunta',d:'Dúvida ou objetivo do candidato'},
          {i:'🔎',t:'Busca semântica',d:'Base da área consultada por pgvector'},
          {i:'🧠',t:'Contexto',d:'Histórico e avaliação do candidato'},
          {i:'📘',t:'Indicação',d:'Curso ou passo mais adequado'}
        ]},
        {type:'arch',title:'Arquitetura em camadas',items:[
          {name:'Canal',items:['WhatsApp','Z-API','Conversa contínua','Login pelo site']},
          {name:'Inteligência',items:['Claude','RAG','pgvector','Busca semântica','Contexto por candidato']},
          {name:'Dados',items:['Supabase','PostgreSQL','Base de conhecimento por área','Histórico de conversas']},
          {name:'Saídas',items:['Sugestão de vaga','Trilha de cursos','Avaliação de evolução','Mentoria de carreira']}
        ]}
      ]
    },
    {
      id:'sky',
      kind:'BI & Data · Aquisição & Consumo',
      loc:'Espanha',
      niche:'Streaming',
      title:'Sky',
      year:'2022-2024',
      tags:['tracking','bi'],
      short:'Digital ou parabólica: leitura do comportamento de compra.',
      sub:'Solução de tratamento e visualização de dados comerciais e digitais para entender o comportamento de compra do consumidor entre dois caminhos concorrentes de aquisição: a contratação digital e a compra tradicional com antena parabólica.',
      nums:[
        {n:'2',l:'modelos comparados'},
        {n:'100<i>%</i>',l:'da jornada'},
        {n:'3<i>a</i>',l:'de operação'}
      ],
      chips:['Power BI','SQL','Looker Studio','Tagueamento','+4'],
      metrics:[
        {n:'2',l:'modelos de aquisição comparados lado a lado'},
        {n:'2',l:'origens unidas: comportamento digital e venda'},
        {n:'3<i>a</i>',l:'de estruturação e evolução da análise'},
        {n:'100<i>%</i>',l:'da jornada coberta, da navegação à contratação'}
      ],
      stack:['Power BI','SQL','Looker Studio','Excel','Google Analytics','Tagueamento','Modelagem de dados','Web Analytics'],
      challenge:'A empresa vendia por dois caminhos que competem entre si: a contratação digital, concluída no próprio site, e a venda tradicional com instalação de antena parabólica. Cada um deixava rastro num lugar diferente, o digital na navegação e o tradicional no sistema comercial, com times e métricas próprios. Sem unir as duas leituras, não dava para saber quem escolhia cada caminho, em que ponto o consumidor migrava de um para o outro, nem quanto o investimento digital influenciava uma venda que terminava fora dele.',
      solutionIntro:'Estruturei o tratamento dos dados comerciais e digitais numa base comum e construí a visualização que compara os dois modelos:',
      solution:[
        'Tratamento e padronização das bases comerciais e digitais, resolvendo diferenças de formato, granularidade e janela entre as duas origens',
        'Tagueamento e captura do comportamento na jornada digital, cobrindo navegação, etapas de contratação e pontos de abandono',
        'Consultas em SQL para extrair e cruzar o dado de venda com o comportamento registrado antes da contratação',
        'Modelagem que aproxima os dois modelos de aquisição sob os mesmos indicadores, tornando digital e parabólica comparáveis',
        'Análise do perfil de consumidor em cada caminho, mostrando quem se converte no ambiente digital e quem ainda depende da venda tradicional',
        'Identificação dos pontos de migração entre os modelos, revelando onde a jornada digital era interrompida e retomada pelo canal tradicional',
        'Painéis em Power BI e Looker Studio para consumo pelas áreas comercial e digital, com recortes por período, produto e perfil'
      ],
      result:'As áreas comercial e digital passaram a olhar a mesma jornada em vez de dois relatórios separados. Ficou visível qual perfil de consumidor conclui a contratação sozinho no digital e qual ainda precisa da venda tradicional, além dos pontos em que a jornada migrava de um modelo para o outro, informação que orienta onde investir em experiência digital e onde manter o esforço comercial.',
      visuals:[
        {type:'flow',title:'Da navegação à contratação',items:[
          {i:'🖥️',t:'Digital',d:'Navegação e etapas no site'},
          {i:'🧹',t:'Tratamento',d:'SQL padronizando as bases'},
          {i:'🔗',t:'Cruzamento',d:'Comportamento ligado à venda'},
          {i:'⚖️',t:'Comparação',d:'Digital frente à parabólica'},
          {i:'📊',t:'Painel',d:'Perfil e jornada por modelo'}
        ]},
        {type:'istats',title:'Em números',items:[
          {n:'2',l:'modelos de aquisição'},
          {n:'2',l:'origens de dado unidas'},
          {n:'3<i>a</i>',l:'de atuação'},
          {n:'1',l:'jornada única'}
        ]},
        {type:'mods',title:'Os dois caminhos de aquisição',items:[
          {i:'🖥️',t:'Aquisição digital',d:'Contratação concluída no próprio site'},
          {i:'📡',t:'Antena parabólica',d:'Venda tradicional com instalação'},
          {i:'🔀',t:'Migração',d:'Onde a jornada troca de modelo'}
        ]},
        {type:'mods',title:'O que era cruzado',items:[
          {i:'👣',t:'Comportamento',d:'Navegação e etapas antes da compra'},
          {i:'🧾',t:'Venda',d:'Contratação registrada no comercial'},
          {i:'👤',t:'Perfil',d:'Quem escolhe cada caminho'},
          {i:'📉',t:'Abandono',d:'Onde a jornada digital se interrompe'}
        ]},
        {type:'flow',title:'O que a análise respondia',items:[
          {i:'🧭',t:'Quem vai aonde',d:'Perfil por modelo de aquisição'},
          {i:'🚧',t:'Onde interrompe',d:'Ponto de saída da jornada digital'},
          {i:'🔄',t:'Quando migra',d:'Troca entre digital e tradicional'},
          {i:'💡',t:'Onde investir',d:'Experiência digital ou esforço comercial'}
        ]},
        {type:'arch',title:'Camadas do trabalho analítico',items:[
          {name:'Coleta',items:['Bases comerciais','Google Analytics','Tagueamento','Jornada digital']},
          {name:'Tratamento',items:['SQL','Excel','Padronização entre origens','Modelagem de dados']},
          {name:'Visualização',items:['Power BI','Looker Studio','Comparativo entre modelos','Recortes por perfil']},
          {name:'Entrega',items:['Time comercial','Time digital','Leitura de jornada','Direcionamento de investimento']}
        ]}
      ]
    },
    {
      id:'directgo',
      kind:'BI & Data · Streaming · Tracking',
      loc:'Buenos Aires (AR)',
      niche:'Streaming',
      title:'Direct GO',
      year:'2021',
      tags:['mobile','tracking','bi'],
      short:'Engenharia de tracking para Smart TV e apps nativos mobile.',
      sub:'Engenharia de tracking para uma plataforma de streaming, instrumentando Smart TV, aplicativos nativos mobile e web sob um padrão único de evento, para medir consumo de conteúdo, comportamento de sessão e motivos de cancelamento.',
      nums:[
        {n:'3',l:'plataformas'},
        {n:'3',l:'planos'},
        {n:'5',l:'motivos de churn'}
      ],
      chips:['Tracking','SQL','Power BI','Looker Studio','+4'],
      metrics:[
        {n:'3',l:'plataformas instrumentadas: Smart TV, mobile e web'},
        {n:'3',l:'planos de assinatura comparados'},
        {n:'5',l:'motivos de cancelamento categorizados'},
        {n:'100<i>%</i>',l:'do consumo medido sob o mesmo padrão de evento'}
      ],
      stack:['Tracking','SQL','Power BI','Looker Studio','Excel','Eventos de player','Modelagem de dados','App Analytics'],
      challenge:'Numa plataforma de streaming, o consumo acontece longe do navegador. A Smart TV é o ambiente mais difícil de instrumentar: sistema fechado, pouca margem para bibliotecas de mercado e comportamento de sessão diferente do mobile, onde a pessoa entra e sai o tempo todo. Sem uma engenharia de tracking própria, o dado de audiência ficava incompleto, e comparar o que era assistido na TV com o consumido no celular não fazia sentido porque cada plataforma media de um jeito.',
      solutionIntro:'Desenvolvi a engenharia de tracking que unifica a medição das três plataformas, definindo o evento antes de construir o painel:',
      solution:[
        'Plano de tracking com um dicionário único de eventos, válido para Smart TV, aplicativos nativos mobile e web, garantindo que o mesmo comportamento fosse registrado igual em qualquer dispositivo',
        'Instrumentação do player e da sessão, capturando início, progresso e conclusão de conteúdo, base para o cálculo de percentual assistido',
        'Captura do comportamento de sessão em cada ambiente, respeitando as diferenças entre a TV, de uso contínuo, e o mobile, de acessos curtos e frequentes',
        'Modelagem dos dados de consumo por título, com minutos assistidos, nota atribuída e percentual concluído por conteúdo',
        'Cruzamento do consumo com o plano assinado e a categoria de dispositivo, revelando como o comportamento muda entre Padrão, Premium e Básico',
        'Estruturação dos motivos de cancelamento em categorias comparáveis, ligando o churn ao histórico de consumo do assinante',
        'Painéis com audiência, satisfação, período de maior acesso, categorias preferidas e evolução da base ao longo dos anos'
      ],
      result:'A audiência passou a ser medida igual em qualquer tela, o que tornou possível comparar Smart TV, celular e web sem ressalva metodológica. Com o consumo por título ligado ao plano e ao dispositivo, ficou visível qual conteúdo sustenta cada faixa de assinatura e em que horário a base consome, e a categorização dos motivos de cancelamento expôs onde o churn era preço, conteúdo ou experiência de interface.',
      visuals:[
        {type:'flow',title:'Do evento no player ao painel',items:[
          {i:'📺',t:'Smart TV',d:'Instrumentação em ambiente fechado'},
          {i:'📱',t:'App nativo',d:'Eventos no mobile'},
          {i:'📐',t:'Padrão único',d:'Mesmo evento em toda plataforma'},
          {i:'🧩',t:'Modelagem',d:'Consumo, plano e dispositivo'},
          {i:'📊',t:'Painel',d:'Audiência, satisfação e churn'}
        ]},
        {type:'istats',title:'Em números',items:[
          {n:'3',l:'plataformas instrumentadas'},
          {n:'3',l:'planos de assinatura'},
          {n:'5',l:'motivos de cancelamento'},
          {n:'100<i>%</i>',l:'sob o mesmo padrão'}
        ]},
        {type:'mods',title:'Plataformas instrumentadas',items:[
          {i:'📺',t:'Smart TV',d:'Sistema fechado e sessão contínua'},
          {i:'📱',t:'Mobile nativo',d:'Acessos curtos e frequentes'},
          {i:'🌐',t:'Web',d:'Navegação em ambiente aberto'}
        ]},
        {type:'mods',title:'O que passou a ser medido',items:[
          {i:'▶️',t:'Consumo',d:'Minutos assistidos e percentual concluído'},
          {i:'⭐',t:'Satisfação',d:'Nota por título e média geral'},
          {i:'⏱️',t:'Sessão',d:'Tempo médio e período de mais acesso'},
          {i:'🚪',t:'Cancelamento',d:'Motivo categorizado por assinante'}
        ]},
        {type:'flow',title:'O que o painel respondia',items:[
          {i:'🎬',t:'O que assiste',d:'Título e categoria preferidos'},
          {i:'💳',t:'Em qual plano',d:'Consumo por faixa de assinatura'},
          {i:'📲',t:'Em qual tela',d:'Distribuição entre TV, celular e web'},
          {i:'📉',t:'Por que sai',d:'Preço, conteúdo ou interface'}
        ]},
        {type:'arch',title:'Camadas do trabalho analítico',items:[
          {name:'Instrumentação',items:['Smart TV','Apps nativos mobile','Web','Eventos de player']},
          {name:'Padronização',items:['Dicionário de eventos','Mesma métrica entre telas','Modelagem de sessão']},
          {name:'Tratamento',items:['SQL','Excel','Consumo por título','Cruzamento com plano']},
          {name:'Entrega',items:['Audiência por plataforma','Satisfação por conteúdo','Leitura de churn','Base ao longo dos anos']}
        ]}
      ]
    },
    {
      id:'epa',
      kind:'BI & Data · Varejo Alimentar',
      loc:'Belo Horizonte (MG)',
      niche:'Supermercado',
      title:'EPA Supermercados',
      year:'2021-2024',
      tags:['dashboards','ecommerce','tracking','bi'],
      short:'Tracking de e-commerce alimentar: cesta, recorrência e busca.',
      sub:'Engenharia de tracking e dashboards para o e-commerce de supermercado, medindo a construção da cesta, a recorrência de compra e o peso da busca interna numa operação de ticket baixo e frequência alta.',
      nums:[
        {n:'50<i>+</i>',l:'eventos mapeados'},
        {n:'6',l:'fontes de dados'},
        {n:'3<i>a</i>',l:'de operação'}
      ],
      chips:['GTM','GA','Search Console','SEMrush','+4'],
      metrics:[
        {n:'50<i>+</i>',l:'eventos mapeados no funil de e-commerce'},
        {n:'6',l:'fontes de dados unificadas numa base'},
        {n:'3<i>a</i>',l:'de operação contínua da medição'},
        {n:'100<i>%</i>',l:'da jornada coberta, da busca à recompra'}
      ],
      stack:['Google Tag Manager','Google Analytics','Search Console','SimilarWeb','SEMrush','Microsoft Clarity','Looker Studio','Power BI'],
      challenge:'No varejo alimentar, a compra não é uma decisão só: é uma cesta montada aos poucos, com dezenas de itens e forte peso da busca interna, porque o cliente chega procurando produto específico. A operação vive de recorrência, então o que importa não é a visita isolada e sim a volta do mesmo cliente. Sem instrumentar a montagem da cesta e o uso da busca, o time via sessão e pedido, mas não entendia por que o carrinho era abandonado nem qual categoria puxava a recompra.',
      solutionIntro:'Estruturei a medição de ponta a ponta do e-commerce alimentar, do primeiro contato à recompra:',
      solution:[
        'Plano de tagueamento no Google Tag Manager cobrindo o funil de e-commerce: visualização de produto, adição à cesta, checkout e compra concluída',
        'Instrumentação da busca interna, medindo o que o cliente procura, o que não encontra e como isso se converte em item na cesta',
        'Análise de recorrência e frequência de compra, separando o cliente novo do que retorna, comportamento decisivo num setor de ticket baixo',
        'Microsoft Clarity para leitura qualitativa da navegação em categorias extensas, identificando atrito na listagem e no carrinho',
        'Search Console e SEMrush para entender a demanda orgânica por categoria e produto, ligando busca externa a sortimento',
        'SimilarWeb para dimensionar a posição frente a outros supermercados no digital',
        'Dashboards em Looker Studio e Power BI com leitura de cesta, categorias, recorrência e origem de tráfego'
      ],
      result:'O time passou a enxergar a compra como cesta e não como pedido avulso: qual categoria entra primeiro, o que é abandonado no carrinho e o que traz o cliente de volta. A leitura da busca interna revelou demanda por itens fora do sortimento, e a análise de recorrência separou a audiência que compra uma vez daquela que sustenta o faturamento mês a mês.',
      visuals:[
        {type:'flow',title:'Da busca à recompra',items:[
          {i:'🔎',t:'Busca',d:'Interna e orgânica por produto'},
          {i:'🛒',t:'Cesta',d:'Itens somados ao carrinho'},
          {i:'💳',t:'Checkout',d:'Conclusão e abandono'},
          {i:'🔁',t:'Recorrência',d:'Volta do mesmo cliente'},
          {i:'📊',t:'Painel',d:'Categoria, cesta e origem'}
        ]},
        {type:'istats',title:'Em números',items:[
          {n:'6',l:'ferramentas integradas'},
          {n:'2',l:'camadas de painel'},
          {n:'3<i>a</i>',l:'de atuação'},
          {n:'1',l:'padrão de medição'}
        ]},
        {type:'mods',title:'Stack de medição',items:[
          {i:'🏷️',t:'GTM',d:'Camada de tagueamento do funil'},
          {i:'📈',t:'Analytics',d:'Sessão, conversão e origem'},
          {i:'🔍',t:'Search Console',d:'Demanda orgânica por categoria'},
          {i:'🧭',t:'SEMrush',d:'Palavra-chave e concorrência'},
          {i:'🌐',t:'SimilarWeb',d:'Posição frente a outros mercados'},
          {i:'🖱️',t:'Clarity',d:'Atrito na listagem e no carrinho'},
          {i:'📊',t:'Looker Studio',d:'Leitura compartilhada com o time'},
          {i:'📉',t:'Power BI',d:'Análise aprofundada de cesta'}
        ]},
        {type:'mods',title:'O que é próprio do alimentar',items:[
          {i:'🛒',t:'Cesta grande',d:'Dezenas de itens por pedido'},
          {i:'🔁',t:'Alta frequência',d:'Recompra em semanas, não meses'},
          {i:'🔎',t:'Busca interna',d:'Cliente chega procurando item'},
          {i:'📦',t:'Sortimento',d:'Demanda por produto indisponível'}
        ]},
        {type:'arch',title:'Camadas do trabalho analítico',items:[
          {name:'Coleta',items:['GTM','Google Analytics','Search Console','Clarity']},
          {name:'Mercado',items:['SimilarWeb','SEMrush','Demanda orgânica','Concorrência digital']},
          {name:'Tratamento',items:['Modelagem de funil','Cesta e categorias','Recorrência de compra']},
          {name:'Entrega',items:['Looker Studio','Power BI','Sortimento','Time de e-commerce']}
        ]}
      ]
    },
    {
      id:'mineirao',
      kind:'BI & Data · Atacarejo',
      loc:'Belo Horizonte (MG)',
      niche:'Supermercado',
      title:'Mineirão Atacarejo',
      year:'2021-2024',
      tags:['dashboards','ecommerce','tracking','bi'],
      short:'Tracking de atacarejo: volume, promoção e jornada até a loja.',
      sub:'Engenharia de tracking e dashboards para o atacarejo, medindo o efeito da promoção sobre a demanda e a jornada digital que termina na loja física, num modelo que atende tanto o consumidor final quanto o pequeno comerciante.',
      nums:[
        {n:'45<i>+</i>',l:'eventos mapeados'},
        {n:'6',l:'fontes de dados'},
        {n:'3<i>a</i>',l:'de operação'}
      ],
      chips:['GTM','GA','Clarity','SimilarWeb','+4'],
      metrics:[
        {n:'45<i>+</i>',l:'eventos mapeados do encarte à ida à loja'},
        {n:'6',l:'fontes de dados unificadas numa base'},
        {n:'3<i>a</i>',l:'de operação contínua da medição'},
        {n:'2',l:'públicos segmentados: consumidor e revendedor'}
      ],
      stack:['Google Tag Manager','Google Analytics','Search Console','SimilarWeb','SEMrush','Microsoft Clarity','Looker Studio','Power BI'],
      challenge:'O atacarejo vive de volume e de preço, e boa parte da jornada termina fora do site: o cliente pesquisa o encarte, compara preço e vai comprar na loja. Some-se a isso um público duplo, porque o mesmo canal atende quem compra para casa e quem compra para revender, com comportamentos e volumes bem diferentes. Medir só a conversão online deixava invisível o principal, que é o quanto o digital move a venda presencial e qual promoção de fato puxa demanda.',
      solutionIntro:'Estruturei a medição considerando que o digital aqui é meio de decisão, não só canal de venda:',
      solution:[
        'Plano de tagueamento no GTM cobrindo consulta de encarte, busca de produto, comparação de preço e intenção de ida à loja',
        'Medição do efeito das campanhas promocionais sobre a demanda digital, ligando período de encarte a pico de busca e visita',
        'Separação de comportamento entre consumidor final e pequeno comerciante, dois públicos com volume e frequência distintos',
        'Microsoft Clarity para observar a navegação em listagens longas e o comportamento de comparação de preço',
        'Search Console e SEMrush para captar a demanda por categoria e por produto em promoção, revelando o que o mercado procura',
        'SimilarWeb para posicionar a operação frente a outros atacarejos e ao varejo tradicional',
        'Dashboards em Looker Studio e Power BI cruzando promoção, categoria, público e origem de tráfego'
      ],
      result:'A promoção deixou de ser avaliada só pela venda registrada e passou a ter leitura de demanda: qual encarte gerou busca, qual categoria puxou visita e como isso se distribuiu entre consumidor final e comerciante. A jornada que começa no digital e termina na loja ficou mensurável, dando ao time uma noção real do retorno do investimento online.',
      visuals:[
        {type:'flow',title:'Do encarte à loja',items:[
          {i:'📰',t:'Encarte',d:'Promoção divulgada no digital'},
          {i:'🔎',t:'Busca',d:'Demanda por produto e preço'},
          {i:'⚖️',t:'Comparação',d:'Avaliação de preço e volume'},
          {i:'🏬',t:'Loja',d:'Intenção de ida ao ponto físico'},
          {i:'📊',t:'Painel',d:'Promoção, público e categoria'}
        ]},
        {type:'istats',title:'Em números',items:[
          {n:'6',l:'ferramentas integradas'},
          {n:'2',l:'públicos medidos'},
          {n:'3<i>a</i>',l:'de atuação'},
          {n:'2',l:'camadas de painel'}
        ]},
        {type:'mods',title:'Stack de medição',items:[
          {i:'🏷️',t:'GTM',d:'Tagueamento de encarte e busca'},
          {i:'📈',t:'Analytics',d:'Sessão, origem e comportamento'},
          {i:'🔍',t:'Search Console',d:'Demanda por produto em promoção'},
          {i:'🧭',t:'SEMrush',d:'Palavra-chave e concorrência'},
          {i:'🌐',t:'SimilarWeb',d:'Posição no setor'},
          {i:'🖱️',t:'Clarity',d:'Navegação em listagem longa'},
          {i:'📊',t:'Looker Studio',d:'Acompanhamento de campanha'},
          {i:'📉',t:'Power BI',d:'Cruzamento de promoção e público'}
        ]},
        {type:'mods',title:'O que é próprio do atacarejo',items:[
          {i:'📦',t:'Volume',d:'Compra em quantidade, não unidade'},
          {i:'🏷️',t:'Preço',d:'Promoção como principal atrativo'},
          {i:'👥',t:'Público duplo',d:'Consumidor final e revendedor'},
          {i:'🏬',t:'Fecha na loja',d:'Digital decide, presencial converte'}
        ]},
        {type:'arch',title:'Camadas do trabalho analítico',items:[
          {name:'Coleta',items:['GTM','Google Analytics','Search Console','Clarity']},
          {name:'Mercado',items:['SimilarWeb','SEMrush','Demanda por promoção','Concorrência']},
          {name:'Tratamento',items:['Efeito de campanha','Segmentação de público','Jornada até a loja']},
          {name:'Entrega',items:['Looker Studio','Power BI','Time de marketing','Planejamento de encarte']}
        ]}
      ]
    },
    {
      id:'localiza',
      kind:'BI & Data · Mobilidade',
      loc:'Belo Horizonte (MG)',
      niche:'Concessionária',
      title:'Localiza',
      year:'2021-2024',
      tags:['dashboards','tracking','bi'],
      short:'Tracking de aluguel e venda de carros na mesma jornada.',
      sub:'Engenharia de tracking e dashboards para uma operação que atende dois negócios no mesmo canal digital: o aluguel de carros, de decisão rápida e recorrente, e a venda de seminovos, de decisão longa e alto valor.',
      nums:[
        {n:'55<i>+</i>',l:'eventos mapeados'},
        {n:'2',l:'funis paralelos'},
        {n:'3<i>a</i>',l:'de operação'}
      ],
      chips:['GTM','GA','SEMrush','Clarity','+4'],
      metrics:[
        {n:'55<i>+</i>',l:'eventos mapeados nos dois funis'},
        {n:'6',l:'fontes de dados unificadas numa base'},
        {n:'3<i>a</i>',l:'de operação contínua da medição'},
        {n:'2',l:'funis paralelos: reserva e venda de seminovo'}
      ],
      stack:['Google Tag Manager','Google Analytics','Search Console','SimilarWeb','SEMrush','Microsoft Clarity','Looker Studio','Power BI'],
      challenge:'Dois negócios convivem no mesmo canal e se comportam de forma oposta. O aluguel é decisão de minutos, com reserva concluída online e forte peso de data, praça e disponibilidade. A venda de seminovos é decisão de semanas, com visitas repetidas, comparação de modelo e desfecho quase sempre presencial. Medir os dois com o mesmo funil achatava a leitura: o que é conversão num caso é apenas intenção no outro.',
      solutionIntro:'Estruturei a medição separando os dois ciclos de decisão, sem perder a visão única do canal:',
      solution:[
        'Plano de tagueamento no GTM com funis distintos para reserva de aluguel e para interesse em seminovo, cada um com seus próprios marcos de conversão',
        'Instrumentação da busca por praça, data e categoria de veículo no aluguel, onde disponibilidade e local determinam a conversão',
        'Medição da jornada longa do seminovo, com visitas recorrentes, comparação de modelos e sinalização de intenção antes do contato',
        'Microsoft Clarity para observar atrito no fluxo de reserva e na ficha do veículo, dois pontos de perda distintos',
        'Search Console e SEMrush para captar demanda por modelo, categoria e praça, ligando busca externa à oferta disponível',
        'SimilarWeb para posicionar a operação frente a locadoras e a plataformas de venda de usados',
        'Dashboards em Looker Studio e Power BI com leitura separada por negócio e visão consolidada do canal'
      ],
      result:'Aluguel e venda passaram a ser lidos com o funil que cada um exige, sem que a conversão rápida de um mascarasse a jornada lenta do outro. Ficou visível qual demanda de busca alimenta cada negócio, onde a reserva se perde e como o interesse em seminovo amadurece ao longo de várias visitas antes do contato.',
      visuals:[
        {type:'flow',title:'Dois ciclos no mesmo canal',items:[
          {i:'🔎',t:'Busca',d:'Praça, data ou modelo'},
          {i:'🚗',t:'Aluguel',d:'Reserva concluída em minutos'},
          {i:'🏷️',t:'Seminovo',d:'Interesse maturado em semanas'},
          {i:'🤝',t:'Contato',d:'Desfecho presencial na venda'},
          {i:'📊',t:'Painel',d:'Leitura separada e consolidada'}
        ]},
        {type:'istats',title:'Em números',items:[
          {n:'6',l:'ferramentas integradas'},
          {n:'2',l:'negócios medidos'},
          {n:'3<i>a</i>',l:'de atuação'},
          {n:'2',l:'camadas de painel'}
        ]},
        {type:'mods',title:'Stack de medição',items:[
          {i:'🏷️',t:'GTM',d:'Funis distintos por negócio'},
          {i:'📈',t:'Analytics',d:'Sessão, origem e conversão'},
          {i:'🔍',t:'Search Console',d:'Demanda por modelo e praça'},
          {i:'🧭',t:'SEMrush',d:'Concorrência em busca paga e orgânica'},
          {i:'🌐',t:'SimilarWeb',d:'Posição frente a locadoras e portais'},
          {i:'🖱️',t:'Clarity',d:'Atrito na reserva e na ficha'},
          {i:'📊',t:'Looker Studio',d:'Acompanhamento por negócio'},
          {i:'📉',t:'Power BI',d:'Visão consolidada do canal'}
        ]},
        {type:'mods',title:'O que separa os dois negócios',items:[
          {i:'⚡',t:'Aluguel',d:'Decisão rápida e recorrente'},
          {i:'🐢',t:'Seminovo',d:'Decisão longa e de alto valor'},
          {i:'📍',t:'Praça e data',d:'Disponibilidade define a reserva'},
          {i:'🔁',t:'Visitas repetidas',d:'Interesse que amadurece'}
        ]},
        {type:'arch',title:'Camadas do trabalho analítico',items:[
          {name:'Coleta',items:['GTM','Google Analytics','Search Console','Clarity']},
          {name:'Mercado',items:['SimilarWeb','SEMrush','Demanda por modelo','Concorrência']},
          {name:'Tratamento',items:['Funil de aluguel','Funil de seminovo','Jornada multivisita']},
          {name:'Entrega',items:['Looker Studio','Power BI','Time de marketing','Gestão de oferta']}
        ]}
      ]
    },
    {
      id:'ouroverde',
      kind:'BI & Data · Maquinário Pesado',
      loc:'Belo Horizonte (MG)',
      niche:'Concessionária',
      title:'Ouro Verde',
      year:'2021-2024',
      tags:['dashboards','tracking','bi'],
      short:'Tracking B2B de maquinário pesado: lead longo e alto ticket.',
      sub:'Engenharia de tracking e dashboards para a venda de veículos pesados destinados à mineração, um mercado B2B de poucos compradores, ciclo de decisão longo e ticket alto, em que cada lead qualificado pesa.',
      nums:[
        {n:'40<i>+</i>',l:'eventos mapeados'},
        {n:'6',l:'fontes de dados'},
        {n:'3<i>a</i>',l:'de operação'}
      ],
      chips:['GTM','GA','Search Console','SEMrush','+4'],
      metrics:[
        {n:'40<i>+</i>',l:'eventos de intenção mapeados no funil B2B'},
        {n:'6',l:'fontes de dados unificadas numa base'},
        {n:'3<i>a</i>',l:'de operação contínua da medição'},
        {n:'100<i>%</i>',l:'das oportunidades rastreadas até a origem'}
      ],
      stack:['Google Tag Manager','Google Analytics','Search Console','SimilarWeb','SEMrush','Microsoft Clarity','Looker Studio','Power BI'],
      challenge:'Em maquinário pesado para mineração, o universo de compradores é pequeno e o ciclo de decisão se arrasta por meses, envolvendo várias pessoas da mesma empresa. Volume de tráfego diz pouco: mil visitas sem perfil valem menos que uma visita de um comprador real. O desafio era medir qualidade em vez de quantidade, entendendo qual conteúdo técnico sustenta a decisão e como reconhecer o visitante que representa oportunidade concreta.',
      solutionIntro:'Estruturei a medição para um funil B2B longo, priorizando sinal de qualificação em vez de volume:',
      solution:[
        'Plano de tagueamento no GTM focado em sinais de intenção: consulta de ficha técnica, download de especificação, solicitação de proposta e contato comercial',
        'Medição do consumo de conteúdo técnico, que no B2B pesado é o que sustenta a decisão de compra ao longo do ciclo',
        'Acompanhamento da jornada multivisita, reconhecendo que a mesma oportunidade retorna várias vezes antes de se identificar',
        'Microsoft Clarity para observar como o visitante navega em especificações densas e onde abandona a consulta',
        'Search Console e SEMrush para captar a demanda por termos técnicos de equipamento e aplicação em mineração',
        'SimilarWeb para dimensionar a presença digital frente a outros fornecedores do setor',
        'Dashboards em Looker Studio e Power BI com leitura de qualificação de lead, conteúdo consumido e origem da oportunidade'
      ],
      result:'A leitura do canal deixou de ser volume de sessão e passou a ser qualidade de oportunidade: qual conteúdo técnico o comprador consome antes de pedir proposta, quantas visitas antecedem o contato e quais origens trazem visitante com perfil real. Num mercado de poucos negócios e alto valor, isso mudou o critério de avaliação do investimento digital.',
      visuals:[
        {type:'flow',title:'Do interesse técnico à proposta',items:[
          {i:'🔎',t:'Busca técnica',d:'Termo de equipamento e aplicação'},
          {i:'📄',t:'Ficha',d:'Consulta de especificação'},
          {i:'🔁',t:'Retorno',d:'Várias visitas antes do contato'},
          {i:'📨',t:'Proposta',d:'Solicitação comercial'},
          {i:'📊',t:'Painel',d:'Qualificação e origem do lead'}
        ]},
        {type:'istats',title:'Em números',items:[
          {n:'6',l:'ferramentas integradas'},
          {n:'3<i>a</i>',l:'de atuação'},
          {n:'2',l:'camadas de painel'},
          {n:'1',l:'foco em qualificação'}
        ]},
        {type:'mods',title:'Stack de medição',items:[
          {i:'🏷️',t:'GTM',d:'Sinais de intenção e qualificação'},
          {i:'📈',t:'Analytics',d:'Origem e jornada da oportunidade'},
          {i:'🔍',t:'Search Console',d:'Demanda por termo técnico'},
          {i:'🧭',t:'SEMrush',d:'Concorrência no setor'},
          {i:'🌐',t:'SimilarWeb',d:'Presença frente a fornecedores'},
          {i:'🖱️',t:'Clarity',d:'Navegação em especificação densa'},
          {i:'📊',t:'Looker Studio',d:'Acompanhamento comercial'},
          {i:'📉',t:'Power BI',d:'Análise de qualificação'}
        ]},
        {type:'mods',title:'O que é próprio do B2B pesado',items:[
          {i:'💎',t:'Alto ticket',d:'Poucos negócios, valor elevado'},
          {i:'🐢',t:'Ciclo longo',d:'Decisão que leva meses'},
          {i:'👥',t:'Vários decisores',d:'Mais de uma pessoa por empresa'},
          {i:'📄',t:'Conteúdo técnico',d:'Especificação sustenta a decisão'}
        ]},
        {type:'arch',title:'Camadas do trabalho analítico',items:[
          {name:'Coleta',items:['GTM','Google Analytics','Search Console','Clarity']},
          {name:'Mercado',items:['SimilarWeb','SEMrush','Termos técnicos','Concorrência setorial']},
          {name:'Tratamento',items:['Sinais de qualificação','Jornada multivisita','Conteúdo consumido']},
          {name:'Entrega',items:['Looker Studio','Power BI','Time comercial','Priorização de lead']}
        ]}
      ]
    },
    {
      id:'mills',
      kind:'BI & Data · Locação B2B',
      loc:'Belo Horizonte (MG)',
      niche:'Concessionária',
      title:'Mills',
      year:'2021-2024',
      tags:['dashboards','tracking','bi'],
      short:'Tracking de locação B2B: cotação e demanda por obra.',
      sub:'Engenharia de tracking e dashboards para a locação de plataformas elevatórias e veículos pesados, um negócio B2B em que a demanda nasce da obra: prazo definido, equipamento específico e cotação como principal conversão.',
      nums:[
        {n:'45<i>+</i>',l:'eventos mapeados'},
        {n:'6',l:'fontes de dados'},
        {n:'3<i>a</i>',l:'de operação'}
      ],
      chips:['GTM','GA','SEMrush','Clarity','+4'],
      metrics:[
        {n:'45<i>+</i>',l:'eventos mapeados até o pedido de cotação'},
        {n:'6',l:'fontes de dados unificadas numa base'},
        {n:'3<i>a</i>',l:'de operação contínua da medição'},
        {n:'100<i>%</i>',l:'das cotações rastreadas até equipamento e origem'}
      ],
      stack:['Google Tag Manager','Google Analytics','Search Console','SimilarWeb','SEMrush','Microsoft Clarity','Looker Studio','Power BI'],
      challenge:'Na locação de equipamento pesado, a demanda não é constante: ela aparece quando existe obra, com prazo e necessidade técnica específicos. O cliente busca por tipo de equipamento, altura de trabalho ou capacidade, e a conversão é o pedido de cotação, não uma compra fechada no site. Medir esse canal como e-commerce não funcionava, porque a jornada termina num orçamento e o valor real do lead só aparece depois, no comercial.',
      solutionIntro:'Estruturei a medição em torno da cotação, tratando o canal como gerador de oportunidade e não como loja:',
      solution:[
        'Plano de tagueamento no GTM centrado no pedido de cotação, com os passos que antecedem o orçamento mapeados como micro-conversões',
        'Instrumentação da busca por especificação técnica, como tipo de plataforma, altura de trabalho e capacidade, que é como o cliente procura',
        'Medição da sazonalidade da demanda, ligando picos de busca ao ciclo de obras e a períodos de maior atividade no setor',
        'Microsoft Clarity para observar o preenchimento do formulário de cotação, principal ponto de perda do funil',
        'Search Console e SEMrush para captar a demanda por equipamento e aplicação, revelando o vocabulário técnico do cliente',
        'SimilarWeb para posicionar a operação frente a outras locadoras do segmento',
        'Dashboards em Looker Studio e Power BI com leitura de cotações, equipamento demandado, origem e sazonalidade'
      ],
      result:'O canal passou a ser avaliado pelo que de fato entrega ao comercial: volume e qualidade de cotação, por tipo de equipamento e por origem. A leitura da busca técnica mostrou como o cliente descreve a necessidade, e o acompanhamento da sazonalidade permitiu antecipar períodos de alta demanda em vez de reagir a eles.',
      visuals:[
        {type:'flow',title:'Da obra à cotação',items:[
          {i:'🏗️',t:'Obra',d:'Necessidade com prazo definido'},
          {i:'🔎',t:'Busca técnica',d:'Altura, capacidade e tipo'},
          {i:'📋',t:'Equipamento',d:'Consulta de especificação'},
          {i:'📨',t:'Cotação',d:'Pedido de orçamento'},
          {i:'📊',t:'Painel',d:'Demanda, origem e sazonalidade'}
        ]},
        {type:'istats',title:'Em números',items:[
          {n:'6',l:'ferramentas integradas'},
          {n:'3<i>a</i>',l:'de atuação'},
          {n:'2',l:'camadas de painel'},
          {n:'1',l:'conversão central'}
        ]},
        {type:'mods',title:'Stack de medição',items:[
          {i:'🏷️',t:'GTM',d:'Funil até o pedido de cotação'},
          {i:'📈',t:'Analytics',d:'Origem e comportamento do lead'},
          {i:'🔍',t:'Search Console',d:'Demanda por equipamento'},
          {i:'🧭',t:'SEMrush',d:'Concorrência entre locadoras'},
          {i:'🌐',t:'SimilarWeb',d:'Posição no segmento'},
          {i:'🖱️',t:'Clarity',d:'Perda no formulário de cotação'},
          {i:'📊',t:'Looker Studio',d:'Acompanhamento de cotações'},
          {i:'📉',t:'Power BI',d:'Sazonalidade e equipamento'}
        ]},
        {type:'mods',title:'O que é próprio da locação',items:[
          {i:'🏗️',t:'Demanda por obra',d:'Necessidade pontual e com prazo'},
          {i:'📐',t:'Busca técnica',d:'Altura, capacidade e aplicação'},
          {i:'📨',t:'Cotação',d:'Conversão é o orçamento'},
          {i:'📆',t:'Sazonalidade',d:'Ciclo de obras move a demanda'}
        ]},
        {type:'arch',title:'Camadas do trabalho analítico',items:[
          {name:'Coleta',items:['GTM','Google Analytics','Search Console','Clarity']},
          {name:'Mercado',items:['SimilarWeb','SEMrush','Vocabulário técnico','Concorrência']},
          {name:'Tratamento',items:['Funil de cotação','Equipamento demandado','Sazonalidade de obra']},
          {name:'Entrega',items:['Looker Studio','Power BI','Time comercial','Previsão de demanda']}
        ]}
      ]
    },
    {
      id:'metropole',
      kind:'BI & Data · Shopping Center',
      loc:'Belém (PA)',
      niche:'Shopping',
      title:'Shopping Metrópole',
      year:'2021-2024',
      tags:['tracking','bi'],
      short:'Tracking de shopping: fluxo, lojistas e jornada até a visita.',
      sub:'Engenharia de tracking e dashboards para um shopping center, medindo a jornada digital que termina em visita presencial e o desempenho do canal para dezenas de lojistas e operações que dividem o mesmo site.',
      nums:[
        {n:'45<i>+</i>',l:'eventos mapeados'},
        {n:'6',l:'fontes de dados'},
        {n:'3<i>a</i>',l:'de operação'}
      ],
      chips:['GTM','GA','Clarity','SEMrush','+4'],
      metrics:[
        {n:'45<i>+</i>',l:'eventos mapeados da descoberta à visita'},
        {n:'6',l:'fontes de dados unificadas numa base'},
        {n:'3<i>a</i>',l:'de operação contínua da medição'},
        {n:'100<i>%</i>',l:'das ações digitais atribuídas a loja ou evento'}
      ],
      stack:['Google Tag Manager','Google Analytics','Search Console','SimilarWeb','SEMrush','Microsoft Clarity','Looker Studio','Power BI'],
      challenge:'O shopping não vende pelo site: ele vende presença. A conversão real acontece quando a pessoa entra no centro comercial, e o digital serve para informar horário, cinema, campanha e loja. Isso torna a medição indireta, porque não existe carrinho para fechar. Somava-se a isso o fato de o mesmo canal atender dezenas de operações distintas, cada lojista querendo saber o que o site trouxe para ele, o que exige atribuir o comportamento à loja certa.',
      solutionIntro:'Estruturei a medição tratando o digital como gerador de visita, com atribuição por operação:',
      solution:[
        'Plano de tagueamento no GTM cobrindo consulta de loja, programação de cinema, campanha sazonal e busca por serviço dentro do shopping',
        'Atribuição do comportamento digital por lojista e por operação, permitindo mostrar a cada um o que o canal gerou de interesse',
        'Medição de intenção de visita, com sinais como consulta de horário, rota e estacionamento, tratados como conversão do negócio',
        'Acompanhamento de campanhas sazonais, que concentram o movimento do varejo, ligando período de ação a pico de interesse',
        'Microsoft Clarity para observar a navegação no guia de lojas e na programação, principais páginas do site',
        'Search Console e SEMrush para captar a demanda por marca, loja e serviço na região de influência',
        'SimilarWeb para posicionar o shopping frente a outros centros comerciais da praça'
      ],
      result:'O shopping passou a mostrar ao lojista o que o canal digital gera de interesse pela operação dele, saindo do discurso genérico de audiência. A leitura de intenção de visita deu uma métrica de conversão a um negócio sem carrinho, e o acompanhamento sazonal permitiu avaliar campanha por demanda gerada, não só por alcance.',
      visuals:[
        {type:'flow',title:'Do interesse à visita',items:[
          {i:'🔎',t:'Descoberta',d:'Busca por loja, marca ou serviço'},
          {i:'🏬',t:'Guia de lojas',d:'Consulta de operação e piso'},
          {i:'🎬',t:'Programação',d:'Cinema, evento e campanha'},
          {i:'📍',t:'Intenção',d:'Horário, rota e estacionamento'},
          {i:'📊',t:'Painel',d:'Atribuição por lojista'}
        ]},
        {type:'istats',title:'Em números',items:[
          {n:'45<i>+</i>',l:'eventos mapeados'},
          {n:'6',l:'fontes unificadas'},
          {n:'3<i>a</i>',l:'de operação'},
          {n:'100<i>%</i>',l:'atribuído por operação'}
        ]},
        {type:'mods',title:'Stack de medição',items:[
          {i:'🏷️',t:'GTM',d:'Tagueamento de loja e programação'},
          {i:'📈',t:'Analytics',d:'Origem e comportamento do visitante'},
          {i:'🔍',t:'Search Console',d:'Demanda por marca e serviço'},
          {i:'🧭',t:'SEMrush',d:'Concorrência entre centros comerciais'},
          {i:'🌐',t:'SimilarWeb',d:'Posição na praça'},
          {i:'🖱️',t:'Clarity',d:'Navegação no guia de lojas'},
          {i:'📊',t:'Looker Studio',d:'Relatório por lojista'},
          {i:'📉',t:'Power BI',d:'Leitura consolidada do shopping'}
        ]},
        {type:'mods',title:'O que é próprio do shopping',items:[
          {i:'🚶',t:'Conversão presencial',d:'A visita é o desfecho, não a compra online'},
          {i:'🏬',t:'Muitos lojistas',d:'Um canal, dezenas de operações'},
          {i:'📆',t:'Sazonalidade',d:'Datas comerciais concentram o fluxo'},
          {i:'📍',t:'Raio de influência',d:'Público definido pela região'}
        ]},
        {type:'arch',title:'Camadas do trabalho analítico',items:[
          {name:'Coleta',items:['GTM','Google Analytics','Search Console','Clarity']},
          {name:'Mercado',items:['SimilarWeb','SEMrush','Demanda regional','Concorrência']},
          {name:'Tratamento',items:['Atribuição por lojista','Intenção de visita','Efeito sazonal']},
          {name:'Entrega',items:['Looker Studio','Power BI','Lojistas','Marketing do shopping']}
        ]}
      ]
    },
    {
      id:'tudoeletro',
      kind:'BI & Data · E-commerce Eletrônico',
      loc:'Belém (PA)',
      niche:'E-commerce',
      title:'Tudo Eletro',
      year:'2021-2024',
      tags:['ecommerce','tracking','bi'],
      short:'Tracking de e-commerce eletrônico: ficha técnica e comparação.',
      sub:'Engenharia de tracking e dashboards para loja física e e-commerce de produtos eletrônicos, medindo a jornada de comparação técnica que antecede a compra e o efeito do preço num setor de altíssima concorrência.',
      nums:[
        {n:'55<i>+</i>',l:'eventos mapeados'},
        {n:'6',l:'fontes de dados'},
        {n:'3<i>a</i>',l:'de operação'}
      ],
      chips:['GTM','GA','SEMrush','Clarity','+4'],
      metrics:[
        {n:'55<i>+</i>',l:'eventos mapeados no funil de e-commerce'},
        {n:'6',l:'fontes de dados unificadas numa base'},
        {n:'3<i>a</i>',l:'de operação contínua da medição'},
        {n:'100<i>%</i>',l:'da jornada coberta, da comparação à compra'}
      ],
      stack:['Google Tag Manager','Google Analytics','Search Console','SimilarWeb','SEMrush','Microsoft Clarity','Looker Studio','Power BI'],
      challenge:'Eletrônico é a categoria mais comparada do varejo: o cliente chega sabendo o modelo, confere especificação, compara preço em vários sites e frequentemente volta dias depois para fechar. O ticket é alto o bastante para justificar essa pesquisa, e a concorrência ganha ou perde a venda por poucos reais. Medir só a sessão que converte ignorava todo o processo de comparação, que é onde a venda realmente se decide.',
      solutionIntro:'Estruturei a medição em torno da jornada de comparação, que é o que antecede a compra no setor:',
      solution:[
        'Plano de tagueamento no GTM cobrindo o funil completo: visualização de produto, consulta de ficha técnica, comparação, carrinho e compra',
        'Instrumentação da consulta de especificação técnica, comportamento decisivo numa categoria em que o cliente compra pelo detalhe',
        'Medição da jornada multivisita, reconhecendo que o cliente pesquisa, sai e retorna antes de fechar',
        'Acompanhamento da busca interna por modelo e marca, revelando demanda por produto dentro e fora do catálogo',
        'Microsoft Clarity para identificar atrito na ficha de produto e no checkout, dois pontos críticos de perda',
        'Search Console e SEMrush para monitorar a disputa por termos de modelo e categoria, onde a concorrência é mais acirrada',
        'SimilarWeb para dimensionar a operação frente a grandes varejistas do segmento eletrônico'
      ],
      result:'A leitura do funil passou a incluir o que acontece antes da conversão: qual ficha técnica é mais consultada, quantas visitas antecedem a compra e onde o cliente abandona a comparação. Isso mudou a discussão de tráfego para disputa de categoria, mostrando em quais modelos a operação competia de fato e em quais só recebia visita de pesquisa.',
      visuals:[
        {type:'flow',title:'Da pesquisa à compra',items:[
          {i:'🔎',t:'Busca',d:'Cliente chega pelo modelo'},
          {i:'📄',t:'Ficha técnica',d:'Consulta de especificação'},
          {i:'⚖️',t:'Comparação',d:'Preço e modelo concorrente'},
          {i:'🔁',t:'Retorno',d:'Volta dias depois para fechar'},
          {i:'🛒',t:'Compra',d:'Checkout concluído'}
        ]},
        {type:'istats',title:'Em números',items:[
          {n:'55<i>+</i>',l:'eventos mapeados'},
          {n:'6',l:'fontes unificadas'},
          {n:'3<i>a</i>',l:'de operação'},
          {n:'100<i>%</i>',l:'da jornada coberta'}
        ]},
        {type:'mods',title:'Stack de medição',items:[
          {i:'🏷️',t:'GTM',d:'Funil completo de e-commerce'},
          {i:'📈',t:'Analytics',d:'Sessão, origem e conversão'},
          {i:'🔍',t:'Search Console',d:'Demanda por modelo e marca'},
          {i:'🧭',t:'SEMrush',d:'Disputa por termo de categoria'},
          {i:'🌐',t:'SimilarWeb',d:'Posição frente a grandes varejistas'},
          {i:'🖱️',t:'Clarity',d:'Atrito na ficha e no checkout'},
          {i:'📊',t:'Looker Studio',d:'Acompanhamento diário'},
          {i:'📉',t:'Power BI',d:'Análise por categoria e modelo'}
        ]},
        {type:'mods',title:'O que é próprio do eletrônico',items:[
          {i:'📄',t:'Decisão técnica',d:'Compra pelo detalhe da especificação'},
          {i:'⚖️',t:'Comparação intensa',d:'Vários sites antes de fechar'},
          {i:'💰',t:'Sensibilidade a preço',d:'Poucos reais definem a venda'},
          {i:'🔁',t:'Multivisita',d:'Pesquisa hoje, compra depois'}
        ]},
        {type:'arch',title:'Camadas do trabalho analítico',items:[
          {name:'Coleta',items:['GTM','Google Analytics','Search Console','Clarity']},
          {name:'Mercado',items:['SimilarWeb','SEMrush','Disputa por modelo','Concorrência']},
          {name:'Tratamento',items:['Funil de e-commerce','Jornada multivisita','Busca interna']},
          {name:'Entrega',items:['Looker Studio','Power BI','Time de e-commerce','Gestão de categoria']}
        ]}
      ]
    },
    {
      id:'yetgo',
      kind:'BI & Data · Mobilidade Urbana',
      loc:'Belém (PA)',
      niche:'Mobilidade Urbana',
      title:'Yet GO',
      year:'2021-2024',
      tags:['mobile','tracking','bi','realtime'],
      short:'Tracking de app de mobilidade: corrida, motorista e retenção.',
      sub:'Engenharia de tracking e dashboards para um aplicativo de mobilidade urbana, medindo os dois lados do marketplace, passageiro e motorista, com leitura de conversão da corrida, retenção e equilíbrio entre oferta e demanda.',
      nums:[
        {n:'60<i>+</i>',l:'eventos mapeados'},
        {n:'2',l:'lados do marketplace'},
        {n:'3<i>a</i>',l:'de operação'}
      ],
      chips:['GTM','GA','App Analytics','Clarity','+4'],
      metrics:[
        {n:'60<i>+</i>',l:'eventos mapeados nos dois aplicativos'},
        {n:'6',l:'fontes de dados unificadas numa base'},
        {n:'3<i>a</i>',l:'de operação contínua da medição'},
        {n:'2',l:'lados medidos: passageiro e motorista'}
      ],
      stack:['Google Tag Manager','Google Analytics','App Analytics','Search Console','SimilarWeb','SEMrush','Microsoft Clarity','Looker Studio','Power BI'],
      challenge:'Um app de mobilidade é um marketplace de dois lados que precisam crescer juntos: passageiro sem motorista gera espera e cancelamento, motorista sem passageiro gera ociosidade e abandono da plataforma. Medir só o download não diz nada, porque o que importa é a primeira corrida concluída e a recorrência depois dela. E cada lado tem funil próprio, com o motorista passando ainda por cadastro e documentação antes de rodar.',
      solutionIntro:'Estruturei a medição dos dois aplicativos sob um padrão comum, tratando cada lado com seu próprio funil:',
      solution:[
        'Plano de tagueamento cobrindo os dois lados: funil do passageiro, do download à corrida concluída, e funil do motorista, do cadastro à primeira viagem',
        'Instrumentação da jornada de aquisição do motorista, incluindo envio de documentos e aprovação, etapas onde a perda é maior',
        'Medição da conversão da corrida, do pedido ao embarque, com leitura de cancelamento por origem e por região',
        'Acompanhamento de retenção e recorrência em cada lado, indicador que define a saúde de um marketplace',
        'Análise do equilíbrio entre oferta e demanda por período e região, mostrando onde falta motorista e onde sobra',
        'Microsoft Clarity e busca orgânica para entender a captação de ambos os públicos antes da instalação',
        'Dashboards em Looker Studio e Power BI com visão separada por lado e leitura consolidada da operação'
      ],
      result:'A operação passou a enxergar os dois lados no mesmo painel, com a leitura que um marketplace exige: onde o motorista desiste no cadastro, onde o passageiro cancela por espera e em que região e horário a oferta não acompanha a demanda. A retenção substituiu o download como métrica principal, deslocando o foco da aquisição para a recorrência.',
      visuals:[
        {type:'flow',title:'Os dois lados do marketplace',items:[
          {i:'📲',t:'Instalação',d:'Aquisição de cada público'},
          {i:'🧾',t:'Cadastro',d:'Documentos e aprovação do motorista'},
          {i:'🚗',t:'Corrida',d:'Pedido, aceite e embarque'},
          {i:'🔁',t:'Retenção',d:'Recorrência de uso'},
          {i:'⚖️',t:'Equilíbrio',d:'Oferta e demanda por região'}
        ]},
        {type:'istats',title:'Em números',items:[
          {n:'60<i>+</i>',l:'eventos mapeados'},
          {n:'2',l:'lados do marketplace'},
          {n:'6',l:'fontes unificadas'},
          {n:'3<i>a</i>',l:'de operação'}
        ]},
        {type:'mods',title:'Stack de medição',items:[
          {i:'🏷️',t:'GTM',d:'Tagueamento dos dois funis'},
          {i:'📱',t:'App Analytics',d:'Eventos dentro dos aplicativos'},
          {i:'📈',t:'Analytics',d:'Aquisição e origem de instalação'},
          {i:'🔍',t:'Search Console',d:'Demanda por mobilidade na região'},
          {i:'🧭',t:'SEMrush',d:'Concorrência entre aplicativos'},
          {i:'🖱️',t:'Clarity',d:'Atrito no cadastro'},
          {i:'📊',t:'Looker Studio',d:'Acompanhamento diário'},
          {i:'📉',t:'Power BI',d:'Retenção e equilíbrio'}
        ]},
        {type:'mods',title:'O que é próprio da mobilidade',items:[
          {i:'⚖️',t:'Dois lados',d:'Passageiro e motorista crescem juntos'},
          {i:'⏱️',t:'Tempo real',d:'Espera define o cancelamento'},
          {i:'📍',t:'Geografia',d:'Oferta varia por região e horário'},
          {i:'🔁',t:'Retenção',d:'Recorrência vale mais que instalação'}
        ]},
        {type:'arch',title:'Camadas do trabalho analítico',items:[
          {name:'Coleta',items:['GTM','App Analytics','Google Analytics','Clarity']},
          {name:'Mercado',items:['SimilarWeb','SEMrush','Demanda regional','Concorrência']},
          {name:'Tratamento',items:['Funil do passageiro','Funil do motorista','Retenção','Oferta e demanda']},
          {name:'Entrega',items:['Looker Studio','Power BI','Time de operação','Expansão por região']}
        ]}
      ]
    },
    {
      id:'queiroz',
      kind:'BI & Data · Saúde',
      loc:'Belém (PA)',
      niche:'Saúde',
      title:'Clínica Queiroz',
      year:'2021-2024',
      tags:['tracking','bi'],
      short:'Tracking de clínica: agendamento e demanda por especialidade.',
      sub:'Engenharia de tracking e dashboards para uma clínica médica, medindo a captação de paciente por especialidade e a jornada até o agendamento, num setor em que o dado exige cuidado redobrado com privacidade.',
      nums:[
        {n:'35<i>+</i>',l:'eventos mapeados'},
        {n:'6',l:'fontes de dados'},
        {n:'3<i>a</i>',l:'de operação'}
      ],
      chips:['GTM','GA','Search Console','Clarity','+4'],
      metrics:[
        {n:'35<i>+</i>',l:'eventos mapeados até o agendamento'},
        {n:'6',l:'fontes de dados unificadas numa base'},
        {n:'3<i>a</i>',l:'de operação contínua da medição'},
        {n:'100<i>%</i>',l:'da medição sem dado sensível de paciente'}
      ],
      stack:['Google Tag Manager','Google Analytics','Search Console','SimilarWeb','SEMrush','Microsoft Clarity','Looker Studio','Power BI'],
      challenge:'Em saúde, a busca começa pelo sintoma ou pela especialidade, não pela marca da clínica, e a decisão envolve confiança: o paciente pesquisa o profissional antes de agendar. Isso exige entender qual especialidade puxa demanda e qual conteúdo sustenta a escolha. Ao mesmo tempo, é um setor em que a medição não pode registrar informação sensível, o que impõe um desenho de tracking mais cuidadoso que o de um e-commerce comum.',
      solutionIntro:'Estruturei a medição da captação até o agendamento, desenhada para não trafegar dado sensível:',
      solution:[
        'Plano de tagueamento no GTM cobrindo consulta de especialidade, perfil do profissional, convênio e solicitação de agendamento',
        'Desenho da medição sem captura de informação identificável ou de saúde, medindo comportamento agregado em vez de dado de paciente',
        'Análise da demanda por especialidade, mostrando quais áreas puxam busca e quais dependem de divulgação ativa',
        'Medição da consulta ao perfil do profissional, etapa de confiança que antecede o agendamento',
        'Microsoft Clarity para observar o preenchimento do formulário de agendamento, principal ponto de abandono',
        'Search Console e SEMrush para captar a busca por especialidade, sintoma e convênio na região de atendimento',
        'Dashboards em Looker Studio e Power BI com leitura de demanda, origem e conversão em agendamento'
      ],
      result:'A clínica passou a saber quais especialidades sustentam a procura e quais precisam de esforço de divulgação, além de quanto o perfil do profissional pesa na decisão de agendar. A leitura por convênio e origem orientou onde investir, e todo o acompanhamento foi construído sem registrar informação sensível de paciente.',
      visuals:[
        {type:'flow',title:'Da busca ao agendamento',items:[
          {i:'🔎',t:'Sintoma',d:'Busca por especialidade ou queixa'},
          {i:'🩺',t:'Especialidade',d:'Consulta da área de atendimento'},
          {i:'👨‍⚕️',t:'Profissional',d:'Perfil do médico e confiança'},
          {i:'📅',t:'Agendamento',d:'Solicitação de consulta'},
          {i:'📊',t:'Painel',d:'Demanda, origem e conversão'}
        ]},
        {type:'istats',title:'Em números',items:[
          {n:'35<i>+</i>',l:'eventos mapeados'},
          {n:'6',l:'fontes unificadas'},
          {n:'3<i>a</i>',l:'de operação'},
          {n:'100<i>%</i>',l:'sem dado sensível'}
        ]},
        {type:'mods',title:'Stack de medição',items:[
          {i:'🏷️',t:'GTM',d:'Tagueamento até o agendamento'},
          {i:'📈',t:'Analytics',d:'Origem e comportamento agregado'},
          {i:'🔍',t:'Search Console',d:'Busca por especialidade e convênio'},
          {i:'🧭',t:'SEMrush',d:'Concorrência entre clínicas'},
          {i:'🌐',t:'SimilarWeb',d:'Posição na região'},
          {i:'🖱️',t:'Clarity',d:'Abandono no formulário'},
          {i:'📊',t:'Looker Studio',d:'Acompanhamento por especialidade'},
          {i:'📉',t:'Power BI',d:'Demanda e conversão'}
        ]},
        {type:'mods',title:'O que é próprio da saúde',items:[
          {i:'🔒',t:'Privacidade',d:'Medição sem dado sensível'},
          {i:'🩺',t:'Busca por sintoma',d:'Paciente procura a área, não a marca'},
          {i:'🤝',t:'Confiança',d:'Perfil do profissional decide'},
          {i:'💳',t:'Convênio',d:'Cobertura filtra a escolha'}
        ]},
        {type:'arch',title:'Camadas do trabalho analítico',items:[
          {name:'Coleta',items:['GTM','Google Analytics','Search Console','Clarity']},
          {name:'Mercado',items:['SimilarWeb','SEMrush','Demanda por especialidade','Concorrência local']},
          {name:'Tratamento',items:['Funil de agendamento','Medição sem dado sensível','Demanda por área']},
          {name:'Entrega',items:['Looker Studio','Power BI','Gestão da clínica','Planejamento de agenda']}
        ]}
      ]
    },
    {
      id:'saofrancisco',
      kind:'BI & Data · Saúde',
      loc:'Belém (PA)',
      niche:'Saúde',
      title:'Clínica São Francisco',
      year:'2021-2024',
      tags:['tracking','bi'],
      short:'Tracking de clínica: captação de paciente e agendamento.',
      sub:'Engenharia de tracking e dashboards para uma clínica médica, com foco na captação regional de pacientes, no retorno do investimento em divulgação e na conversão do contato em consulta efetivamente agendada.',
      nums:[
        {n:'35<i>+</i>',l:'eventos mapeados'},
        {n:'6',l:'fontes de dados'},
        {n:'3<i>a</i>',l:'de operação'}
      ],
      chips:['GTM','GA','SEMrush','Clarity','+4'],
      metrics:[
        {n:'35<i>+</i>',l:'eventos mapeados da captação ao agendamento'},
        {n:'6',l:'fontes de dados unificadas numa base'},
        {n:'3<i>a</i>',l:'de operação contínua da medição'},
        {n:'100<i>%</i>',l:'dos contatos atribuídos à origem de captação'}
      ],
      stack:['Google Tag Manager','Google Analytics','Search Console','SimilarWeb','SEMrush','Microsoft Clarity','Looker Studio','Power BI'],
      challenge:'A clínica investia em divulgação sem saber o que retornava: o paciente ligava, mandava mensagem ou aparecia, e nada disso voltava ligado à campanha que o trouxe. Numa operação de captação regional, em que o público é limitado geograficamente, gastar em canal errado custa caro. Faltava fechar o ciclo entre o investimento em divulgação e o contato que de fato virou consulta marcada.',
      solutionIntro:'Estruturei a medição para fechar o ciclo entre divulgação e agendamento efetivo:',
      solution:[
        'Plano de tagueamento no GTM cobrindo todos os pontos de contato: formulário, clique para ligação, mensagem e solicitação de agendamento',
        'Atribuição de cada contato à sua origem de captação, ligando campanha, busca orgânica e indicação ao paciente que chegou',
        'Medição da conversão entre contato iniciado e consulta agendada, separando interesse de agendamento efetivo',
        'Análise da captação por região de atendimento, delimitando o raio real de influência da clínica',
        'Microsoft Clarity para identificar onde o contato se perde antes de concluir a solicitação',
        'Search Console e SEMrush para acompanhar a disputa por termos de especialidade e clínica na região',
        'Dashboards em Looker Studio e Power BI com leitura de origem, custo de captação e conversão em agenda'
      ],
      result:'A divulgação passou a ser avaliada pelo que gera de agendamento, não por alcance. Ficou visível qual origem traz o paciente que efetivamente marca consulta, qual região responde melhor à comunicação e onde o contato se perdia antes de virar agenda, permitindo redirecionar o investimento com base em retorno.',
      visuals:[
        {type:'flow',title:'Da divulgação à consulta marcada',items:[
          {i:'📣',t:'Divulgação',d:'Campanha e busca na região'},
          {i:'👤',t:'Contato',d:'Formulário, ligação ou mensagem'},
          {i:'📅',t:'Agendamento',d:'Consulta efetivamente marcada'},
          {i:'📍',t:'Região',d:'Raio real de influência'},
          {i:'📊',t:'Painel',d:'Origem e retorno da captação'}
        ]},
        {type:'istats',title:'Em números',items:[
          {n:'35<i>+</i>',l:'eventos mapeados'},
          {n:'6',l:'fontes unificadas'},
          {n:'3<i>a</i>',l:'de operação'},
          {n:'100<i>%</i>',l:'dos contatos atribuídos'}
        ]},
        {type:'mods',title:'Stack de medição',items:[
          {i:'🏷️',t:'GTM',d:'Todos os pontos de contato'},
          {i:'📈',t:'Analytics',d:'Origem e captação'},
          {i:'🔍',t:'Search Console',d:'Busca por clínica e especialidade'},
          {i:'🧭',t:'SEMrush',d:'Disputa regional'},
          {i:'🌐',t:'SimilarWeb',d:'Comparação com concorrentes'},
          {i:'🖱️',t:'Clarity',d:'Perda antes do contato'},
          {i:'📊',t:'Looker Studio',d:'Retorno por campanha'},
          {i:'📉',t:'Power BI',d:'Conversão em agenda'}
        ]},
        {type:'mods',title:'O foco da operação',items:[
          {i:'📍',t:'Captação regional',d:'Público limitado geograficamente'},
          {i:'📞',t:'Contato múltiplo',d:'Formulário, telefone e mensagem'},
          {i:'💰',t:'Retorno de mídia',d:'Investimento medido por agenda'},
          {i:'📅',t:'Agenda cheia',d:'Conversão é a consulta marcada'}
        ]},
        {type:'arch',title:'Camadas do trabalho analítico',items:[
          {name:'Coleta',items:['GTM','Google Analytics','Search Console','Clarity']},
          {name:'Mercado',items:['SimilarWeb','SEMrush','Disputa regional','Concorrência']},
          {name:'Tratamento',items:['Atribuição de contato','Conversão em agenda','Raio de influência']},
          {name:'Entrega',items:['Looker Studio','Power BI','Gestão da clínica','Decisão de investimento']}
        ]}
      ]
    },
    {
      id:'thedog',
      kind:'BI & Data · Food Service',
      loc:'Belém (PA)',
      niche:'Fast Food',
      title:'The Dog',
      year:'2021-2024',
      tags:['tracking','bi'],
      short:'Tracking de fast food: pedido, delivery e recorrência.',
      sub:'Engenharia de tracking e dashboards para uma operação de hot dog gourmet, medindo o pedido digital, o peso do delivery frente ao consumo no salão e a recorrência que sustenta o faturamento no food service.',
      nums:[
        {n:'40<i>+</i>',l:'eventos mapeados'},
        {n:'6',l:'fontes de dados'},
        {n:'3<i>a</i>',l:'de operação'}
      ],
      chips:['GTM','GA','Clarity','SEMrush','+4'],
      metrics:[
        {n:'40<i>+</i>',l:'eventos mapeados do cardápio ao pedido'},
        {n:'6',l:'fontes de dados unificadas numa base'},
        {n:'3<i>a</i>',l:'de operação contínua da medição'},
        {n:'100<i>%</i>',l:'dos pedidos atribuídos a canal e origem'}
      ],
      stack:['Google Tag Manager','Google Analytics','Search Console','SimilarWeb','SEMrush','Microsoft Clarity','Looker Studio','Power BI'],
      challenge:'No food service, a decisão é rápida, impulsiva e altamente concentrada em horário: quase tudo acontece nas janelas de almoço e jantar, e a escolha se dá em minutos. O pedido pode nascer no site, no delivery ou no balcão, e o cliente que volta toda semana vale muito mais que a visita avulsa. Sem medir canal, horário e recorrência juntos, a operação não sabia o que puxava demanda nem o que fazia o cliente voltar.',
      solutionIntro:'Estruturei a medição em torno do pedido e da recorrência, considerando a concentração por horário:',
      solution:[
        'Plano de tagueamento no GTM cobrindo consulta de cardápio, montagem do pedido, escolha de canal e conclusão',
        'Medição da distribuição por horário, identificando os picos de almoço e jantar que concentram o faturamento',
        'Comparação entre delivery e consumo no salão, mostrando o peso de cada canal na operação',
        'Análise de recorrência, separando o cliente que retorna daquele que pede uma vez, comportamento decisivo no setor',
        'Acompanhamento dos itens mais consultados no cardápio digital, orientando destaque e combinação de produtos',
        'Microsoft Clarity para observar a navegação no cardápio e o abandono na finalização do pedido',
        'Search Console e SEMrush para captar a busca local por categoria e por delivery na região de entrega'
      ],
      result:'A operação passou a enxergar quando vende, por qual canal e para quem volta. Os picos de horário ficaram mensuráveis, o peso do delivery frente ao salão ganhou número, e a leitura de recorrência mostrou qual parcela do faturamento vem de cliente fiel, informação que orienta promoção e cardápio.',
      visuals:[
        {type:'flow',title:'Do cardápio ao pedido',items:[
          {i:'🔎',t:'Busca local',d:'Procura por categoria e delivery'},
          {i:'📖',t:'Cardápio',d:'Consulta de itens e preço'},
          {i:'🌭',t:'Pedido',d:'Montagem e escolha de canal'},
          {i:'🛵',t:'Entrega',d:'Delivery ou consumo no salão'},
          {i:'🔁',t:'Recorrência',d:'Cliente que volta'}
        ]},
        {type:'istats',title:'Em números',items:[
          {n:'40<i>+</i>',l:'eventos mapeados'},
          {n:'6',l:'fontes unificadas'},
          {n:'3<i>a</i>',l:'de operação'},
          {n:'100<i>%</i>',l:'dos pedidos atribuídos'}
        ]},
        {type:'mods',title:'Stack de medição',items:[
          {i:'🏷️',t:'GTM',d:'Tagueamento do cardápio ao pedido'},
          {i:'📈',t:'Analytics',d:'Canal, origem e horário'},
          {i:'🔍',t:'Search Console',d:'Busca local por delivery'},
          {i:'🧭',t:'SEMrush',d:'Concorrência no food service'},
          {i:'🌐',t:'SimilarWeb',d:'Posição frente a concorrentes'},
          {i:'🖱️',t:'Clarity',d:'Abandono na finalização'},
          {i:'📊',t:'Looker Studio',d:'Acompanhamento diário'},
          {i:'📉',t:'Power BI',d:'Recorrência e canal'}
        ]},
        {type:'mods',title:'O que é próprio do food service',items:[
          {i:'⏰',t:'Pico de horário',d:'Almoço e jantar concentram tudo'},
          {i:'⚡',t:'Decisão rápida',d:'Escolha em minutos'},
          {i:'🛵',t:'Delivery x salão',d:'Dois canais no mesmo negócio'},
          {i:'🔁',t:'Recorrência',d:'Cliente fiel sustenta o faturamento'}
        ]},
        {type:'arch',title:'Camadas do trabalho analítico',items:[
          {name:'Coleta',items:['GTM','Google Analytics','Search Console','Clarity']},
          {name:'Mercado',items:['SimilarWeb','SEMrush','Busca local','Concorrência']},
          {name:'Tratamento',items:['Funil de pedido','Distribuição por horário','Recorrência','Canal']},
          {name:'Entrega',items:['Looker Studio','Power BI','Gestão da operação','Cardápio e promoção']}
        ]}
      ]
    },
    {
      id:'maraba',
      kind:'BI & Data · Setor Público',
      loc:'Marabá (PA)',
      niche:'Órgão Público',
      title:'Prefeitura de Marabá',
      year:'2021-2024',
      tags:['publico','bi'],
      short:'Escuta de redes sociais e NPS sobre a gestão municipal.',
      sub:'Estruturação de escuta digital e pesquisa de NPS para a gestão municipal, transformando menções em redes sociais e respostas do cidadão em leitura organizada da percepção pública sobre a prefeitura.',
      nums:[
        {n:'5<i>+</i>',l:'canais monitorados'},
        {n:'3',l:'faixas de NPS'},
        {n:'3<i>a</i>',l:'de operação'}
      ],
      chips:['Social Listening','NPS','Data Studio','Power BI','+4'],
      metrics:[
        {n:'5<i>+</i>',l:'canais digitais monitorados continuamente'},
        {n:'3',l:'faixas de NPS: promotor, neutro e detrator'},
        {n:'3<i>a</i>',l:'de acompanhamento contínuo da percepção'},
        {n:'100<i>%</i>',l:'das menções classificadas por tema e sentimento'}
      ],
      stack:['Social Listening','Pesquisa NPS','Análise de sentimento','SQL','Excel','Looker Studio','Power BI','Classificação temática'],
      challenge:'A percepção sobre uma gestão municipal se forma nas redes sociais, mas chega à prefeitura como ruído: milhares de comentários espalhados, opinião concentrada em quem está insatisfeito e nenhuma leitura estruturada do que a população realmente pensa. A pesquisa de NPS, por sua vez, produz uma nota isolada que não explica o motivo. Faltava unir as duas fontes para transformar volume de menção e nota solta em diagnóstico utilizável pela gestão.',
      solutionIntro:'Estruturei a escuta digital e o NPS numa leitura única da percepção do cidadão:',
      solution:[
        'Monitoramento contínuo das menções à gestão nos canais digitais oficiais e abertos, com coleta organizada por período',
        'Classificação das menções por tema, ligando cada comentário à área da gestão a que se refere, como saúde, obras, educação ou limpeza',
        'Análise de sentimento sobre o volume monitorado, separando manifestação positiva, neutra e negativa',
        'Pesquisa de NPS estruturada, com apuração das faixas de promotor, neutro e detrator',
        'Cruzamento do NPS com os temas das menções, explicando o que sustenta a nota em vez de apenas registrá-la',
        'Acompanhamento da evolução da percepção ao longo do tempo, permitindo ver o efeito de ações e anúncios da gestão',
        'Dashboards em Looker Studio e Power BI com leitura por tema, sentimento e evolução'
      ],
      result:'A gestão passou a ter leitura organizada do que a população fala e por quê. As menções deixaram de ser volume indistinto e ganharam tema e sentimento, enquanto o NPS deixou de ser nota isolada e passou a vir acompanhado da explicação. O acompanhamento no tempo tornou possível observar como cada ação repercutia na percepção pública.',
      visuals:[
        {type:'flow',title:'Da menção ao diagnóstico',items:[
          {i:'📡',t:'Escuta',d:'Monitoramento dos canais digitais'},
          {i:'🏷️',t:'Classificação',d:'Menção ligada à área da gestão'},
          {i:'😊',t:'Sentimento',d:'Positivo, neutro ou negativo'},
          {i:'📋',t:'NPS',d:'Promotor, neutro e detrator'},
          {i:'📊',t:'Painel',d:'Percepção por tema e período'}
        ]},
        {type:'istats',title:'Em números',items:[
          {n:'5<i>+</i>',l:'canais monitorados'},
          {n:'3',l:'faixas de NPS'},
          {n:'3<i>a</i>',l:'de acompanhamento'},
          {n:'100<i>%</i>',l:'classificado por tema'}
        ]},
        {type:'mods',title:'O que era monitorado',items:[
          {i:'📱',t:'Redes sociais',d:'Menções abertas sobre a gestão'},
          {i:'💬',t:'Comentários',d:'Reação em publicações oficiais'},
          {i:'📋',t:'Pesquisa NPS',d:'Nota atribuída pelo cidadão'},
          {i:'📰',t:'Repercussão',d:'Efeito de anúncios e ações'}
        ]},
        {type:'mods',title:'Temas classificados',items:[
          {i:'🏥',t:'Saúde',d:'Atendimento e unidades'},
          {i:'🚧',t:'Obras',d:'Infraestrutura urbana'},
          {i:'🎓',t:'Educação',d:'Rede municipal de ensino'},
          {i:'🧹',t:'Serviços urbanos',d:'Limpeza e manutenção'}
        ]},
        {type:'flow',title:'O que a análise respondia',items:[
          {i:'🗣️',t:'O que falam',d:'Tema predominante na conversa'},
          {i:'😊',t:'Como falam',d:'Sentimento por assunto'},
          {i:'📈',t:'Está melhorando',d:'Evolução da percepção'},
          {i:'🎯',t:'Onde agir',d:'Área que puxa a insatisfação'}
        ]},
        {type:'arch',title:'Camadas do trabalho analítico',items:[
          {name:'Coleta',items:['Social listening','Canais oficiais','Pesquisa NPS','Menções abertas']},
          {name:'Tratamento',items:['Classificação temática','Análise de sentimento','Apuração de NPS','SQL e Excel']},
          {name:'Visualização',items:['Looker Studio','Power BI','Séries de percepção','Recorte por tema']},
          {name:'Entrega',items:['Gabinete','Comunicação','Diagnóstico por área','Priorização de ação']}
        ]}
      ]
    },
    {
      id:'canaa',
      kind:'BI & Data · Setor Público',
      loc:'Canaã dos Carajás (PA)',
      niche:'Órgão Público',
      title:'Prefeitura de Canaã dos Carajás',
      year:'2021-2024',
      tags:['publico','bi'],
      short:'NPS por serviço público e escuta digital do cidadão.',
      sub:'Estruturação de pesquisa de NPS segmentada por serviço público e escuta de redes sociais para a gestão municipal, medindo a satisfação de quem usa cada serviço e comparando as áreas entre si.',
      nums:[
        {n:'6<i>+</i>',l:'serviços avaliados'},
        {n:'3',l:'faixas de NPS'},
        {n:'3<i>a</i>',l:'de operação'}
      ],
      chips:['NPS','Social Listening','Data Studio','Power BI','+4'],
      metrics:[
        {n:'6<i>+</i>',l:'serviços públicos avaliados separadamente'},
        {n:'3',l:'faixas de NPS: promotor, neutro e detrator'},
        {n:'3<i>a</i>',l:'de acompanhamento contínuo da satisfação'},
        {n:'100<i>%</i>',l:'das respostas segmentadas por serviço'}
      ],
      stack:['Pesquisa NPS','Social Listening','Análise de sentimento','SQL','Excel','Looker Studio','Power BI','Segmentação por serviço'],
      challenge:'Uma nota de satisfação geral sobre a prefeitura diz pouco à gestão: se o número cai, ninguém sabe qual secretaria puxou a queda. O cidadão não avalia a prefeitura como um bloco, ele avalia o posto de saúde que frequentou, a escola do filho e a rua onde mora. Sem separar a satisfação por serviço, a pesquisa produzia um indicador sem endereço, incapaz de orientar qual área precisava de atenção.',
      solutionIntro:'Estruturei o NPS segmentado por serviço, para que cada área tivesse seu próprio indicador:',
      solution:[
        'Pesquisa de NPS desenhada por serviço público, permitindo avaliar separadamente cada área da gestão',
        'Apuração das faixas de promotor, neutro e detrator para cada serviço, e não apenas para a prefeitura como um todo',
        'Comparação entre serviços, revelando quais sustentam a satisfação e quais concentram a insatisfação',
        'Escuta de redes sociais como fonte complementar, mostrando o que se fala espontaneamente sobre cada área',
        'Análise de sentimento das menções, cruzada com a nota atribuída na pesquisa por serviço',
        'Acompanhamento da evolução por área ao longo do tempo, permitindo medir o efeito de intervenções específicas',
        'Dashboards em Looker Studio e Power BI com ranking de serviços e leitura de satisfação por área'
      ],
      result:'A satisfação ganhou endereço: em vez de uma nota única da prefeitura, cada serviço passou a ter seu próprio indicador, com comparação direta entre áreas. Isso permitiu à gestão priorizar onde a insatisfação estava concentrada e acompanhar se a intervenção em determinada secretaria mudava a percepção de quem usa aquele serviço.',
      visuals:[
        {type:'flow',title:'Do serviço usado à nota apurada',items:[
          {i:'🏛️',t:'Serviço',d:'Área efetivamente utilizada'},
          {i:'📋',t:'Pesquisa',d:'NPS aplicado por serviço'},
          {i:'📊',t:'Apuração',d:'Promotor, neutro e detrator'},
          {i:'⚖️',t:'Comparação',d:'Ranking entre as áreas'},
          {i:'🎯',t:'Prioridade',d:'Onde intervir primeiro'}
        ]},
        {type:'istats',title:'Em números',items:[
          {n:'6<i>+</i>',l:'serviços avaliados'},
          {n:'3',l:'faixas de NPS'},
          {n:'3<i>a</i>',l:'de acompanhamento'},
          {n:'100<i>%</i>',l:'segmentado por serviço'}
        ]},
        {type:'mods',title:'Serviços avaliados',items:[
          {i:'🏥',t:'Saúde',d:'Postos e atendimento'},
          {i:'🎓',t:'Educação',d:'Rede municipal'},
          {i:'🚧',t:'Infraestrutura',d:'Obras e vias'},
          {i:'🧹',t:'Limpeza urbana',d:'Coleta e manutenção'},
          {i:'🚌',t:'Mobilidade',d:'Transporte e trânsito'},
          {i:'📄',t:'Atendimento',d:'Serviços administrativos'},
          {i:'💡',t:'Iluminação',d:'Rede pública'},
          {i:'🛡️',t:'Segurança',d:'Percepção de segurança'}
        ]},
        {type:'mods',title:'Fontes cruzadas',items:[
          {i:'📋',t:'NPS',d:'Nota declarada por serviço'},
          {i:'📱',t:'Redes sociais',d:'Manifestação espontânea'},
          {i:'😊',t:'Sentimento',d:'Tom da menção por área'},
          {i:'📈',t:'Evolução',d:'Variação ao longo do tempo'}
        ]},
        {type:'arch',title:'Camadas do trabalho analítico',items:[
          {name:'Coleta',items:['Pesquisa NPS por serviço','Social listening','Menções por área']},
          {name:'Tratamento',items:['Segmentação por serviço','Apuração de faixas','Análise de sentimento','SQL e Excel']},
          {name:'Visualização',items:['Looker Studio','Power BI','Ranking de serviços','Séries por área']},
          {name:'Entrega',items:['Gabinete','Secretarias','Priorização por área','Acompanhamento de intervenção']}
        ]}
      ]
    },
    {
      id:'parauapebas',
      kind:'BI & Data · Setor Público',
      loc:'Parauapebas (PA)',
      niche:'Órgão Público',
      title:'Prefeitura de Parauapebas',
      year:'2021-2024',
      tags:['publico','bi'],
      short:'Leitura territorial da satisfação e da opinião pública.',
      sub:'Estruturação de NPS e escuta digital para a gestão municipal, com leitura territorial da satisfação: como a percepção sobre a prefeitura varia entre regiões e bairros do município.',
      nums:[
        {n:'8<i>+</i>',l:'regiões analisadas'},
        {n:'3',l:'faixas de NPS'},
        {n:'3<i>a</i>',l:'de operação'}
      ],
      chips:['NPS','Social Listening','Data Studio','Power BI','+4'],
      metrics:[
        {n:'8<i>+</i>',l:'regiões do município analisadas separadamente'},
        {n:'3',l:'faixas de NPS: promotor, neutro e detrator'},
        {n:'3<i>a</i>',l:'de acompanhamento contínuo da percepção'},
        {n:'100<i>%</i>',l:'das respostas localizadas por região'}
      ],
      stack:['Pesquisa NPS','Social Listening','Análise de sentimento','SQL','Excel','Looker Studio','Power BI','Análise territorial'],
      challenge:'Num município extenso, a média engana: uma nota geral de satisfação esconde que o centro avalia bem enquanto bairros periféricos avaliam mal, ou o contrário. A gestão precisa saber onde a insatisfação se concentra geograficamente, porque investimento público é decidido por território. Sem localizar a resposta, a pesquisa produzia um número que não ajudava a decidir onde atuar.',
      solutionIntro:'Estruturei a medição com recorte territorial, para que a satisfação tivesse localização:',
      solution:[
        'Pesquisa de NPS com identificação da região de residência, permitindo apurar a satisfação por território',
        'Comparação da percepção entre regiões e bairros, expondo desigualdades que a média geral escondia',
        'Escuta de redes sociais com leitura de assunto por localidade, complementando a pesquisa declarada',
        'Classificação temática das manifestações, ligando a reclamação ao serviço e à região de origem',
        'Análise de sentimento cruzada com território, mostrando onde a insatisfação é mais intensa',
        'Acompanhamento da evolução por região, permitindo avaliar se a intervenção em determinada área mudou a percepção local',
        'Dashboards em Looker Studio e Power BI com leitura territorial da satisfação e dos temas'
      ],
      result:'A satisfação passou a ter mapa. A gestão pôde ver quais regiões concentravam insatisfação e sobre quais serviços, informação que a média geral do município ocultava. Isso deu base territorial para priorizar investimento e permitiu verificar, região a região, se a ação executada refletia na percepção de quem mora ali.',
      visuals:[
        {type:'flow',title:'Da resposta ao mapa de percepção',items:[
          {i:'📋',t:'Pesquisa',d:'NPS com origem territorial'},
          {i:'📍',t:'Localização',d:'Resposta ligada à região'},
          {i:'🏷️',t:'Tema',d:'Serviço citado na manifestação'},
          {i:'🗺️',t:'Território',d:'Comparação entre regiões'},
          {i:'🎯',t:'Prioridade',d:'Onde investir primeiro'}
        ]},
        {type:'istats',title:'Em números',items:[
          {n:'8<i>+</i>',l:'regiões analisadas'},
          {n:'3',l:'faixas de NPS'},
          {n:'3<i>a</i>',l:'de acompanhamento'},
          {n:'100<i>%</i>',l:'localizado por região'}
        ]},
        {type:'mods',title:'Recortes da análise',items:[
          {i:'🗺️',t:'Território',d:'Satisfação por região e bairro'},
          {i:'🏛️',t:'Serviço',d:'Tema citado na manifestação'},
          {i:'😊',t:'Sentimento',d:'Intensidade da percepção'},
          {i:'📈',t:'Evolução',d:'Variação ao longo do tempo'}
        ]},
        {type:'mods',title:'Fontes de escuta',items:[
          {i:'📋',t:'NPS',d:'Nota declarada com localização'},
          {i:'📱',t:'Redes sociais',d:'Manifestação espontânea'},
          {i:'💬',t:'Comentários',d:'Reação a publicações oficiais'},
          {i:'📰',t:'Repercussão',d:'Efeito de ações por região'}
        ]},
        {type:'arch',title:'Camadas do trabalho analítico',items:[
          {name:'Coleta',items:['Pesquisa NPS','Social listening','Localização da resposta','Menções por região']},
          {name:'Tratamento',items:['Análise territorial','Classificação temática','Sentimento','SQL e Excel']},
          {name:'Visualização',items:['Looker Studio','Power BI','Leitura por região','Séries de percepção']},
          {name:'Entrega',items:['Gabinete','Secretarias','Priorização territorial','Acompanhamento de obra']}
        ]}
      ]
    },
    {
      id:'prevent',
      kind:'BI & Data · Saúde Suplementar',
      loc:'São Paulo (SP)',
      niche:'Saúde',
      title:'Prevent Senior',
      year:'2019-2020',
      tags:['bi','tracking'],
      short:'Tracking de operadora de saúde: jornada do beneficiário.',
      sub:'Engenharia de tracking e dashboards para uma operadora de saúde, medindo a jornada digital de quem contrata um plano e a de quem já é beneficiário, num setor em que a medição precisa correr sem tocar em dado sensível.',
      nums:[
        {n:'45<i>+</i>',l:'eventos mapeados'},
        {n:'2',l:'jornadas medidas'},
        {n:'2<i>a</i>',l:'de operação'}
      ],
      chips:['GTM','GA','Search Console','Clarity','+4'],
      metrics:[
        {n:'45<i>+</i>',l:'eventos mapeados nas duas jornadas'},
        {n:'6',l:'fontes de dados unificadas numa base'},
        {n:'2<i>a</i>',l:'de operação contínua da medição'},
        {n:'100<i>%</i>',l:'da medição sem dado sensível de saúde'}
      ],
      stack:['Google Tag Manager','Google Analytics','Search Console','SimilarWeb','SEMrush','Microsoft Clarity','Looker Studio','Power BI'],
      challenge:'Uma operadora atende dois públicos no mesmo canal, com objetivos opostos. Quem ainda não é cliente pesquisa cobertura, rede credenciada e preço antes de contratar, numa decisão longa e de alto valor. Quem já é beneficiário entra para agendar, consultar guia médico ou resolver um problema, e a última coisa que quer é encontrar publicidade. Medir os dois com o mesmo funil não funcionava, e o setor ainda impõe que nenhuma informação de saúde trafegue na instrumentação.',
      solutionIntro:'Estruturei a medição separando as duas jornadas, desenhada para não capturar dado sensível:',
      solution:[
        'Plano de tagueamento no GTM com funis distintos para contratação de plano e para atendimento ao beneficiário',
        'Medição da jornada de aquisição, cobrindo consulta de cobertura, rede credenciada, simulação e solicitação de contato',
        'Instrumentação do autoatendimento do beneficiário, medindo consulta de guia médico, agendamento e uso dos canais de suporte',
        'Desenho da medição sem captura de dado identificável ou de saúde, trabalhando com comportamento agregado',
        'Microsoft Clarity para identificar atrito nas áreas de maior uso, especialmente no autoatendimento',
        'Search Console e SEMrush para captar a busca por cobertura, especialidade e rede na região de atuação',
        'Dashboards em Looker Studio e Power BI com leitura separada por público e visão consolidada do canal'
      ],
      result:'A operadora passou a enxergar os dois públicos com o funil que cada um exige, sem que a jornada de quem já é cliente distorcesse a leitura de aquisição. O autoatendimento ganhou métrica própria, mostrando onde o beneficiário não conseguia resolver sozinho, e toda a medição foi construída sem trafegar informação de saúde.',
      visuals:[
        {type:'flow',title:'Duas jornadas no mesmo canal',items:[
          {i:'🔎',t:'Pesquisa',d:'Cobertura, rede e preço'},
          {i:'📝',t:'Contratação',d:'Simulação e contato comercial'},
          {i:'🩺',t:'Beneficiário',d:'Guia médico e agendamento'},
          {i:'💬',t:'Suporte',d:'Autoatendimento e canais'},
          {i:'📊',t:'Painel',d:'Leitura separada por público'}
        ]},
        {type:'istats',title:'Em números',items:[
          {n:'45<i>+</i>',l:'eventos mapeados'},
          {n:'2',l:'jornadas medidas'},
          {n:'6',l:'fontes unificadas'},
          {n:'100<i>%</i>',l:'sem dado sensível'}
        ]},
        {type:'mods',title:'Stack de medição',items:[
          {i:'🏷️',t:'GTM',d:'Funis separados por público'},
          {i:'📈',t:'Analytics',d:'Origem e comportamento agregado'},
          {i:'🔍',t:'Search Console',d:'Busca por cobertura e rede'},
          {i:'🧭',t:'SEMrush',d:'Concorrência entre operadoras'},
          {i:'🌐',t:'SimilarWeb',d:'Posição no setor'},
          {i:'🖱️',t:'Clarity',d:'Atrito no autoatendimento'},
          {i:'📊',t:'Looker Studio',d:'Acompanhamento por público'},
          {i:'📉',t:'Power BI',d:'Análise de aquisição'}
        ]},
        {type:'mods',title:'O que é próprio da saúde suplementar',items:[
          {i:'🔒',t:'Privacidade',d:'Medição sem dado de saúde'},
          {i:'👥',t:'Dois públicos',d:'Prospect e beneficiário no mesmo site'},
          {i:'📋',t:'Decisão longa',d:'Cobertura e rede antes do preço'},
          {i:'💬',t:'Autoatendimento',d:'Resolver sozinho reduz custo'}
        ]},
        {type:'arch',title:'Camadas do trabalho analítico',items:[
          {name:'Coleta',items:['GTM','Google Analytics','Search Console','Clarity']},
          {name:'Mercado',items:['SimilarWeb','SEMrush','Demanda por cobertura','Concorrência']},
          {name:'Tratamento',items:['Funil de aquisição','Funil de beneficiário','Medição sem dado sensível']},
          {name:'Entrega',items:['Looker Studio','Power BI','Time comercial','Atendimento']}
        ]}
      ]
    },
    {
      id:'tismoo',
      kind:'BI & Data · Healthtech',
      loc:'São Paulo (SP)',
      niche:'Saúde',
      title:'Tismoo',
      year:'2019-2020',
      tags:['mobile','bi','tracking'],
      short:'Tracking de app e plataforma que conecta médico e paciente.',
      sub:'Engenharia de tracking para um aplicativo e plataforma web que conecta médicos especialistas em autismo a pessoas autistas e suas famílias, medindo os dois lados da rede e a qualidade da conexão entre eles.',
      nums:[
        {n:'50<i>+</i>',l:'eventos mapeados'},
        {n:'2',l:'plataformas'},
        {n:'2<i>a</i>',l:'de operação'}
      ],
      chips:['App Analytics','GTM','GA','Clarity','+4'],
      metrics:[
        {n:'50<i>+</i>',l:'eventos mapeados no app e na plataforma web'},
        {n:'2',l:'plataformas medidas sob o mesmo padrão'},
        {n:'2<i>a</i>',l:'de operação contínua da medição'},
        {n:'100<i>%</i>',l:'da medição sem dado sensível de paciente'}
      ],
      stack:['App Analytics','Google Tag Manager','Google Analytics','Search Console','SimilarWeb','Microsoft Clarity','Looker Studio','Power BI'],
      challenge:'Uma rede que conecta especialista e paciente só funciona se os dois lados estiverem ativos, e aqui o público é particularmente sensível: famílias buscando profissional qualificado em autismo, muitas vezes depois de uma jornada difícil de diagnóstico. Medir isso exige entender se a conexão acontece de fato, não só se houve cadastro, e fazer tudo sem registrar informação de saúde. Somava-se a isso a operação em duas frentes, aplicativo mobile e plataforma web, que precisavam ser comparáveis.',
      solutionIntro:'Estruturei a medição dos dois lados da rede e das duas plataformas sob um padrão comum:',
      solution:[
        'Plano de tagueamento unificado entre o aplicativo nativo e a plataforma web, para que o mesmo comportamento fosse registrado igual nas duas frentes',
        'Instrumentação do lado do paciente e da família, cobrindo busca por especialista, consulta de perfil e solicitação de contato',
        'Medição do lado do profissional, do cadastro à ativação, acompanhando quando o especialista passa a de fato usar a plataforma',
        'Acompanhamento da conexão efetivada, indicador central de uma rede que existe para aproximar os dois públicos',
        'Medição de engajamento com o conteúdo especializado, que sustenta a permanência das famílias na plataforma',
        'Desenho da instrumentação sem captura de dado identificável ou de saúde, trabalhando com comportamento agregado',
        'Dashboards em Looker Studio e Power BI com leitura por lado da rede e por plataforma'
      ],
      result:'A operação passou a medir o que define uma rede de conexão: quantos contatos entre família e especialista realmente acontecem, e não apenas quantos cadastros existem. A comparação entre aplicativo e web ficou possível sob o mesmo padrão, e a leitura de ativação do profissional mostrou onde a rede precisava de mais oferta especializada.',
      visuals:[
        {type:'flow',title:'Da busca à conexão',items:[
          {i:'👨‍👩‍👧',t:'Família',d:'Busca por especialista em autismo'},
          {i:'👨‍⚕️',t:'Especialista',d:'Cadastro e ativação do perfil'},
          {i:'🤝',t:'Conexão',d:'Contato efetivado entre os dois'},
          {i:'📚',t:'Conteúdo',d:'Engajamento com material especializado'},
          {i:'📊',t:'Painel',d:'Leitura por lado e plataforma'}
        ]},
        {type:'istats',title:'Em números',items:[
          {n:'50<i>+</i>',l:'eventos mapeados'},
          {n:'2',l:'plataformas medidas'},
          {n:'2<i>a</i>',l:'de operação'},
          {n:'100<i>%</i>',l:'sem dado sensível'}
        ]},
        {type:'mods',title:'Stack de medição',items:[
          {i:'📱',t:'App Analytics',d:'Eventos no aplicativo nativo'},
          {i:'🏷️',t:'GTM',d:'Tagueamento da plataforma web'},
          {i:'📈',t:'Analytics',d:'Aquisição e comportamento'},
          {i:'🔍',t:'Search Console',d:'Busca por especialista e tema'},
          {i:'🌐',t:'SimilarWeb',d:'Alcance frente a portais de saúde'},
          {i:'🖱️',t:'Clarity',d:'Atrito no cadastro e na busca'},
          {i:'📊',t:'Looker Studio',d:'Acompanhamento da rede'},
          {i:'📉',t:'Power BI',d:'Conexões e ativação'}
        ]},
        {type:'mods',title:'O que é próprio dessa rede',items:[
          {i:'🤝',t:'Dois lados',d:'Especialista e família precisam coexistir'},
          {i:'🔒',t:'Público sensível',d:'Medição sem dado de saúde'},
          {i:'📱',t:'App e web',d:'Duas frentes sob o mesmo padrão'},
          {i:'💚',t:'Conexão real',d:'Contato vale mais que cadastro'}
        ]},
        {type:'arch',title:'Camadas do trabalho analítico',items:[
          {name:'Coleta',items:['App Analytics','GTM','Google Analytics','Clarity']},
          {name:'Padronização',items:['Mesmo evento em app e web','Comportamento agregado','Sem dado sensível']},
          {name:'Tratamento',items:['Funil da família','Funil do especialista','Conexões efetivadas']},
          {name:'Entrega',items:['Looker Studio','Power BI','Time de produto','Crescimento da rede']}
        ]}
      ]
    },
    {
      id:'hubfintech',
      kind:'BI & Data · Fintech',
      loc:'São Paulo (SP)',
      niche:'Finanças',
      title:'Hub Fintech',
      year:'2019-2020',
      tags:['mobile','bi','tracking'],
      short:'Tracking de apps nativos numa fintech de alto volume.',
      sub:'Engenharia de tracking para os aplicativos nativos de uma fintech de meios de pagamento, posteriormente adquirida pelo Magalu, medindo onboarding, ativação de conta e uso recorrente em operação de alto volume transacional.',
      nums:[
        {n:'60<i>+</i>',l:'eventos mapeados'},
        {n:'2',l:'plataformas mobile'},
        {n:'2<i>a</i>',l:'de operação'}
      ],
      chips:['App Analytics','GTM','GA','Clarity','+4'],
      metrics:[
        {n:'60<i>+</i>',l:'eventos mapeados nos aplicativos nativos'},
        {n:'2',l:'plataformas cobertas: iOS e Android'},
        {n:'2<i>a</i>',l:'de operação contínua da medição'},
        {n:'100<i>%</i>',l:'do onboarding rastreado etapa a etapa'}
      ],
      stack:['App Analytics','Google Tag Manager','Google Analytics','Firebase','SimilarWeb','Microsoft Clarity','Looker Studio','Power BI'],
      challenge:'Em fintech, o onboarding é o gargalo que define o negócio: entre baixar o aplicativo e ter uma conta ativa existem etapas de cadastro, envio de documento e validação, e cada uma derruba parte dos usuários. O agravante é regulatório, porque essas etapas não podem ser simplificadas à vontade. Sem medir passo a passo, a empresa via instalação de um lado e conta ativa do outro, sem enxergar onde exatamente perdia o usuário no meio.',
      solutionIntro:'Estruturei a medição dos aplicativos nativos com foco no funil de onboarding e na ativação:',
      solution:[
        'Plano de tagueamento cobrindo o onboarding completo, com cada etapa de cadastro, envio de documento e validação instrumentada separadamente',
        'Padronização dos eventos entre iOS e Android, para que a comparação entre plataformas fosse válida',
        'Medição da ativação da conta, marco que separa o usuário cadastrado daquele que efetivamente passa a transacionar',
        'Acompanhamento do uso recorrente após a ativação, indicador que revela se o produto entrou na rotina do usuário',
        'Instrumentação dos fluxos transacionais dentro do aplicativo, medindo conclusão e abandono nas operações principais',
        'Análise de retenção por período e por origem de aquisição, ligando o canal de entrada à qualidade do usuário',
        'Dashboards em Looker Studio e Power BI com funil de onboarding, ativação e retenção'
      ],
      result:'O funil de onboarding deixou de ser uma caixa preta entre instalação e conta ativa. Ficou visível em qual etapa o usuário desistia, quanto cada exigência de cadastro custava em conversão e como isso variava entre iOS e Android, dando ao time de produto a base para priorizar exatamente onde a perda era maior.',
      visuals:[
        {type:'flow',title:'Da instalação à conta ativa',items:[
          {i:'📲',t:'Instalação',d:'Aquisição por origem'},
          {i:'📝',t:'Cadastro',d:'Etapas de dados pessoais'},
          {i:'🪪',t:'Documento',d:'Envio e validação'},
          {i:'✅',t:'Ativação',d:'Conta apta a transacionar'},
          {i:'🔁',t:'Recorrência',d:'Uso que entra na rotina'}
        ]},
        {type:'istats',title:'Em números',items:[
          {n:'60<i>+</i>',l:'eventos mapeados'},
          {n:'2',l:'plataformas mobile'},
          {n:'2<i>a</i>',l:'de operação'},
          {n:'100<i>%</i>',l:'do onboarding rastreado'}
        ]},
        {type:'mods',title:'Stack de medição',items:[
          {i:'📱',t:'App Analytics',d:'Eventos nos aplicativos nativos'},
          {i:'🔥',t:'Firebase',d:'Instrumentação mobile'},
          {i:'🏷️',t:'GTM',d:'Camada de tagueamento'},
          {i:'📈',t:'Analytics',d:'Aquisição e origem'},
          {i:'🌐',t:'SimilarWeb',d:'Posição no setor financeiro'},
          {i:'🖱️',t:'Clarity',d:'Atrito nos fluxos web'},
          {i:'📊',t:'Looker Studio',d:'Funil de onboarding'},
          {i:'📉',t:'Power BI',d:'Ativação e retenção'}
        ]},
        {type:'mods',title:'O que é próprio da fintech',items:[
          {i:'🪪',t:'Onboarding longo',d:'Cadastro e documentação obrigatórios'},
          {i:'⚖️',t:'Exigência regulatória',d:'Etapas que não podem ser cortadas'},
          {i:'✅',t:'Ativação',d:'Conta ativa vale mais que cadastro'},
          {i:'🔁',t:'Recorrência',d:'Produto precisa entrar na rotina'}
        ]},
        {type:'arch',title:'Camadas do trabalho analítico',items:[
          {name:'Coleta',items:['App Analytics','Firebase','GTM','Google Analytics']},
          {name:'Padronização',items:['Eventos iOS e Android','Etapas de onboarding','Marcos de ativação']},
          {name:'Tratamento',items:['Funil passo a passo','Retenção por origem','Fluxos transacionais']},
          {name:'Entrega',items:['Looker Studio','Power BI','Time de produto','Priorização de atrito']}
        ]}
      ]
    },
    {
      id:'heineken',
      kind:'BI & Data · Martech',
      loc:'São Paulo (SP)',
      niche:'Indústria de Bebidas',
      title:'Heineken',
      year:'2019-2020',
      tags:['bi','dashboards'],
      short:'Martech de campanhas milionárias em quatro bandeiras.',
      sub:'Trabalho de martech e análise de dados para as bandeiras Heineken, Amstel, Eisenbahn e Devassa, medindo campanhas de alto investimento em reality shows, festivais, corridas e eventos, do site e da landing page à performance de mídia.',
      nums:[
        {n:'4',l:'bandeiras'},
        {n:'50<i>+</i>',l:'eventos mapeados'},
        {n:'2<i>a</i>',l:'de operação'}
      ],
      chips:['GTM','GA','Data Studio','Power BI','+4'],
      metrics:[
        {n:'4',l:'bandeiras sob o mesmo padrão de medição'},
        {n:'50<i>+</i>',l:'eventos mapeados em site e landing pages'},
        {n:'2<i>a</i>',l:'de operação contínua da medição'},
        {n:'100<i>%</i>',l:'das campanhas rastreadas até a performance'}
      ],
      stack:['Google Tag Manager','Google Analytics','Search Console','SimilarWeb','SEMrush','Looker Studio','Power BI','Mídia de performance'],
      challenge:'Campanhas de bebida se apoiam em ativação de marca: patrocínio de reality show, festival, corrida e evento, com investimento alto e resultado difuso. O retorno não é uma venda no site, é atenção e engajamento, medidos em landing pages que nascem e morrem com a campanha. Com quatro bandeiras rodando ações simultâneas, cada agência e cada ação mediam de um jeito, tornando impossível comparar o desempenho entre marcas ou entre ativações.',
      solutionIntro:'Estruturei a medição das quatro bandeiras sob um padrão único, ligando ativação a performance:',
      solution:[
        'Padrão único de tagueamento e nomenclatura de campanha para as quatro bandeiras, tornando as ações comparáveis entre si',
        'Instrumentação das landing pages de campanha, que concentram a ativação de reality shows, festivais, corridas e eventos',
        'Medição de engajamento com o conteúdo da ativação, cadastro em promoção e participação, marcos que substituem a conversão de venda',
        'Acompanhamento da mídia de performance por bandeira e por ação, com leitura de investimento e resultado',
        'Análise do efeito dos eventos ao vivo sobre a demanda digital, ligando exibição e ativação a pico de busca e acesso',
        'Search Console e SEMrush para captar a demanda de marca durante e depois das campanhas',
        'Dashboards em Looker Studio e Power BI com comparação entre bandeiras, campanhas e tipos de ativação'
      ],
      result:'As quatro bandeiras passaram a ser lidas na mesma régua, o que tornou possível comparar o desempenho de ativações muito diferentes entre si. O efeito dos eventos ao vivo sobre a busca e o acesso ficou mensurável, e a padronização acabou com a discussão metodológica que antes atrapalhava a avaliação de campanhas de alto investimento.',
      visuals:[
        {type:'flow',title:'Da ativação à performance',items:[
          {i:'🎤',t:'Ativação',d:'Reality, festival, corrida ou evento'},
          {i:'🌐',t:'Landing page',d:'Página dedicada à campanha'},
          {i:'👥',t:'Engajamento',d:'Cadastro e participação'},
          {i:'📣',t:'Mídia',d:'Performance por bandeira e ação'},
          {i:'📊',t:'Painel',d:'Comparação entre marcas'}
        ]},
        {type:'istats',title:'Em números',items:[
          {n:'4',l:'bandeiras medidas'},
          {n:'50<i>+</i>',l:'eventos mapeados'},
          {n:'2<i>a</i>',l:'de operação'},
          {n:'100<i>%</i>',l:'das campanhas rastreadas'}
        ]},
        {type:'mods',title:'As quatro bandeiras',items:[
          {i:'🍺',t:'Heineken',d:'Ativações de marca e patrocínio'},
          {i:'🍻',t:'Amstel',d:'Campanhas e eventos'},
          {i:'🌿',t:'Eisenbahn',d:'Comunicação de marca'},
          {i:'🎉',t:'Devassa',d:'Ativações e promoções'}
        ]},
        {type:'mods',title:'Tipos de ativação medidos',items:[
          {i:'📺',t:'Reality show',d:'Patrocínio e exibição ao vivo'},
          {i:'🎵',t:'Festival e show',d:'Presença em evento musical'},
          {i:'🏃',t:'Corrida',d:'Ativação esportiva'},
          {i:'🎪',t:'Evento próprio',d:'Ação da marca em campo'}
        ]},
        {type:'flow',title:'O que a análise respondia',items:[
          {i:'⚖️',t:'Qual bandeira',d:'Comparação sob o mesmo padrão'},
          {i:'🎯',t:'Qual ativação',d:'Tipo de ação que mais engaja'},
          {i:'📈',t:'Qual efeito',d:'Evento ao vivo e pico de busca'},
          {i:'💰',t:'Qual retorno',d:'Investimento frente à performance'}
        ]},
        {type:'arch',title:'Camadas do trabalho analítico',items:[
          {name:'Coleta',items:['GTM','Google Analytics','Landing pages','Mídia de performance']},
          {name:'Padronização',items:['Nomenclatura de campanha','Mesmo padrão nas 4 bandeiras','Marcos de engajamento']},
          {name:'Tratamento',items:['Efeito de evento ao vivo','Performance por ação','Demanda de marca']},
          {name:'Entrega',items:['Looker Studio','Power BI','Marketing das bandeiras','Agências']}
        ]}
      ]
    },
    {
      id:'everest',
      kind:'BI & Data · E-commerce',
      loc:'São Paulo (SP)',
      niche:'E-commerce',
      title:'Everest',
      year:'2019-2020',
      tags:['ecommerce','bi','tracking'],
      short:'Jornada completa de e-commerce cruzada com dados da VTEX.',
      sub:'Engenharia de tracking e análise de dados para um e-commerce de bebedouros, cobrindo toda a jornada do cliente, da entrada no site à compra efetivada, com o comportamento digital cruzado com os dados transacionais da VTEX.',
      nums:[
        {n:'55<i>+</i>',l:'eventos mapeados'},
        {n:'2',l:'origens cruzadas'},
        {n:'2<i>a</i>',l:'de operação'}
      ],
      chips:['GTM','GA','VTEX','Clarity','+4'],
      metrics:[
        {n:'55<i>+</i>',l:'eventos mapeados da entrada à compra'},
        {n:'2',l:'origens cruzadas: comportamento e VTEX'},
        {n:'2<i>a</i>',l:'de operação contínua da medição'},
        {n:'100<i>%</i>',l:'dos pedidos reconciliados com a jornada'}
      ],
      stack:['Google Tag Manager','Google Analytics','VTEX','Search Console','SimilarWeb','SEMrush','Microsoft Clarity','Looker Studio','Power BI'],
      challenge:'O comportamento no site e o pedido efetivado viviam em sistemas separados: a navegação no Analytics, a venda na VTEX. Sem reconciliar os dois, o número de conversão nunca batia, e não dava para saber qual jornada gerava o pedido de maior valor. Num e-commerce de produto durável como bebedouro, com compra pontual e pesquisa antes da decisão, entender esse caminho completo é o que separa tráfego de receita.',
      solutionIntro:'Estruturei a medição da jornada completa e a reconciliei com o transacional da VTEX:',
      solution:[
        'Plano de tagueamento no GTM cobrindo toda a jornada: entrada, categoria, produto, carrinho, checkout e compra concluída',
        'Integração com os dados da VTEX, reconciliando o pedido registrado na plataforma com o comportamento que o antecedeu',
        'Resolução das divergências entre a conversão medida no digital e o pedido efetivo, com a venda como fonte de verdade',
        'Análise do caminho até a compra, mostrando quais categorias e páginas participam da jornada de maior valor',
        'Medição de abandono por etapa do funil, com atenção especial ao checkout, onde a perda é mais cara',
        'Microsoft Clarity para observar a navegação na página de produto e a finalização do pedido',
        'Dashboards em Looker Studio e Power BI unindo comportamento e receita numa leitura só'
      ],
      result:'O e-commerce passou a ter um número de conversão que fecha com a venda registrada na VTEX, encerrando a divergência entre marketing e operação. Com jornada e pedido no mesmo painel, ficou visível qual caminho leva ao pedido de maior valor e em que etapa o cliente desiste, permitindo agir sobre receita e não apenas sobre tráfego.',
      visuals:[
        {type:'flow',title:'Da entrada ao pedido reconciliado',items:[
          {i:'🚪',t:'Entrada',d:'Origem e primeira página'},
          {i:'🔎',t:'Navegação',d:'Categoria e produto'},
          {i:'🛒',t:'Carrinho',d:'Itens e valor'},
          {i:'💳',t:'Checkout',d:'Pedido concluído'},
          {i:'🔗',t:'VTEX',d:'Reconciliação com a venda'}
        ]},
        {type:'istats',title:'Em números',items:[
          {n:'55<i>+</i>',l:'eventos mapeados'},
          {n:'2',l:'origens cruzadas'},
          {n:'2<i>a</i>',l:'de operação'},
          {n:'100<i>%</i>',l:'dos pedidos reconciliados'}
        ]},
        {type:'mods',title:'Stack de medição',items:[
          {i:'🏷️',t:'GTM',d:'Funil completo de e-commerce'},
          {i:'📈',t:'Analytics',d:'Comportamento e origem'},
          {i:'🛍️',t:'VTEX',d:'Pedido e receita efetiva'},
          {i:'🔍',t:'Search Console',d:'Demanda por produto'},
          {i:'🧭',t:'SEMrush',d:'Concorrência na categoria'},
          {i:'🖱️',t:'Clarity',d:'Atrito no produto e checkout'},
          {i:'📊',t:'Looker Studio',d:'Acompanhamento diário'},
          {i:'📉',t:'Power BI',d:'Jornada cruzada com receita'}
        ]},
        {type:'mods',title:'O que o cruzamento resolveu',items:[
          {i:'⚖️',t:'Números que batem',d:'Conversão reconciliada com a venda'},
          {i:'💰',t:'Jornada de valor',d:'Caminho que leva ao maior pedido'},
          {i:'🚧',t:'Perda por etapa',d:'Onde o cliente desiste'},
          {i:'🎯',t:'Foco em receita',d:'Decisão além do volume de tráfego'}
        ]},
        {type:'arch',title:'Camadas do trabalho analítico',items:[
          {name:'Coleta',items:['GTM','Google Analytics','VTEX','Clarity']},
          {name:'Mercado',items:['SimilarWeb','SEMrush','Demanda por categoria','Concorrência']},
          {name:'Tratamento',items:['Reconciliação com a VTEX','Funil por etapa','Jornada de maior valor']},
          {name:'Entrega',items:['Looker Studio','Power BI','Time de e-commerce','Decisão de investimento']}
        ]}
      ]
    },
    {
      id:'amazoniamarket',
      kind:'SaaS · Marketplace · Sebrae',
      loc:'Belém (PA)',
      niche:'E-commerce',
      title:'Amazônia Market',
      year:'2017-2018',
      tags:['plataforma','ecommerce'],
      short:'Marketplace de produtos regionais da Amazônia, do Sebrae.',
      sub:'Marketplace desenvolvido pelo Sebrae para a comercialização de produtos regionais amazônicos, conectando produtores locais ao consumidor final, com vitrine, checkout, gestão de vendedores e painel de dados da operação.',
      nums:[
        {n:'5',l:'módulos'},
        {n:'100<i>%</i>',l:'do pedido na plataforma'},
        {n:'2<i>a</i>',l:'de operação'}
      ],
      chips:['E-commerce','Checkout','Multivendedor','Integrações','+4'],
      metrics:[
        {n:'5',l:'módulos da vitrine à gestão de vendedores'},
        {n:'100<i>%</i>',l:'do ciclo de compra dentro da plataforma'},
        {n:'2<i>a</i>',l:'de desenvolvimento e operação'},
        {n:'4<i>+</i>',l:'categorias de produto regional na vitrine'}
      ],
      stack:['E-commerce','Vitrine de produtos','Checkout','Gestão multivendedor','Dashboard de vendas','Integrações','Meios de pagamento','Análise de dados'],
      challenge:'O produtor regional amazônico faz castanha, açaí, artesanato e derivados de qualidade, mas vende no limite da própria vizinhança. Montar loja virtual sozinho é inviável para quem não tem estrutura de tecnologia, meio de pagamento nem logística, e depender de intermediário corrói a margem de quem produz. Do lado do consumidor, encontrar produto amazônico autêntico era difícil e desorganizado. Faltava um canal que reunisse essa oferta e cuidasse da parte técnica pelo produtor.',
      solutionIntro:'Atuei na estrutura da plataforma e nos seus módulos, construindo o marketplace que conecta produtor e consumidor:',
      solution:[
        'Vitrine de produtos organizada por categoria regional, dando visibilidade equivalente a produtores de portes muito diferentes',
        'Fluxo de compra completo, do carrinho ao checkout, com meios de pagamento integrados à plataforma',
        'Gestão de vendedores, permitindo que cada produtor administre seus próprios produtos, preços e pedidos',
        'Painel de dados com o acompanhamento das vendas, produtos com melhor saída e comportamento de compra',
        'Módulo de configurações e integrações, conectando a plataforma aos serviços externos necessários à operação',
        'Análise dos dados da operação para orientar a curadoria da vitrine e o apoio do Sebrae aos produtores',
        'Estruturação pensada para vendedores com pouca familiaridade digital, reduzindo a barreira de entrada'
      ],
      result:'Produtores regionais passaram a ter canal de venda direto ao consumidor final, sem precisar montar e manter estrutura própria de e-commerce. A plataforma cuidou da parte técnica, do pagamento à gestão de pedido, e o painel de dados deu ao Sebrae visibilidade sobre o que vendia, quem vendia e onde o apoio institucional fazia mais diferença.',
      visuals:[
        {type:'flow',title:'Do produtor ao consumidor',items:[
          {i:'🌱',t:'Produtor',d:'Cadastro de produto e preço'},
          {i:'🛍️',t:'Vitrine',d:'Exposição por categoria regional'},
          {i:'🛒',t:'Carrinho',d:'Montagem do pedido'},
          {i:'💳',t:'Checkout',d:'Pagamento integrado'},
          {i:'📊',t:'Painel',d:'Vendas e comportamento'}
        ]},
        {type:'istats',title:'Em números',items:[
          {n:'5',l:'módulos da plataforma'},
          {n:'100<i>%</i>',l:'do pedido na plataforma'},
          {n:'2<i>a</i>',l:'de operação'},
          {n:'4<i>+</i>',l:'categorias regionais'}
        ]},
        {type:'mods',title:'Módulos da plataforma',items:[
          {i:'🛍️',t:'Vitrine',d:'Catálogo por categoria regional'},
          {i:'🛒',t:'Compras',d:'Carrinho e fluxo de pedido'},
          {i:'💳',t:'Checkout',d:'Pagamento e conclusão'},
          {i:'📊',t:'Dashboard',d:'Vendas e desempenho de produto'},
          {i:'⚙️',t:'Configurações',d:'Parâmetros e integrações'},
          {i:'🧑‍🌾',t:'Vendedores',d:'Gestão de produtor e catálogo'},
          {i:'📦',t:'Pedidos',d:'Acompanhamento da venda'},
          {i:'🔗',t:'Integrações',d:'Serviços externos da operação'}
        ]},
        {type:'mods',title:'O que é próprio do marketplace regional',items:[
          {i:'🌳',t:'Produto amazônico',d:'Castanha, açaí e artesanato'},
          {i:'🧑‍🌾',t:'Pequeno produtor',d:'Sem estrutura digital própria'},
          {i:'🤝',t:'Apoio institucional',d:'Sebrae como viabilizador'},
          {i:'📍',t:'Alcance ampliado',d:'Venda além da vizinhança'}
        ]},
        {type:'arch',title:'Arquitetura em camadas',items:[
          {name:'Vitrine',items:['Catálogo','Categorias regionais','Página de produto','Busca']},
          {name:'Transação',items:['Carrinho','Checkout','Meios de pagamento','Pedido']},
          {name:'Gestão',items:['Cadastro de vendedor','Produtos e preços','Configurações','Integrações']},
          {name:'Dados',items:['Dashboard de vendas','Desempenho por produto','Comportamento de compra','Curadoria da vitrine']}
        ]}
      ]
    },
    {
      id:'kakaprata',
      kind:'BI & Data · Redes Sociais · Veterinária',
      loc:'Belo Horizonte (MG)',
      niche:'Veterinária',
      title:'Kaká Prata',
      year:'2021-2024',
      tags:['tracking','bi'],
      short:'Dados de redes sociais cruzados com o comercial para achar o cliente real.',
      sub:'Análise de dados de redes sociais de uma clínica veterinária em Belo Horizonte, cruzados com dados comerciais, para entender quem é o público de verdade por trás do engajamento e orientar estratégia de marketing e atendimento.',
      nums:[
        {n:'12',l:'bairros mapeados'},
        {n:'4',l:'perfis de tutor'},
        {n:'2<i>a</i>',l:'de operação'}
      ],
      chips:['Meta Business Suite','Geomarketing','Power BI','+4'],
      metrics:[
        {n:'12',l:'bairros de Belo Horizonte mapeados por origem do público'},
        {n:'4',l:'perfis de tutor identificados: só cão, só gato, multi-pet e exóticos'},
        {n:'2<i>a</i>',l:'de acompanhamento contínuo do público nas redes'},
        {n:'2',l:'fontes cruzadas: redes sociais e base comercial'}
      ],
      stack:['Meta Business Suite','Instagram Insights','Facebook Ads','Google Sheets','Power BI','Geomarketing','Análise de público','CRM'],
      challenge:'A clínica investia em conteúdo e anúncio nas redes sociais, mas quem curtia e comentava não era necessariamente quem levava o pet para atender. Sem cruzar o dado social com o comercial, a decisão sobre conteúdo e campanha era no escuro: não dava para saber de onde vinha o cliente que de fato aparecia na clínica, nem qual perfil de público sustentava o faturamento.',
      solutionIntro:'Estruturei a análise cruzando dado social e comercial para revelar o público real por trás do engajamento:',
      solution:[
        'Extração e tratamento de dados de Instagram e Facebook, com métricas de alcance, engajamento e origem do público',
        'Cruzamento com a base comercial da clínica, ligando quem interagia nas redes a quem de fato virava cliente pagante',
        'Análise de origem, revelando quais canais e campanhas traziam o cliente que efetivamente comparecia',
        'Geolocalização do público, mapeando de quais bairros e regiões de Belo Horizonte vinha a clientela real',
        'Segmentação por tipo de cliente (novo, recorrente, ocasional) cruzada com o histórico de atendimento',
        'Leitura do perfil demográfico do público engajado frente ao perfil do cliente pagante, expondo onde os dois divergiam',
        'Entrega de leitura consolidada em Power BI para orientar conteúdo, investimento em anúncio e estratégia de atendimento'
      ],
      result:'A clínica passou a enxergar a diferença entre quem engajava nas redes e quem de fato virava cliente, redirecionando conteúdo e investimento em anúncio para o público que realmente convertia. A leitura por geolocalização e tipo de cliente também ajudou a priorizar bairros e campanhas com retorno real, em vez de guiar a estratégia só pelo volume de curtida e comentário.',
      visuals:[
        {type:'flow',title:'Da rede social ao cliente real',items:[
          {i:'📱',t:'Rede social',d:'Alcance, curtida e comentário'},
          {i:'🔗',t:'Cruzamento',d:'Ligação com a base comercial'},
          {i:'🎯',t:'Origem',d:'Canal que trouxe o cliente'},
          {i:'🧬',t:'Perfil real',d:'Quem de fato vira cliente'},
          {i:'📊',t:'Estratégia',d:'Conteúdo e campanha por dado'}
        ]},
        {type:'istats',title:'Em números',items:[
          {n:'12',l:'bairros mapeados'},
          {n:'4',l:'perfis de tutor'},
          {n:'2<i>a</i>',l:'de operação'},
          {n:'2',l:'fontes cruzadas'}
        ]},
        {type:'mods',title:'Dimensões de público analisadas',items:[
          {i:'🎯',t:'Origem',d:'Canal e campanha de procedência'},
          {i:'📍',t:'Geolocalização',d:'Bairro e região de Belo Horizonte'},
          {i:'🐕',t:'Perfil de tutor',d:'Só cão, só gato ou multi-pet'},
          {i:'👥',t:'Dado demográfico',d:'Perfil do público engajado e do pagante'}
        ]},
        {type:'mods',title:'O que é próprio desse mercado',items:[
          {i:'🐾',t:'Vínculo emocional',d:'Decisão passa pelo afeto com o pet'},
          {i:'📍',t:'Proximidade importa',d:'Cliente busca atendimento perto de casa'},
          {i:'🔁',t:'Recorrência',d:'Vacina, banho e consulta trazem retorno frequente'}
        ]},
        {type:'arch',title:'Camadas do trabalho analítico',items:[
          {name:'Coleta',items:['Instagram Insights','Meta Business Suite','Exportação comercial']},
          {name:'Tratamento',items:['Google Sheets','Cruzamento de bases','Padronização de campos']},
          {name:'Análise',items:['Origem','Geolocalização','Perfil de tutor','Perfil demográfico']},
          {name:'Entrega',items:['Power BI','Direcionamento de campanha','Recomendação de conteúdo']}
        ]}
      ]
    },
    {
      id:'cersebrae',
      kind:'BI & Data · Redes Sociais · Educação',
      loc:'Belo Horizonte (MG)',
      niche:'Educação',
      title:'CER Sebrae',
      year:'2021-2024',
      tags:['tracking','bi'],
      short:'Dados de redes sociais cruzados com o comercial para achar o aluno real.',
      sub:'Análise de dados de redes sociais do CER Sebrae, cruzados com dados comerciais de matrícula, para entender quem é o público de verdade por trás do engajamento e orientar estratégia de conteúdo e captação de alunos.',
      nums:[
        {n:'6',l:'cursos analisados'},
        {n:'5',l:'canais de captação'},
        {n:'3<i>a</i>',l:'de operação'}
      ],
      chips:['Instagram Insights','Funil de matrícula','Power BI','+4'],
      metrics:[
        {n:'6',l:'cursos com leitura de público e conversão em matrícula'},
        {n:'5',l:'canais de captação comparados: Instagram, Facebook, WhatsApp, Google e indicação'},
        {n:'3<i>a</i>',l:'de acompanhamento contínuo do público'},
        {n:'2',l:'fontes cruzadas: redes sociais e base de matrículas'}
      ],
      stack:['Meta Business Suite','Instagram Insights','Google Forms','WhatsApp Business','Power BI','Funil de matrícula','Pesquisa de mercado','Excel'],
      challenge:'O CER investia em conteúdo e anúncio nas redes sociais para divulgar os cursos, mas quem curtia e comentava não era necessariamente quem se matriculava. Sem cruzar o dado social com o comercial, a decisão sobre conteúdo e campanha era no escuro: não dava para saber de onde vinha o aluno que de fato se matriculava, nem qual perfil de público sustentava as turmas cheias.',
      solutionIntro:'Estruturei a análise cruzando dado social e comercial para revelar o público real por trás do engajamento:',
      solution:[
        'Extração e tratamento de dados de Instagram e Facebook, com métricas de alcance, engajamento e origem do público',
        'Cruzamento com a base comercial de matrículas, ligando quem interagia nas redes a quem de fato se inscrevia num curso',
        'Análise de origem, revelando quais canais e campanhas traziam o aluno que efetivamente se matriculava',
        'Geolocalização do público, mapeando de quais bairros e regiões de Belo Horizonte vinha o interesse real',
        'Segmentação por tipo de aluno (novo, recorrente em outros cursos, por indicação) cruzada com o histórico de matrícula',
        'Leitura do perfil demográfico do público engajado frente ao perfil do aluno matriculado, expondo onde os dois divergiam',
        'Entrega de leitura consolidada em Power BI para orientar conteúdo, investimento em anúncio e grade de cursos'
      ],
      result:'O CER passou a enxergar a diferença entre quem engajava nas redes e quem de fato se matriculava, redirecionando conteúdo e investimento em anúncio para o público que realmente convertia em aluno. A leitura por geolocalização e tipo de aluno também ajudou a priorizar bairros, temas de curso e campanhas com retorno real de matrícula.',
      visuals:[
        {type:'flow',title:'Da rede social ao aluno matriculado',items:[
          {i:'📱',t:'Rede social',d:'Alcance, curtida e comentário'},
          {i:'🔗',t:'Cruzamento',d:'Ligação com a base de matrículas'},
          {i:'🎯',t:'Origem',d:'Canal que trouxe o aluno'},
          {i:'🧬',t:'Perfil real',d:'Quem de fato se matricula'},
          {i:'📊',t:'Estratégia',d:'Conteúdo e campanha por dado'}
        ]},
        {type:'istats',title:'Em números',items:[
          {n:'6',l:'cursos analisados'},
          {n:'5',l:'canais de captação'},
          {n:'3<i>a</i>',l:'de operação'},
          {n:'2',l:'fontes cruzadas'}
        ]},
        {type:'mods',title:'Dimensões de público analisadas',items:[
          {i:'🎯',t:'Origem',d:'Canal e campanha de procedência'},
          {i:'📍',t:'Geolocalização',d:'Bairro e região de Belo Horizonte'},
          {i:'🎓',t:'Tipo de aluno',d:'Novo, recorrente ou por indicação'},
          {i:'👥',t:'Dado demográfico',d:'Perfil do público engajado e do matriculado'}
        ]},
        {type:'mods',title:'O que é próprio da educação',items:[
          {i:'🎓',t:'Decisão racional',d:'Preço, carga horária e certificado pesam na escolha'},
          {i:'📅',t:'Sazonalidade',d:'Matrícula concentrada por época do ano'},
          {i:'🗣️',t:'Indicação',d:'Boca a boca entre ex-alunos pesa na captação'}
        ]},
        {type:'arch',title:'Camadas do trabalho analítico',items:[
          {name:'Coleta',items:['Instagram Insights','Meta Business Suite','Google Forms']},
          {name:'Tratamento',items:['Excel','Cruzamento de bases','Padronização de campos']},
          {name:'Análise',items:['Origem','Geolocalização','Tipo de aluno','Perfil demográfico']},
          {name:'Entrega',items:['Power BI','WhatsApp Business','Grade de cursos']}
        ]}
      ]
    },
    {
      id:'oralsim',
      kind:'BI & Data · Redes Sociais · Odontologia',
      loc:'Belo Horizonte (MG)',
      niche:'Odontologia',
      title:'Oral Sim',
      year:'2021-2024',
      tags:['tracking','bi'],
      short:'Dados e insights entregues ao time de marketing para orientar estratégia.',
      sub:'Análise de dados de redes sociais e de mercado de uma clínica odontológica em Belo Horizonte, municiando o time de marketing com informações, estratégias e insights para orientar conteúdo e campanha.',
      nums:[
        {n:'8',l:'relatórios por ano'},
        {n:'7',l:'formatos de conteúdo sugeridos'},
        {n:'1<i>a</i>',l:'de suporte contínuo'}
      ],
      chips:['SEMrush','Google Trends','Power BI','+4'],
      metrics:[
        {n:'8',l:'relatórios de insight entregues por ano ao time de marketing'},
        {n:'7',l:'formatos de conteúdo sugeridos: reels, stories, carrossel e outros'},
        {n:'1<i>a</i>',l:'de suporte analítico contínuo ao time de marketing'},
        {n:'100<i>%</i>',l:'das decisões de conteúdo e campanha respaldadas por dado'}
      ],
      stack:['Instagram Insights','Meta Business Suite','SEMrush','Google Trends','Power BI','Benchmark de concorrência','Canva','Excel'],
      challenge:'O time de marketing decidia conteúdo e campanha por intuição, sem um fluxo de dado que orientasse prioridade. Faltava alguém dedicado a transformar dado de redes sociais e de mercado em direção prática: o que postar, quando anunciar e qual público priorizar, em vez de seguir só o que "parecia" funcionar.',
      solutionIntro:'Atuei como ponte entre o dado e o marketing, entregando análise e direção de forma contínua:',
      solution:[
        'Acompanhamento periódico de métricas de redes sociais: alcance, engajamento e crescimento de seguidores',
        'Análise de concorrência e do mercado odontológico local, mapeando tendências e oportunidades de conteúdo',
        'Cruzamento do desempenho de campanhas com origem e conversão, indicando onde valia a pena investir',
        'Segmentação de público por perfil demográfico e comportamento, orientando linguagem e formato de conteúdo',
        'Relatórios periódicos com recomendação prática, não só número: o que funcionou, o que ajustar, o que testar',
        'Apoio direto ao time de marketing nas decisões de calendário editorial e investimento em anúncio'
      ],
      result:'O marketing passou a ter direção baseada em dado, não em achismo. Cada decisão de conteúdo e campanha passou a ser respaldada por análise de desempenho, concorrência e público, tornando o time mais assertivo com o mesmo orçamento.',
      visuals:[
        {type:'flow',title:'Do dado ao plano de marketing',items:[
          {i:'📱',t:'Coleta',d:'Redes sociais e mercado local'},
          {i:'🔍',t:'Análise',d:'Desempenho, público e concorrência'},
          {i:'💡',t:'Insight',d:'O que funciona e o que não'},
          {i:'📋',t:'Recomendação',d:'Direção prática de conteúdo'},
          {i:'🚀',t:'Marketing',d:'Execução orientada por dado'}
        ]},
        {type:'istats',title:'Em números',items:[
          {n:'8',l:'relatórios por ano'},
          {n:'7',l:'formatos de conteúdo'},
          {n:'1<i>a</i>',l:'de suporte contínuo'},
          {n:'100<i>%</i>',l:'orientado por dado'}
        ]},
        {type:'mods',title:'Frentes de análise entregues',items:[
          {i:'📱',t:'Redes sociais',d:'Alcance e engajamento'},
          {i:'🔎',t:'Concorrência',d:'Mercado odontológico local'},
          {i:'🎯',t:'Campanhas',d:'Origem e conversão'},
          {i:'📈',t:'Tendências',d:'Busca e sazonalidade no Google Trends'}
        ]},
        {type:'mods',title:'O que é próprio desse mercado',items:[
          {i:'🦷',t:'Confiança pesa',d:'Decisão passa por indicação e reputação'},
          {i:'📚',t:'Conteúdo educativo',d:'Dúvida sobre procedimento gera engajamento'},
          {i:'🔁',t:'Recorrência',d:'Manutenção e limpeza trazem retorno'}
        ]},
        {type:'arch',title:'Camadas do trabalho analítico',items:[
          {name:'Coleta',items:['Instagram Insights','Meta Business Suite','Google Trends']},
          {name:'Análise',items:['Desempenho de campanha','SEMrush','Benchmark de mercado']},
          {name:'Entrega',items:['Relatórios periódicos','Canva','Apoio à decisão do marketing']}
        ]}
      ]
    },
    {
      id:'brasilatacarejo',
      kind:'BI & Data · Atacarejo',
      loc:'Belo Horizonte (MG)',
      niche:'Supermercado',
      title:'Brasil Atacarejo',
      year:'2021-2024',
      tags:['ecommerce','tracking','bi'],
      short:'Tracking de atacarejo: comparação de preço e decisão de compra em volume.',
      sub:'Engenharia de tracking e dashboards para outra operação de atacarejo em Belo Horizonte, medindo o efeito da promoção e do encarte sobre a demanda, e a decisão de compra em volume entre consumidor final e pequeno comerciante.',
      nums:[
        {n:'40<i>+</i>',l:'eventos mapeados'},
        {n:'5',l:'fontes de dados'},
        {n:'3<i>a</i>',l:'de operação'}
      ],
      chips:['GTM','GA','SEMrush','SimilarWeb','+3'],
      metrics:[
        {n:'40<i>+</i>',l:'eventos mapeados do encarte à decisão de compra'},
        {n:'5',l:'fontes de dados unificadas numa base'},
        {n:'3<i>a</i>',l:'de operação contínua da medição'},
        {n:'2',l:'públicos segmentados: consumidor final e revendedor'}
      ],
      stack:['Google Tag Manager','Google Analytics','Search Console','SimilarWeb','SEMrush','Looker Studio','Power BI'],
      challenge:'Assim como em outras operações de atacarejo, o cliente pesquisa preço e encarte antes de decidir onde comprar, e boa parte da jornada termina na loja física, não no site. A operação atende dois públicos com comportamento distinto — quem compra para casa e quem compra para revender — e, sem separar essa leitura, promoção e sortimento eram decididos sem saber qual público de fato puxava o resultado.',
      solutionIntro:'Apliquei a mesma abordagem estruturada de medição de atacarejo, adaptada à operação:',
      solution:[
        'Plano de tagueamento cobrindo consulta de encarte, busca de produto e comparação de preço entre categorias',
        'Medição do efeito de campanhas promocionais sobre a demanda digital, ligando período de oferta a pico de busca',
        'Separação de comportamento entre consumidor final e pequeno comerciante, com volume e frequência de compra distintos',
        'Search Console e SEMrush para captar a demanda por categoria e produto em promoção',
        'SimilarWeb para posicionar a operação frente a outros atacarejos da região',
        'Dashboards em Looker Studio e Power BI cruzando promoção, categoria e público'
      ],
      result:'A operação passou a enxergar a promoção pela demanda que ela gera, não só pela venda registrada, e a diferenciar o público que compra para casa do que revende. Isso orientou sortimento e encarte com base em comportamento real, replicando o ganho já validado em outras operações de atacarejo.',
      visuals:[
        {type:'flow',title:'Do encarte à decisão de compra',items:[
          {i:'📰',t:'Encarte',d:'Promoção divulgada no digital'},
          {i:'🔎',t:'Busca',d:'Demanda por produto e preço'},
          {i:'⚖️',t:'Comparação',d:'Avaliação de preço e volume'},
          {i:'🛒',t:'Decisão',d:'Consumidor final ou revendedor'},
          {i:'📊',t:'Painel',d:'Promoção, público e categoria'}
        ]},
        {type:'istats',title:'Em números',items:[
          {n:'5',l:'ferramentas integradas'},
          {n:'2',l:'públicos medidos'},
          {n:'3<i>a</i>',l:'de atuação'},
          {n:'1',l:'leitura por perfil de comprador'}
        ]},
        {type:'mods',title:'Stack de medição',items:[
          {i:'🏷️',t:'GTM',d:'Tagueamento de encarte e busca'},
          {i:'📈',t:'Analytics',d:'Sessão, origem e comportamento'},
          {i:'🔍',t:'Search Console',d:'Demanda por produto em promoção'},
          {i:'🧭',t:'SEMrush',d:'Palavra-chave e concorrência'},
          {i:'🌐',t:'SimilarWeb',d:'Posição frente a outros atacarejos'},
          {i:'📊',t:'Looker Studio',d:'Acompanhamento de campanha'},
          {i:'📉',t:'Power BI',d:'Cruzamento de promoção e público'}
        ]},
        {type:'mods',title:'O que é próprio do atacarejo',items:[
          {i:'📦',t:'Volume',d:'Compra em quantidade, não unidade'},
          {i:'🏷️',t:'Preço',d:'Promoção como principal atrativo'},
          {i:'👥',t:'Público duplo',d:'Consumidor final e revendedor'},
          {i:'🏬',t:'Fecha na loja',d:'Digital decide, presencial converte'}
        ]},
        {type:'arch',title:'Camadas do trabalho analítico',items:[
          {name:'Coleta',items:['GTM','Google Analytics','Search Console']},
          {name:'Mercado',items:['SimilarWeb','SEMrush','Demanda por promoção']},
          {name:'Entrega',items:['Looker Studio','Power BI','Time comercial']}
        ]}
      ]
    },
    {
      id:'conquesttelecom',
      kind:'BI & Data · Redes Sociais · Internet & Telecom',
      loc:'Belo Horizonte (MG)',
      niche:'Telecomunicações',
      title:'Conquest Telecom',
      year:'2021-2024',
      tags:['tracking','bi'],
      short:'Dados de redes sociais cruzados com o comercial para achar o assinante real.',
      sub:'Análise de dados de redes sociais de uma provedora de internet em Belo Horizonte, cruzados com dados comerciais de assinatura, para entender quem é o público de verdade por trás do engajamento e orientar cobertura, plano e captação.',
      nums:[
        {n:'9',l:'regiões de cobertura'},
        {n:'10',l:'temas de reclamação'},
        {n:'18<i>m</i>',l:'de acompanhamento'}
      ],
      chips:['Reclame Aqui','Geomarketing','Power BI','+5'],
      metrics:[
        {n:'9',l:'regiões de cobertura cruzadas com engajamento e assinatura'},
        {n:'10',l:'temas de reclamação mapeados nas redes e no Reclame Aqui'},
        {n:'18<i>m</i>',l:'de acompanhamento contínuo do público'},
        {n:'2',l:'fontes cruzadas: redes sociais e base de assinantes'}
      ],
      stack:['Meta Business Suite','Instagram Insights','Reclame Aqui','Geomarketing','Power BI','CRM de assinantes','Excel','Análise de cobertura'],
      challenge:'A provedora investia em conteúdo e anúncio nas redes sociais, mas quem curtia e comentava não era necessariamente quem assinava o plano — e, num negócio em que a cobertura de rede limita onde é possível vender, engajamento fora da área atendida virava esforço perdido. Sem cruzar o dado social com o comercial e com a cobertura, a decisão sobre onde investir em captação e como responder à reclamação pública era no escuro.',
      solutionIntro:'Estruturei a análise cruzando dado social, comercial e de cobertura para revelar o assinante real por trás do engajamento:',
      solution:[
        'Extração e tratamento de dados de Instagram e Facebook, com métricas de alcance, engajamento e origem do público',
        'Cruzamento com a base comercial de assinantes, ligando quem interagia nas redes a quem de fato contratava um plano',
        'Geolocalização do público cruzada com o mapa de cobertura de rede, separando interesse real de engajamento fora de área',
        'Monitoramento de reclamação pública, incluindo Reclame Aqui, mapeando os temas que mais geravam insatisfação',
        'Segmentação por tipo de plano (residencial e empresarial) cruzada com o histórico de assinatura e cancelamento',
        'Leitura do perfil demográfico do público engajado frente ao perfil do assinante pagante, expondo onde os dois divergiam',
        'Entrega de leitura consolidada em Power BI para orientar cobertura, captação e resposta a reclamação'
      ],
      result:'A provedora passou a enxergar a diferença entre quem engajava nas redes e quem de fato assinava um plano, redirecionando investimento em captação para as regiões dentro da área de cobertura com maior potencial real. O mapeamento de reclamação também deu ao time uma pauta clara de prioridade técnica, em vez de reagir caso a caso.',
      visuals:[
        {type:'flow',title:'Da rede social ao assinante real',items:[
          {i:'📱',t:'Rede social',d:'Alcance, curtida e comentário'},
          {i:'🔗',t:'Cruzamento',d:'Ligação com comercial e cobertura'},
          {i:'📡',t:'Cobertura',d:'Área de rede atendida'},
          {i:'🧬',t:'Perfil real',d:'Quem de fato assina'},
          {i:'📊',t:'Estratégia',d:'Captação e resposta por dado'}
        ]},
        {type:'istats',title:'Em números',items:[
          {n:'9',l:'regiões de cobertura'},
          {n:'10',l:'temas de reclamação'},
          {n:'18<i>m</i>',l:'de acompanhamento'},
          {n:'2',l:'fontes cruzadas'}
        ]},
        {type:'mods',title:'Dimensões de público analisadas',items:[
          {i:'🎯',t:'Origem',d:'Canal e campanha de procedência'},
          {i:'📡',t:'Cobertura',d:'Área de rede atendida por região'},
          {i:'📶',t:'Tipo de plano',d:'Residencial ou empresarial'},
          {i:'📢',t:'Reclamação',d:'Temas mapeados nas redes e no Reclame Aqui'}
        ]},
        {type:'mods',title:'O que é próprio da telecom',items:[
          {i:'📡',t:'Cobertura limita venda',d:'Engajamento fora de área não converte'},
          {i:'📢',t:'Reclamação é pública',d:'Reclame Aqui pesa na decisão de assinar'},
          {i:'🔁',t:'Recorrência mensal',d:'Contrato e churn definem o resultado'}
        ]},
        {type:'arch',title:'Camadas do trabalho analítico',items:[
          {name:'Coleta',items:['Instagram Insights','Meta Business Suite','Reclame Aqui']},
          {name:'Análise',items:['Cobertura de rede','Tipo de plano','Perfil demográfico']},
          {name:'Entrega',items:['Power BI','Geomarketing','CRM de assinantes']}
        ]}
      ]
    },
    {
      id:'nexxer',
      kind:'BI & Data · Redes Sociais · Contabilidade',
      loc:'Belo Horizonte (MG)',
      niche:'Contabilidade',
      title:'Nexxer Contabilidade',
      year:'2021-2024',
      tags:['tracking','bi'],
      short:'Dados de redes sociais cruzados com o comercial para achar o cliente real.',
      sub:'Análise de dados de redes sociais de um escritório de contabilidade em Belo Horizonte, cruzados com dados comerciais de carteira de clientes, para entender quem é o público de verdade por trás do engajamento e orientar captação por segmento.',
      nums:[
        {n:'11',l:'segmentos empresariais'},
        {n:'13',l:'temas de dúvida fiscal'},
        {n:'30<i>m</i>',l:'de acompanhamento'}
      ],
      chips:['Calendário fiscal','Google Trends','Power BI','+5'],
      metrics:[
        {n:'11',l:'segmentos empresariais cruzados com engajamento e carteira'},
        {n:'13',l:'temas de dúvida fiscal mapeados nas redes sociais'},
        {n:'30<i>m</i>',l:'de acompanhamento contínuo do público'},
        {n:'2',l:'fontes cruzadas: redes sociais e carteira de clientes'}
      ],
      stack:['Meta Business Suite','Instagram Insights','Google Trends','Calendário fiscal','Power BI','CRM de clientes','Excel','Pesquisa de concorrência'],
      challenge:'O escritório investia em conteúdo educativo sobre imposto e abertura de empresa nas redes sociais, mas quem curtia e comentava não era necessariamente quem fechava contrato. Sem cruzar o dado social com a carteira de clientes, não dava para saber qual segmento de empresa o conteúdo de fato atraía, nem se o pico de dúvida em época de imposto virava cliente novo ou só engajamento passageiro.',
      solutionIntro:'Estruturei a análise cruzando dado social e comercial para revelar o público real por trás do engajamento:',
      solution:[
        'Extração e tratamento de dados de Instagram e Facebook, com métricas de alcance, engajamento e origem do público',
        'Cruzamento com a carteira de clientes do escritório, ligando quem interagia nas redes a quem de fato fechava contrato',
        'Segmentação por porte e regime tributário de empresa (MEI, ME, EPP), cruzada com o histórico de contratação',
        'Mapeamento de dúvidas fiscais mais buscadas, ligando calendário de obrigações (IRPF, abertura de empresa) a pico de engajamento',
        'Geolocalização do público, identificando de quais regiões de Belo Horizonte vinha o interesse real',
        'Análise de concorrência local, posicionando o escritório frente a outros contadores da região',
        'Entrega de leitura consolidada em Power BI para orientar conteúdo, calendário editorial e captação por segmento'
      ],
      result:'O escritório passou a enxergar qual segmento de empresa o conteúdo de fato convertia em cliente, e a planejar a pauta em torno do calendário fiscal com base em dado, não em achismo. Diferenciar pico de dúvida sazonal de interesse real em contratar orientou tanto o conteúdo quanto a priorização comercial.',
      visuals:[
        {type:'flow',title:'Da dúvida fiscal ao cliente real',items:[
          {i:'📱',t:'Conteúdo',d:'Dúvida fiscal gera engajamento'},
          {i:'🔗',t:'Cruzamento',d:'Ligação com a carteira de clientes'},
          {i:'🏢',t:'Segmento',d:'MEI, ME ou EPP'},
          {i:'🧬',t:'Perfil real',d:'Quem de fato contrata'},
          {i:'📊',t:'Estratégia',d:'Conteúdo e captação por dado'}
        ]},
        {type:'istats',title:'Em números',items:[
          {n:'11',l:'segmentos empresariais'},
          {n:'13',l:'temas de dúvida fiscal'},
          {n:'30<i>m</i>',l:'de acompanhamento'},
          {n:'2',l:'fontes cruzadas'}
        ]},
        {type:'mods',title:'Dimensões de público analisadas',items:[
          {i:'🎯',t:'Origem',d:'Canal e campanha de procedência'},
          {i:'🏢',t:'Segmento empresarial',d:'MEI, ME ou EPP'},
          {i:'📍',t:'Geolocalização',d:'Região de Belo Horizonte'},
          {i:'📅',t:'Calendário fiscal',d:'Dúvida sazonal por obrigação'}
        ]},
        {type:'mods',title:'O que é próprio da contabilidade',items:[
          {i:'🤝',t:'Confiança pesa',d:'Decisão passa por indicação e reputação'},
          {i:'📅',t:'Sazonalidade fiscal',d:'IRPF e abertura de empresa geram picos'},
          {i:'📚',t:'Conteúdo educativo',d:'Dúvida sobre imposto gera engajamento'}
        ]},
        {type:'arch',title:'Camadas do trabalho analítico',items:[
          {name:'Coleta',items:['Instagram Insights','Meta Business Suite','Google Trends']},
          {name:'Análise',items:['Segmento empresarial','Calendário fiscal','Concorrência local']},
          {name:'Entrega',items:['Power BI','CRM de clientes','Captação por segmento']}
        ]}
      ]
    }
  ];

/* Clientes atendidos que não têm case documentado (entram na contagem de empresas atendidas). */
window.EXTRA_CLIENTS = ['Promed'];
