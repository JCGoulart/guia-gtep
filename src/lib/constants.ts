export const INSTITUTIONAL_COLORS = {
  blue: '#004b87',
  lightBlue: '#e6f0fa',
  green: '#009b3a',
  lightGreen: '#e6f5ea',
  dark: '#1e293b',
  gray: '#f8fafc',
}

export const BLOCK_ACCENTS = {
  gestao: { border: 'border-block-gestao', light: 'bg-block-gestao-light', color: 'text-block-gestao-text', hex: '#004b87', label: 'azul', badgeBg: 'bg-block-gestao-light', badgeText: 'text-block-gestao-text', badgeBorder: 'border-block-gestao/30', lineGradient: 'from-institucional-blue to-blue-300', iconBg: 'bg-institucional-blue', iconBgDark: 'dark:bg-blue-800' },
  planejamento: { border: 'border-block-planejamento', light: 'bg-block-planejamento-light', color: 'text-block-planejamento-text', hex: '#009b3a', label: 'verde', badgeBg: 'bg-block-planejamento-light', badgeText: 'text-block-planejamento-text', badgeBorder: 'border-block-planejamento/30', lineGradient: 'from-institucional-green to-green-300', iconBg: 'bg-institucional-green', iconBgDark: 'dark:bg-green-800' },
  reprogramacao: { border: 'border-block-reprogramacao', light: 'bg-block-reprogramacao-light', color: 'text-block-reprogramacao-text', hex: '#0891b2', label: 'ciano', badgeBg: 'bg-block-reprogramacao-light', badgeText: 'text-block-reprogramacao-text', badgeBorder: 'border-block-reprogramacao/30', lineGradient: 'from-cyan-500 to-cyan-300', iconBg: 'bg-cyan-500', iconBgDark: 'dark:bg-cyan-700' },
  controle: { border: 'border-block-controle', light: 'bg-block-controle-light', color: 'text-block-controle-text', hex: '#be185d', label: 'rosa', badgeBg: 'bg-block-controle-light', badgeText: 'text-block-controle-text', badgeBorder: 'border-block-controle/30', lineGradient: 'from-pink-500 to-pink-300', iconBg: 'bg-pink-500', iconBgDark: 'dark:bg-pink-700' },
}

export const BLOCKS = [
  {
    id: 'bloco-1',
    title: 'Bloco 1 - Fundamentos',
    accent: 'gestao',
    items: [
      { id: 'introducao', title: 'Introdução' },
      { id: 'o-que-e-ep', title: 'O que é Educação Permanente' },
      { id: 'marcos-legais', title: 'Marcos Legais' },
    ],
  },
  {
    id: 'bloco-2',
    title: 'Bloco 2 - Estruturação',
    accent: 'planejamento',
    items: [
      { id: 'estruturar-gtep', title: 'Como Estruturar a GTEP' },
      { id: 'modelo-normativa', title: 'Modelo de Normativa' },
      { id: 'niveis-implementacao', title: 'Níveis de Implementação' },
    ],
  },
  {
    id: 'bloco-3',
    title: 'Bloco 3 - Arranjos Participativos',
    accent: 'reprogramacao',
    items: [
      { id: 'mesa-negociacao', title: 'Mesa de Negociação' },
      { id: 'nucleo-ep', title: 'Núcleo de Educação Permanente' },
    ],
  },
  {
    id: 'bloco-4',
    title: 'Bloco 4 - Educação Permanente na Prática',
    accent: 'controle',
    items: [
      { id: 'planejamento-ep', title: 'Planejamento da EP' },
      { id: 'tipos-capacitacao', title: 'Capacitação e Formação' },
      { id: 'plano-ep', title: 'Plano de Educação Permanente' },
    ],
  },
]

export const INTRO_SECTIONS = [
  { id: 'capa', title: 'Capa' },
  { id: 'expediente', title: 'Expediente' },
  { id: 'sumario', title: 'Sumário' },
  { id: 'apresentacao', title: 'Apresentação' },
]

export const FINAL_SECTIONS = [
  { id: 'consideracoes', title: 'Considerações Finais' },
  { id: 'faq', title: 'Perguntas Frequentes' },
  { id: 'contatos', title: 'Contatos' },
  { id: 'contra-capa', title: 'Contra-Capa' },
]
