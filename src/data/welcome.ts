/**
 * Welcome Modal configuration and content
 * Guia de Gestão do Trabalho e Educação Permanente no SUAS
 */

export const WELCOME_CONFIG = {
  localStorageKey: 'guia-gtep-welcome-seen',
  showDelayMs: 600,
}

export const WELCOME_CONTENT = {
  title: 'Guia de Gestão do Trabalho e Educação Permanente no SUAS',
  subtitle: 'SUAS / RJ — COOEPE / SEDSODH',
  description:
    'Este Guia orienta gestores e equipes técnicas municipais na estruturação e no desenvolvimento da Gestão do Trabalho e Educação Permanente (GTEP) no SUAS. Em 4 blocos, percorre os marcos legais, a institucionalização da área, os níveis de implementação, a Mesa de Negociação, o Núcleo de Educação Permanente e a construção do Plano de Educação Permanente. Inclui 3 vídeos, modelo de portaria e um checklist de autoavaliação.',
  teamLabel: 'Equipe Responsável',
  otherCadernosLabel: 'Outros guias da Gestão do SUAS',
  otherCadernosEmpty: 'Outros guias serão publicados em breve.',
  dontShowAgainLabel: 'Não mostrar novamente nesta sessão',
  ctaLabel: 'Iniciar leitura',
}

export const WELCOME_TEAM = [
  {
    unit: 'Coordenação de Gestão do Trabalho e Educação Permanente (COOEPE)',
    role: 'Conteúdo do Guia',
    responsible: 'Nathaly Sales (Coordenadora)',
    support: 'Mariane Souza, Jéssica Leite e Clécia Silva',
    email: 'educacaopermanente@sedsdh.rj.gov.br',
  },
  {
    unit: 'Coordenação de Vigilância Socioassistencial (COOVIG)',
    role: 'Guia Interativo',
    responsible: 'Junier Goulart (Assessor)',
    support: '',
    email: 'coordvigilanciasgs@sedsdh.rj.gov.br',
  },
]

export const WELCOME_CONTACT = {
  phone: '',
  email: 'educacaopermanente@sedsdh.rj.gov.br',
  address: 'Secretaria de Estado de Desenvolvimento Social e Direitos Humanos — Rio de Janeiro/RJ',
}

export const OTHER_CADERNOS = [
  {
    href: 'https://guia-vigilancia.sedsodh.org/',
    label: 'Guia de Implantação da Vigilância Socioassistencial',
    description: 'Roteiro para formalizar e estruturar a Vigilância Socioassistencial no município',
    accentClass: 'bg-institucional-blue',
  },
  {
    href: 'https://guia-diagnostico.sedsodh.org/',
    label: 'Guia de Diagnóstico Socioterritorial',
    description: 'Orientações para elaborar o diagnóstico socioterritorial',
    accentClass: 'bg-institucional-green',
  },
  {
    href: 'https://guia-prontuario.sedsodh.org/',
    label: 'Guia do Prontuário SUAS',
    description: 'Manual de uso do Prontuário Eletrônico do SUAS',
    accentClass: 'bg-institucional-green',
  },
  {
    href: 'https://hub-vigilancia.sedsodh.org/',
    label: 'Hub da Vigilância Socioassistencial',
    description: 'Central de informações, indicadores e dados da Vigilância Socioassistencial',
    accentClass: 'bg-institucional-blue',
  },
]
