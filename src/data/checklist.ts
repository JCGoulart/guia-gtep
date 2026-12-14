import type { ChecklistItem } from '@/types'

export interface NivelImplementacao {
  nivel: number
  slug: string
  titulo: string
  descricao: string
  objetivos: string[]
  acoes: ChecklistItem[]
}

/**
 * Níveis de Implementação da GTEP.
 * As ações recomendadas alimentam o checklist de autoavaliação (uma chave de
 * localStorage por nível: `gtep-checklist-<slug>`).
 */
export const niveisImplementacao: NivelImplementacao[] = [
  {
    nivel: 1,
    slug: 'sem-gtep',
    titulo: 'Municípios sem GTEP',
    descricao:
      'Sem equipe voltada para as ações de Educação Permanente; com a atuação simultânea de diferentes servidores para a oferta de formações.',
    objetivos: [
      'Garantir o desenvolvimento de ações de Educação Permanente para os trabalhadores',
      'Construir uma cultura de educação permanente para os trabalhadores',
      'Formalizar a Gestão do Trabalho e Educação Permanente no município com a admissão/designação de servidor(es) para a área',
    ],
    acoes: [
      { id: 'n1-1', text: 'Fazer um diagnóstico a partir de dados dos trabalhadores e suas necessidades de formação' },
      { id: 'n1-2', text: 'Criar e implementar um plano de capacitação para o ano corrente' },
      { id: 'n1-3', text: 'Acordar rotinas para liberação de trabalhadores para capacitações' },
      { id: 'n1-4', text: 'Ofertar ações de capacitação com certificação' },
      {
        id: 'n1-5',
        text: 'Criar cronograma de ação e construir em conjunto com outros técnicos da Gestão do SUAS, PSB e PSE o Plano de Capacitação e Educação Permanente plurianual para os trabalhadores, com foco em cada percurso formativo de acordo com as necessidades de formação',
      },
      { id: 'n1-6', text: 'Monitoramento e avaliação dos resultados' },
      { id: 'n1-7', text: 'Divulgação/socialização das atividades' },
      { id: 'n1-8', text: 'Relatório das ações desenvolvidas' },
    ],
  },
  {
    nivel: 2,
    slug: 'basica',
    titulo: 'Municípios com a GTEP de forma básica',
    descricao:
      'Existe pelo menos uma pessoa, para município de pequeno porte, duas pessoas para município de médio/grande/metrópole, ainda que informalmente, que atuam planejando e ofertando ações formativas.',
    objetivos: [
      'Formalizar e regulamentar a equipe de Gestão do Trabalho e Educação Permanente do município',
      'Visibilizar as ações da equipe técnica para a gestão maior',
      'Ofertar ações de formação de maneira sistemática, com monitoramento e avaliação',
    ],
    acoes: [
      { id: 'n2-1', text: 'Elaboração, execução e monitoramento do Plano de Capacitação e Educação Permanente' },
      { id: 'n2-2', text: 'Normas e rotinas claras, pactuadas e aplicadas para liberação de trabalhadores para capacitações' },
      {
        id: 'n2-3',
        text: 'Parcerias formais com instituições de ensino para ações formativas (seminários, grupos de estudo, palestras, oferta de estágios, desenvolvimento de matrizes curriculares, oferta de curso)',
      },
      { id: 'n2-4', text: 'Divulgação/socialização das atividades' },
      { id: 'n2-5', text: 'Relatórios anuais e divulgações das ações desenvolvidas com dados e resultados' },
    ],
  },
  {
    nivel: 3,
    slug: 'intermediaria',
    titulo: 'Municípios com a GTEP de forma intermediária',
    descricao:
      'Equipe de duas a cinco pessoas, conforme necessidade do porte do município, de maneira formal na estrutura administrativa, que já implementa e monitora plano de educação permanente e capacitação.',
    objetivos: [
      'Criar espaços de debate entre instâncias da gestão, instituições de ensino superior e organizações da assistência social (Núcleos de Educação Permanente)',
      'Criar instância de diálogo e pactuação permanente entre o governo (gestores) e os representantes dos trabalhadores da assistência social para discutir as condições e estruturação do processo institucional de trabalho (Mesa de Negociação do SUAS)',
    ],
    acoes: [
      { id: 'n3-1', text: 'Instituir Núcleo de Educação Permanente municipal ou loco-regional, com participação representativa adequada' },
      { id: 'n3-2', text: 'Instituir Mesa de Negociação do SUAS, com participação representativa adequada' },
      {
        id: 'n3-3',
        text: 'Parcerias formais com instituições de ensino para ações formativas (seminários, grupos de estudo, palestras, oferta de estágios, desenvolvimento de matrizes curriculares, oferta de curso)',
      },
      { id: 'n3-4', text: 'Divulgação/socialização das atividades' },
      { id: 'n3-5', text: 'Relatórios anuais e divulgações das ações desenvolvidas com dados e resultados' },
    ],
  },
  {
    nivel: 4,
    slug: 'plena',
    titulo: 'Municípios com a GTEP de forma plena',
    descricao:
      'Equipe formal na estrutura administrativa, que já implementa e monitora plano de educação permanente e capacitação, com núcleo de educação permanente e mesa de negociação implementadas e em funcionamento.',
    objetivos: [
      'Criar espaços de debate entre instâncias da gestão, instituições de ensino superior e organizações da assistência social (Núcleos de Educação Permanente)',
      'Aperfeiçoamento e inovação nas ações da Gestão do Trabalho e Educação Permanente',
    ],
    acoes: [
      {
        id: 'n4-1',
        text: 'Elaboração junto ao núcleo de educação permanente de diagnósticos de necessidades de formação; matrizes pedagógicas; validação dos conteúdos para certificação; disseminação do conhecimento por meio de jornadas e seminários; monitoramento e avaliação das ações e do plano de educação permanente; observatórios de práticas profissionais',
      },
      { id: 'n4-2', text: 'Produção de materiais instrucionais, cadernos com artigos, relatos de experiência e memória de trabalho' },
      {
        id: 'n4-3',
        text: 'Oferta de supervisões técnicas (formações em serviço) para estruturação e adequação dos processos de trabalho, conforme demandas específicas, validadas (assédio moral, trabalho social com famílias e indivíduos, situações emergenciais…)',
      },
      {
        id: 'n4-4',
        text: 'Discutir e elaborar junto à mesa de negociação do SUAS os Planos de Carreira, Cargos e Salários (PCCS) e outras pautas relacionadas às condições de trabalho no sistema',
      },
    ],
  },
]
