export interface EspecialidadeFAQ {
  pergunta: string
  resposta: string
}

export interface Especialidade {
  slug: string
  nome: string
  descricao: string
  sintomas: string[]
  faq: EspecialidadeFAQ[]
  icon: string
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
          'A asma não tem cura, mas tem controle. Com tratamento correto, a maioria dos pacientes leva uma vida completamente normal.',
      },
      {
        pergunta: 'Criança com asma pode praticar esportes?',
        resposta:
          'Sim. Com a asma controlada, a prática de exercícios é incentivada. O Dr. Dimas avalia cada caso individualmente.',
      },
    ],
    icon: '🫁',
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
          'Sim. É a medida mais importante para retardar a progressão da doença. O Dr. Dimas oferece suporte completo para cessação do tabagismo.',
      },
      {
        pergunta: 'DPOC tem tratamento?',
        resposta:
          'Tem tratamento eficaz com broncodilatadores, reabilitação pulmonar e mudanças de estilo de vida que melhoram significativamente a qualidade de vida.',
      },
    ],
    icon: '💨',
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
          'Depende da causa. A pneumonia bacteriana não é diretamente contagiosa, mas os germes que a causam podem se espalhar. Vacinas ajudam na prevenção.',
      },
      {
        pergunta: 'Quanto tempo dura a recuperação?',
        resposta:
          'Geralmente de 1 a 3 semanas com tratamento correto, mas pode variar conforme a gravidade e a condição do paciente.',
      },
    ],
    icon: '🔬',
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
          'Existem medicamentos antifibróticos que retardam a progressão. O transplante pulmonar pode ser indicado em casos avançados.',
      },
    ],
    icon: '🫀',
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
          'Mova as pernas frequentemente, use meias de compressão, hidrate-se bem e converse com o Dr. Dimas sobre anticoagulantes se tiver fatores de risco.',
      },
    ],
    icon: '❤️',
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
        pergunta: 'O que é CPAP?',
        resposta:
          'É um aparelho que mantém as vias aéreas abertas durante o sono, eliminando as pausas respiratórias. O Dr. Dimas orienta a adaptação e calibração do equipamento.',
      },
    ],
    icon: '😴',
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
          'Sim. Rinite e asma estão frequentemente associadas. Tratar a rinite melhora significativamente o controle da asma.',
      },
    ],
    icon: '👃',
  },
]

export const ESPECIALIDADES_MAP = Object.fromEntries(
  especialidades.map((e) => [e.slug, e]),
) as Record<string, Especialidade>
