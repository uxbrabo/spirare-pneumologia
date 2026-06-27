export interface EspecialidadeFAQ {
  pergunta: string
  resposta: string
}

export interface EspecialidadeArtigo {
  titulo: string
  resumo: string
  fonte: string
  url: string
  categoria: string
}

export interface Especialidade {
  slug: string
  nome: string
  descricao: string
  sintomas: string[]
  faq: EspecialidadeFAQ[]
  icon: string
  artigos: EspecialidadeArtigo[]
}

export const especialidades: Especialidade[] = [
  {
    slug: 'asma',
    nome: 'Asma',
    descricao:
      'A asma é uma doença inflamatória crônica das vias aéreas que causa episódios recorrentes de falta de ar, chiado no peito, aperto torácico e tosse. Com tratamento adequado, é possível ter qualidade de vida plena.',
    sintomas: [
      'Falta de ar frequente',
      'Chiado no peito (sibilância)',
      'Tosse seca, especialmente à noite',
      'Aperto ou pressão no peito',
      'Piora com exercícios, frio ou alérgenos',
    ],
    faq: [
      {
        pergunta: 'Asma tem cura?',
        resposta:
          'A asma não tem cura definitiva, mas tem excelente controle. Com o tratamento correto — que inclui medicamentos inalatórios, evitar gatilhos e acompanhamento regular — a grande maioria dos pacientes leva uma vida completamente normal, sem limitações nas atividades do dia a dia.',
      },
      {
        pergunta: 'Criança com asma pode praticar esportes?',
        resposta:
          'Sim, e é altamente recomendado. Com a asma bem controlada, a prática de exercícios físicos é benéfica e incentivada. Esportes como natação são frequentemente bem tolerados. O Dr. Dimas avalia cada caso individualmente e, quando necessário, orienta o uso de broncodilatador antes do exercício.',
      },
      {
        pergunta: 'Quais medicamentos são usados no tratamento da asma?',
        resposta:
          'O tratamento baseia-se em dois grupos: medicamentos de controle, usados diariamente para reduzir a inflamação (principalmente corticoides inalatórios e broncodilatadores de longa ação), e medicamentos de alívio, usados nas crises para abrir rapidamente as vias aéreas. O esquema é personalizado conforme a gravidade e o padrão de cada paciente.',
      },
      {
        pergunta: 'O que é um plano de ação para asma?',
        resposta:
          'É um documento personalizado elaborado pelo médico que orienta o paciente sobre como agir em diferentes situações: o que fazer quando os sintomas pioram, quando usar medicamentos de resgate, quando procurar pronto-socorro e quais sinais indicam uma crise grave. Ter esse plano reduz significativamente hospitalizações e emergências.',
      },
      {
        pergunta: 'Asma piora durante a gravidez?',
        resposta:
          'O comportamento da asma na gravidez varia: em cerca de um terço das gestantes melhora, em outro terço permanece igual e em outro terço pode piorar. O importante é que a asma não controlada representa riscos maiores para a mãe e o bebê do que os medicamentos utilizados. O acompanhamento especializado durante toda a gestação é fundamental.',
      },
      {
        pergunta: 'Quais são os principais gatilhos da asma que devo evitar?',
        resposta:
          'Os gatilhos mais comuns incluem ácaros de poeira doméstica, pelos e caspa de animais, fungos e mofo, fumaça de cigarro, poluição do ar, produtos de limpeza com forte odor, variações de temperatura e umidade, exercício físico sem preparo adequado e algumas infecções respiratórias virais. Identificar os seus gatilhos específicos com o apoio do médico é parte essencial do tratamento.',
      },
    ],
    artigos: [
      {
        titulo: 'Asma: entenda a doença e como controlá-la',
        resumo:
          'A asma afeta mais de 20 milhões de brasileiros. Conheça os gatilhos mais comuns, como frio, poeira e mofo, e estratégias práticas para manter a doença sob controle no dia a dia.',
        fonte: 'Hospital Israelita Albert Einstein',
        url: 'https://www.einstein.br/saude-bem-estar/respiratorio',
        categoria: 'Educação em saúde',
      },
      {
        titulo: 'Asma e exercício físico: o que você precisa saber',
        resumo:
          'Muitas pessoas evitam atividades físicas por medo de crises, mas o movimento é aliado da saúde respiratória. Veja como praticar esportes com segurança tendo asma.',
        fonte: 'SBPT — Sociedade Brasileira de Pneumologia',
        url: 'https://sbpt.org.br',
        categoria: 'Qualidade de vida',
      },
      {
        titulo: 'Qualidade do ar e saúde respiratória',
        resumo:
          'Poluição e variações climáticas intensificam os sintomas da asma. Entenda quais dias pedem mais cuidado e como monitorar o índice de qualidade do ar na sua cidade.',
        fonte: 'Ministério da Saúde',
        url: 'https://www.gov.br/saude/pt-br',
        categoria: 'Prevenção',
      },
    ],
    icon: '01',
  },
  {
    slug: 'dpoc',
    nome: 'DPOC',
    descricao:
      'A Doença Pulmonar Obstrutiva Crônica (DPOC) é uma condição progressiva que dificulta a respiração. Engloba bronquite crônica e enfisema, sendo frequentemente causada pelo tabagismo.',
    sintomas: [
      'Falta de ar progressiva',
      'Tosse crônica com catarro',
      'Chiado no peito',
      'Infecções respiratórias frequentes',
      'Fadiga e limitação ao esforço',
    ],
    faq: [
      {
        pergunta: 'Parar de fumar melhora o DPOC?',
        resposta:
          'Sim, e é a medida mais importante no tratamento da DPOC. Embora o dano já causado ao pulmão seja irreversível, parar de fumar retarda significativamente a progressão da doença, reduz as crises de piora e melhora a sobrevida. O Dr. Dimas oferece suporte completo para cessação do tabagismo, incluindo medicamentos e acompanhamento psicológico.',
      },
      {
        pergunta: 'DPOC tem tratamento?',
        resposta:
          'Tem tratamento eficaz, embora não tenha cura. O tratamento inclui broncodilatadores inalatórios (para abrir as vias aéreas), corticoides inalatórios nos casos mais graves, reabilitação pulmonar supervisionada, vacinas preventivas e, em casos avançados, oxigenioterapia domiciliar. O conjunto dessas medidas melhora significativamente a qualidade de vida.',
      },
      {
        pergunta: 'Como é feito o diagnóstico do DPOC?',
        resposta:
          'O diagnóstico é confirmado pela espirometria, um exame simples que mede a capacidade e o fluxo de ar dos pulmões. Além disso, o médico considera a história clínica — especialmente o histórico de tabagismo ou exposição à fumaça —, os sintomas e pode solicitar radiografia ou tomografia do tórax para avaliar a extensão do dano pulmonar.',
      },
      {
        pergunta: 'O que é uma exacerbação do DPOC e como reconhecê-la?',
        resposta:
          'Exacerbação é um episódio de piora aguda dos sintomas além da variação habitual do dia a dia, geralmente desencadeado por infecções respiratórias. Os sinais incluem aumento súbito da falta de ar, mudança na cor ou volume do catarro e piora do chiado. Exacerbações frequentes aceleram o declínio pulmonar e podem exigir internação — por isso devem ser tratadas rapidamente.',
      },
      {
        pergunta: 'Oxigenioterapia domiciliar: quando é indicada no DPOC?',
        resposta:
          'O oxigênio suplementar em casa é indicado quando o paciente apresenta hipoxemia crônica grave, ou seja, nível de oxigênio no sangue persistentemente baixo em repouso. Quando bem indicada e utilizada por pelo menos 15 horas por dia, a oxigenioterapia é a única intervenção além de parar de fumar que melhora a sobrevida de pacientes com DPOC avançado.',
      },
      {
        pergunta: 'O DPOC afeta apenas fumantes?',
        resposta:
          'Não. Embora o tabagismo seja responsável pela maioria dos casos, a DPOC também pode ser causada por exposição prolongada à fumaça de lenha (muito comum em ambientes rurais), poeiras industriais, agentes químicos no trabalho e poluição do ar. Uma parcela menor dos casos também tem origem genética, como a deficiência de alfa-1 antitripsina.',
      },
    ],
    artigos: [
      {
        titulo: 'DPOC: o que é e quem está em risco',
        resumo:
          'A DPOC é a quarta causa de morte no Brasil. Tabagismo, fumaça de lenha e poluição são os principais fatores. Saiba identificar os primeiros sinais antes que a doença avance.',
        fonte: 'Hospital Israelita Albert Einstein',
        url: 'https://www.einstein.br/saude-bem-estar/respiratorio',
        categoria: 'Educação em saúde',
      },
      {
        titulo: 'Reabilitação pulmonar: como recuperar fôlego',
        resumo:
          'Programas de exercícios supervisionados reduzem hospitalizações e melhoram a capacidade de atividades do dia a dia em pacientes com DPOC. Entenda como funciona.',
        fonte: 'SBPT — Sociedade Brasileira de Pneumologia',
        url: 'https://sbpt.org.br',
        categoria: 'Tratamento',
      },
      {
        titulo: 'Cessação do tabagismo: benefícios imediatos',
        resumo:
          'Em 20 minutos após parar de fumar, o organismo já começa a se recuperar. Conheça a linha do tempo dos benefícios e os recursos disponíveis para largar o cigarro.',
        fonte: 'Ministério da Saúde',
        url: 'https://www.gov.br/saude/pt-br',
        categoria: 'Prevenção',
      },
    ],
    icon: '02',
  },
  {
    slug: 'pneumonia',
    nome: 'Pneumonia',
    descricao:
      'A pneumonia é uma infecção nos pulmões que pode ser causada por bactérias, vírus ou fungos. O diagnóstico precoce e tratamento adequado são fundamentais para a recuperação.',
    sintomas: [
      'Febre alta com calafrios',
      'Tosse com catarro amarelado ou esverdeado',
      'Dor no peito ao respirar',
      'Falta de ar',
      'Cansaço intenso',
    ],
    faq: [
      {
        pergunta: 'Pneumonia é contagiosa?',
        resposta:
          'Depende da causa. A pneumonia bacteriana em si não é diretamente contagiosa, mas os agentes que a causam podem se espalhar por gotículas no ar. A pneumonia viral pode ser mais facilmente transmitida. De todo modo, boas práticas de higiene — lavar as mãos, evitar contato próximo com pessoas doentes — reduzem o risco de transmissão.',
      },
      {
        pergunta: 'Quanto tempo dura a recuperação?',
        resposta:
          'Com tratamento correto, a febre e os sintomas mais agudos costumam melhorar em 3 a 5 dias. A recuperação completa, no entanto, pode levar de 1 a 6 semanas, dependendo da gravidade da infecção, do agente causador e da condição geral do paciente. Fadiga persistente após a cura é comum e não deve ser ignorada.',
      },
      {
        pergunta: 'Qual a diferença entre pneumonia viral e bacteriana?',
        resposta:
          'A pneumonia bacteriana tende a ter início mais súbito, com febre alta, calafrios intensos e catarro purulento, e responde ao tratamento com antibióticos. A pneumonia viral tem início mais gradual, com sintomas semelhantes a um resfriado ou gripe evoluindo para comprometimento pulmonar, e não responde a antibióticos — o tratamento é de suporte. Algumas viroses, como a influenza e o SARS-CoV-2, podem causar pneumonias graves.',
      },
      {
        pergunta: 'Quando a pneumonia exige internação hospitalar?',
        resposta:
          'A maioria das pneumonias pode ser tratada em casa com antibióticos orais. A internação é indicada quando há sinais de gravidade: frequência respiratória muito elevada, saturação de oxigênio baixa, pressão arterial instável, confusão mental, idade avançada ou doenças crônicas associadas. O médico usa escalas padronizadas para avaliar o risco e definir o local de tratamento mais seguro.',
      },
      {
        pergunta: 'A vacinação protege contra pneumonia?',
        resposta:
          'Sim. A vacina pneumocócica protege contra os tipos mais comuns de bactéria causadora de pneumonia grave. Já a vacina contra a influenza previne uma das principais causas de pneumonia viral. Ambas são especialmente recomendadas para idosos acima de 60 anos, crianças pequenas, gestantes e pessoas com doenças crônicas como diabetes, cardiopatia ou doença pulmonar.',
      },
      {
        pergunta: 'Pneumonia pode deixar sequelas?',
        resposta:
          'Na maioria dos casos tratados adequadamente, os pulmões se recuperam completamente sem sequelas. Em casos de pneumonia grave, especialmente em pacientes idosos ou com doenças subjacentes, pode haver algum grau de fibrose residual ou redução da capacidade pulmonar. O acompanhamento pós-pneumonia com espirometria ajuda a avaliar se houve impacto funcional.',
      },
    ],
    artigos: [
      {
        titulo: 'Pneumonia: reconheça os sinais de alerta',
        resumo:
          'Febre alta, tosse produtiva e falta de ar que piora rapidamente são sinais de que é hora de buscar atendimento. Saiba quando a pneumonia exige internação e quando pode ser tratada em casa.',
        fonte: 'Hospital Israelita Albert Einstein',
        url: 'https://www.einstein.br/saude-bem-estar/respiratorio',
        categoria: 'Sinais de alerta',
      },
      {
        titulo: 'Vacinas contra pneumonia: quem deve tomar',
        resumo:
          'Idosos, crianças e pessoas com doenças crônicas têm indicação específica de vacinação. Entenda o calendário recomendado e a importância da pneumocócica e da influenza.',
        fonte: 'Ministério da Saúde',
        url: 'https://www.gov.br/saude/pt-br',
        categoria: 'Prevenção',
      },
      {
        titulo: 'Recuperação da pneumonia: o que esperar',
        resumo:
          'A fadiga pode persistir por semanas mesmo após a cura da infecção. Conheça dicas de alimentação, repouso e atividade física que aceleram a recuperação do sistema respiratório.',
        fonte: 'SBPT — Sociedade Brasileira de Pneumologia',
        url: 'https://sbpt.org.br',
        categoria: 'Recuperação',
      },
    ],
    icon: '03',
  },
  {
    slug: 'fibrose-pulmonar',
    nome: 'Fibrose Pulmonar',
    descricao:
      'A fibrose pulmonar é uma doença em que o tecido dos pulmões fica cicatrizado e endurecido, dificultando a passagem de oxigênio para o sangue. O diagnóstico precoce é essencial.',
    sintomas: [
      'Falta de ar gradual e progressiva',
      'Tosse seca persistente',
      'Fadiga',
      'Perda de peso involuntária',
      'Dedos em baqueta de tambor (em casos avançados)',
    ],
    faq: [
      {
        pergunta: 'Fibrose pulmonar tem tratamento?',
        resposta:
          'Existem medicamentos antifibróticos aprovados, como o nintedanibe e a pirfenidona, que retardam de forma significativa a progressão da doença e reduzem o número de exacerbações agudas. Em casos selecionados de fibrose avançada, o transplante pulmonar pode ser indicado. O tratamento deve ser iniciado o quanto antes para preservar ao máximo a função pulmonar.',
      },
      {
        pergunta: 'Como é feito o diagnóstico da fibrose pulmonar?',
        resposta:
          'O diagnóstico combina história clínica, tomografia computadorizada de alta resolução do tórax (TCAR) — que mostra o padrão característico de alteração do tecido pulmonar — e, em alguns casos, biópsia pulmonar cirúrgica. Exames de função pulmonar (espirometria e difusão) completam a avaliação da gravidade e ajudam no acompanhamento ao longo do tempo.',
      },
      {
        pergunta: 'A fibrose pulmonar é hereditária?',
        resposta:
          'A forma mais comum, a fibrose pulmonar idiopática (FPI), geralmente não é hereditária, mas existem formas familiares da doença em que mutações genéticas específicas aumentam o risco em parentes de primeiro grau. Quando há histórico familiar de fibrose pulmonar, a investigação genética pode ser recomendada pelo médico especialista.',
      },
      {
        pergunta: 'Quais fatores podem desencadear ou agravar a fibrose pulmonar?',
        resposta:
          'Tabagismo, exposição a poeiras minerais (como sílica e amianto), aves e seus excrementos, determinados medicamentos (como amiodarona e metotrexato) e doenças autoimunes podem causar ou agravar a fibrose pulmonar. Identificar e eliminar a causa, quando possível, é parte essencial do tratamento.',
      },
      {
        pergunta: 'Quando a oxigenioterapia é necessária na fibrose pulmonar?',
        resposta:
          'O oxigênio suplementar é indicado quando os níveis de saturação caem abaixo de valores seguros — em repouso, durante o exercício ou o sono. Além de aliviar a falta de ar e melhorar a capacidade de realizar atividades, a oxigenioterapia corretamente indicada contribui para a qualidade de vida e pode reduzir a sobrecarga sobre o coração.',
      },
      {
        pergunta: 'Qual é o prognóstico da fibrose pulmonar idiopática?',
        resposta:
          'O prognóstico varia consideravelmente de pessoa para pessoa. Alguns pacientes apresentam progressão lenta e mantêm qualidade de vida razoável por muitos anos; outros têm declínio mais rápido. O diagnóstico precoce e o início imediato do tratamento antifibrótico são os fatores que mais influenciam positivamente o curso da doença. Por isso, não se deve adiar a busca por um especialista diante dos primeiros sintomas.',
      },
    ],
    artigos: [
      {
        titulo: 'Fibrose pulmonar idiopática: o que o paciente precisa saber',
        resumo:
          'A FPI é uma das formas mais graves de fibrose pulmonar e seu diagnóstico pode ser desafiador. Entenda os exames necessários e os critérios diagnósticos atuais.',
        fonte: 'Hospital Israelita Albert Einstein',
        url: 'https://www.einstein.br/saude-bem-estar/respiratorio',
        categoria: 'Diagnóstico',
      },
      {
        titulo: 'Medicamentos antifibróticos: como funcionam',
        resumo:
          'Nintedanibe e pirfenidona são os principais tratamentos disponíveis no Brasil. Saiba como eles retardam a progressão da doença e o que esperar durante o uso.',
        fonte: 'SBPT — Sociedade Brasileira de Pneumologia',
        url: 'https://sbpt.org.br',
        categoria: 'Tratamento',
      },
      {
        titulo: 'Transplante pulmonar: quando é indicado',
        resumo:
          'Para pacientes com fibrose pulmonar avançada, o transplante pode ser a melhor opção. Conheça os critérios de elegibilidade e os resultados esperados.',
        fonte: 'Hospital das Clínicas — FMUSP',
        url: 'https://www.hc.fm.usp.br',
        categoria: 'Tratamento avançado',
      },
    ],
    icon: '04',
  },
  {
    slug: 'trombose-embolia-pulmonar',
    nome: 'Trombose e Embolia Pulmonar',
    descricao:
      'A embolia pulmonar ocorre quando um coágulo bloqueia uma artéria nos pulmões. É uma condição grave que requer atenção médica imediata e tratamento especializado.',
    sintomas: [
      'Falta de ar súbita',
      'Dor no peito',
      'Tosse, às vezes com sangue',
      'Batimento cardíaco acelerado',
      'Desmaio ou tontura',
    ],
    faq: [
      {
        pergunta: 'Como prevenir a trombose em viagens longas?',
        resposta:
          'Em viagens aéreas ou terrestres com mais de 4 horas de duração, movimente as pernas regularmente, levante-se quando possível, hidrate-se bem e evite álcool. Meias de compressão elástica são recomendadas para pessoas com fatores de risco. Pacientes com histórico de trombose ou coagulopatia devem conversar com o Dr. Dimas antes de viajar, pois anticoagulantes preventivos podem ser indicados.',
      },
      {
        pergunta: 'Como é tratada a embolia pulmonar?',
        resposta:
          'O tratamento padrão é a anticoagulação, que impede o crescimento do coágulo e previne novos eventos enquanto o organismo reabsorve gradualmente o trombo. Em casos graves com instabilidade hemodinâmica, pode ser necessária a trombólise — administração de medicamentos para dissolver rapidamente o coágulo — ou procedimentos de intervenção. A hospitalização é frequentemente necessária no início do tratamento.',
      },
      {
        pergunta: 'Quem tem maior risco de desenvolver trombose?',
        resposta:
          'Os principais fatores de risco incluem cirurgias recentes (especialmente ortopédicas e abdominais), imobilização prolongada, câncer em atividade, gravidez e puerpério, uso de anticoncepcionais hormonais, obesidade, histórico pessoal ou familiar de trombose e trombofilias hereditárias. Conhecer seus fatores de risco é o primeiro passo para a prevenção.',
      },
      {
        pergunta: 'Preciso tomar anticoagulantes para sempre após uma embolia?',
        resposta:
          'A duração do tratamento depende da causa e do risco de recorrência. Embolias provocadas por fatores temporários (como cirurgia) geralmente exigem anticoagulação por 3 a 6 meses. Já embolias sem causa identificada, associadas a trombofilia ou câncer, frequentemente requerem tratamento por tempo indefinido. O médico avalia individualmente o balanço entre risco de recorrência e risco de sangramento.',
      },
      {
        pergunta: 'A embolia pulmonar pode causar sequelas permanentes?',
        resposta:
          'A maioria dos pacientes tratados adequadamente se recupera sem sequelas graves. No entanto, uma pequena parcela pode desenvolver hipertensão pulmonar tromboembólica crônica (HPTEC), condição em que coágulos não se dissolvem completamente e causam aumento persistente da pressão nas artérias pulmonares. Por isso, o acompanhamento cardiológico e pneumológico após uma embolia é fundamental.',
      },
      {
        pergunta: 'Como é feito o diagnóstico de embolia pulmonar?',
        resposta:
          'O diagnóstico é feito por angiotomografia computadorizada das artérias pulmonares, o exame mais preciso e de acesso rápido nas emergências. Outros exames utilizados incluem a cintilografia pulmonar ventilação-perfusão, o ecocardiograma — para avaliar a repercussão no coração — e exames laboratoriais como o D-dímero, útil para excluir a doença em casos com baixa probabilidade clínica.',
      },
    ],
    artigos: [
      {
        titulo: 'Embolia pulmonar: reconheça os sinais de emergência',
        resumo:
          'Falta de ar súbita e dor no peito podem indicar uma embolia pulmonar. Saiba quais são os fatores de risco, quando é uma emergência e como o diagnóstico é feito.',
        fonte: 'Hospital Israelita Albert Einstein',
        url: 'https://www.einstein.br/saude-bem-estar/cardiaco',
        categoria: 'Emergência',
      },
      {
        titulo: 'Trombose venosa profunda: como prevenir',
        resumo:
          'Imobilidade prolongada, cirurgias e alterações de coagulação aumentam o risco de TVP. Conheça as medidas preventivas, incluindo meias de compressão e anticoagulação profilática.',
        fonte: 'Sociedade Brasileira de Angiologia',
        url: 'https://www.sbacv.org.br',
        categoria: 'Prevenção',
      },
      {
        titulo: 'Anticoagulantes: guia completo para o paciente',
        resumo:
          'Warfarina, rivaroxabana, apixabana: entenda as diferenças entre os anticoagulantes disponíveis, a importância do controle de INR e os cuidados com alimentação.',
        fonte: 'SBPT — Sociedade Brasileira de Pneumologia',
        url: 'https://sbpt.org.br',
        categoria: 'Tratamento',
      },
    ],
    icon: '05',
  },
  {
    slug: 'disturbios-do-sono',
    nome: 'Distúrbios do Sono',
    descricao:
      'A apneia do sono e outros distúrbios respiratórios noturnos afetam a qualidade do sono e a saúde cardiovascular. O diagnóstico é feito com polissonografia e o tratamento é altamente eficaz.',
    sintomas: [
      'Ronco alto e frequente',
      'Pausas na respiração durante o sono',
      'Sonolência excessiva durante o dia',
      'Acordar com dor de cabeça',
      'Dificuldade de concentração',
    ],
    faq: [
      {
        pergunta: 'O que é CPAP e como funciona?',
        resposta:
          'O CPAP (pressão positiva contínua nas vias aéreas) é um aparelho que gera um fluxo contínuo de ar através de uma máscara nasal ou facial, mantendo as vias aéreas abertas durante o sono e eliminando as pausas respiratórias. É o tratamento mais eficaz para apneia obstrutiva moderada e grave. O Dr. Dimas orienta a escolha da máscara ideal, a pressão correta e o período de adaptação.',
      },
      {
        pergunta: 'Como é feita a polissonografia?',
        resposta:
          'A polissonografia é o exame padrão-ouro para o diagnóstico dos distúrbios do sono. O paciente dorme em uma clínica do sono enquanto sensores monitoram continuamente o fluxo de ar, os movimentos respiratórios, a saturação de oxigênio, o eletroencefalograma, a atividade muscular e o ritmo cardíaco. Atualmente, existe também a opção de polissonografia domiciliar, mais simples e igualmente eficaz para casos selecionados.',
      },
      {
        pergunta: 'Existem alternativas ao CPAP?',
        resposta:
          'Sim. Para casos leves a moderados, o aparelho intraoral (tipo placa dentária) pode ser eficaz ao avançar a mandíbula e abrir as vias aéreas. Cirurgias nasais ou faríngeas são indicadas em situações específicas. A perda de peso é fundamental em pacientes obesos, pois pode reduzir ou até eliminar a apneia. O melhor tratamento é determinado após avaliação individual completa.',
      },
      {
        pergunta: 'A apneia do sono tem relação com obesidade?',
        resposta:
          'Sim, a obesidade é o principal fator de risco modificável para a apneia obstrutiva. O excesso de gordura na região do pescoço e da garganta comprime as vias aéreas durante o sono. A perda de 10% do peso corporal pode reduzir a gravidade da apneia em até 30%. No entanto, pessoas com peso normal também podem ter apneia, frequentemente por questões anatômicas.',
      },
      {
        pergunta: 'Crianças podem ter apneia do sono?',
        resposta:
          'Sim. Na faixa pediátrica, a apneia é frequentemente causada pelo aumento das amígdalas e adenoides. Os sintomas diferem dos adultos: em vez de sonolência diurna, as crianças podem apresentar hiperatividade, dificuldade de aprendizado, enurese noturna e alterações de comportamento. O tratamento principal costuma ser a adenotonsilectomia, com excelentes resultados.',
      },
      {
        pergunta: 'Quais problemas de saúde a apneia não tratada pode causar?',
        resposta:
          'A apneia do sono não tratada está fortemente associada ao desenvolvimento de hipertensão arterial resistente, arritmias cardíacas, infarto do miocárdio, acidente vascular cerebral (AVC), diabetes tipo 2 e depressão. Além disso, a sonolência diurna excessiva aumenta significativamente o risco de acidentes de trânsito e de trabalho. O tratamento adequado reduz todos esses riscos.',
      },
    ],
    artigos: [
      {
        titulo: 'Apneia do sono: muito além do ronco',
        resumo:
          'A apneia obstrutiva do sono está associada a hipertensão, diabetes e risco cardíaco aumentado. Entenda como a polissonografia faz o diagnóstico e por que o tratamento é urgente.',
        fonte: 'Hospital Israelita Albert Einstein',
        url: 'https://www.einstein.br/saude-bem-estar/neurologico',
        categoria: 'Diagnóstico',
      },
      {
        titulo: 'CPAP: guia de adaptação para novos usuários',
        resumo:
          'Muitos pacientes abandonam o CPAP nas primeiras semanas por desconforto. Saiba como escolher a máscara certa, ajustar a pressão e criar uma rotina que torne o uso natural.',
        fonte: 'SBPT — Sociedade Brasileira de Pneumologia',
        url: 'https://sbpt.org.br',
        categoria: 'Tratamento',
      },
      {
        titulo: 'Sono e saúde do coração: a conexão vital',
        resumo:
          'Dormir menos de 6 horas por noite eleva o risco de infarto e AVC. Entenda como os distúrbios do sono afetam a pressão arterial, o ritmo cardíaco e o metabolismo.',
        fonte: 'Hospital Israelita Albert Einstein',
        url: 'https://www.einstein.br/saude-bem-estar/cardiaco',
        categoria: 'Pesquisa',
      },
    ],
    icon: '06',
  },
  {
    slug: 'rinite-sinusite',
    nome: 'Rinite e Sinusite',
    descricao:
      'Rinite e sinusite são inflamações das vias aéreas superiores que afetam diretamente a qualidade de vida e podem agravar doenças pulmonares. Tratamento integrado é fundamental.',
    sintomas: [
      'Espirros frequentes',
      'Coriza ou obstrução nasal',
      'Coceira no nariz e olhos',
      'Dor ou pressão facial',
      'Tosse noturna',
    ],
    faq: [
      {
        pergunta: 'Rinite alérgica piora a asma?',
        resposta:
          'Sim, e essa relação é amplamente reconhecida pela medicina. Rinite e asma são manifestações de uma mesma inflamação alérgica que afeta toda a via aérea — o que os especialistas chamam de "via aérea única". Tratar adequadamente a rinite melhora significativamente o controle da asma, reduz o número de crises e diminui a necessidade de medicamentos para os pulmões.',
      },
      {
        pergunta: 'Qual é a diferença entre rinite e sinusite?',
        resposta:
          'A rinite é a inflamação da mucosa do nariz, com sintomas como coriza, obstrução, espirros e coceira. A sinusite ocorre quando a inflamação se estende aos seios paranasais — cavidades ósseas ao redor do nariz —, causando dor e pressão facial, cefaleia e secreção espessa. Com frequência, as duas condições coexistem, sendo chamadas de rinossinusite.',
      },
      {
        pergunta: 'Existe vacina ou imunoterapia para rinite alérgica?',
        resposta:
          'A imunoterapia alérgica — popularmente chamada de "vacina de alergia" — é o único tratamento capaz de modificar a evolução natural da doença. Consiste na exposição gradual ao alérgeno causador da rinite, seja por injeções subcutâneas ou gotas/comprimidos sublinguais, com o objetivo de dessensibilizar o sistema imunológico. Os benefícios costumam durar anos após o término do tratamento.',
      },
      {
        pergunta: 'A lavagem nasal com soro realmente ajuda?',
        resposta:
          'Sim. A irrigação nasal com solução salina isotônica ou hipertônica é uma medida comprovada e segura que ajuda a remover alérgenos, secreções e crostas das vias nasais, reduz a inflamação e melhora os sintomas de rinite e sinusite. Pode ser realizada diariamente e complementa o tratamento medicamentoso, reduzindo a necessidade de sprays nasais.',
      },
      {
        pergunta: 'Sinusite crônica sempre precisa de cirurgia?',
        resposta:
          'Não. A maioria dos casos de sinusite crônica responde bem ao tratamento clínico com corticoides nasais, irrigação salina e, quando necessário, antibioticoterapia ou antifúngicos. A cirurgia endoscópica funcional dos seios paranasais (FESS) é reservada para casos que não respondem ao tratamento clínico adequado, especialmente quando há presença de pólipos nasais ou alterações anatômicas significativas.',
      },
      {
        pergunta: 'Como identificar e evitar os gatilhos da rinite alérgica?',
        resposta:
          'Os alérgenos mais comuns são os ácaros da poeira doméstica, pelos e caspa de animais domésticos, fungos, pólen e baratas. Testes alérgicos cutâneos ou no sangue identificam quais causam reação em cada pessoa. Após a identificação, medidas de controle ambiental — como capas antiácaros em travesseiros e colchões, evitar tapetes e bichos de pelúcia nos quartos — reduzem significativamente os sintomas.',
      },
    ],
    artigos: [
      {
        titulo: 'Rinite alérgica: gatilhos e como controlá-los',
        resumo:
          'Ácaros, pelos de animais, pólen e mofo são os principais desencadeadores. Aprenda a identificar seus gatilhos específicos e a reduzir a exposição no ambiente doméstico.',
        fonte: 'Hospital Israelita Albert Einstein',
        url: 'https://www.einstein.br/saude-bem-estar/alergias',
        categoria: 'Prevenção',
      },
      {
        titulo: 'Via aérea única: rinite, sinusite e asma juntas',
        resumo:
          'O conceito de "via aérea única" reconhece que nariz e pulmões fazem parte do mesmo sistema. Tratar a rinite adequadamente pode reduzir as crises de asma.',
        fonte: 'SBPT — Sociedade Brasileira de Pneumologia',
        url: 'https://sbpt.org.br',
        categoria: 'Educação em saúde',
      },
      {
        titulo: 'Sinusite crônica: quando o tratamento clínico não é suficiente',
        resumo:
          'A maioria dos casos responde bem a corticoides nasais e lavagem salina. Em casos de sinusite crônica com pólipos ou refratária, a cirurgia endoscópica pode ser indicada.',
        fonte: 'Conselho Federal de Medicina',
        url: 'https://portal.cfm.org.br',
        categoria: 'Tratamento',
      },
    ],
    icon: '07',
  },
]

export const ESPECIALIDADES_MAP = Object.fromEntries(
  especialidades.map((e) => [e.slug, e]),
) as Record<string, Especialidade>
