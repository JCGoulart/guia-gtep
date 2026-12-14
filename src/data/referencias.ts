import type { DocLink } from '@/components/astro/content/DocLinks.astro'

const drive = (id: string) => `https://drive.google.com/file/d/${id}/view`

export const marcosLegaisLinks: DocLink[] = [
  { title: 'LOAS (1993)', description: 'Lei nº 8.742/1993, alterada pela Lei nº 12.435/2011', href: drive('1zL2bfjwb3Dc0tBxWJ7vFE8ULtVyFOWyF') },
  { title: 'NOB-RH/SUAS (2006)', description: 'Norma Operacional Básica de Recursos Humanos do SUAS', href: drive('1_XFIOmerZYCkbSREDxXQWucTig7otZaH') },
  { title: 'NOB/SUAS (2012)', description: 'Norma Operacional Básica do SUAS', href: 'https://drive.google.com/drive/folders/1sA-P2ZnKV14NeI0uWaAvtFCUxKkgtXxk' },
  { title: 'PNEP/SUAS (2013)', description: 'Política Nacional de Educação Permanente do SUAS', href: drive('1D8HBtFY3otRtQJQ3kSwssxjWUgfM9NIn') },
]

export const modelosNormativaLinks: DocLink[] = [
  {
    title: 'Portaria nº 317, de 20 de agosto de 2020',
    description: 'Instituição da área de Gestão do Trabalho e Educação Permanente da Secretaria de Estado de Desenvolvimento Social de Goiás.',
    href: 'https://goias.gov.br/social/wp-content/uploads/sites/24/2024/07/10-Portaria_317_2020_Instituicao-da-COGTEP.pdf',
  },
  {
    title: 'Decreto nº 24.447, de 3 de janeiro de 2025',
    description: 'Dispõe sobre as diretrizes e normativas para as Qualificações Profissionais no âmbito do SUAS no Município de Ponta Grossa.',
    href: 'https://redeassocialpg.wordpress.com/wp-content/uploads/2025/01/decreto-qualificacoes-no-suas.pdf',
  },
]

export const modelosMesaLinks: DocLink[] = [
  {
    title: 'Resolução Conjunta CNAS/MDS nº 4, de 4 de dezembro de 2023',
    description: 'Institui a Mesa Nacional de Negociação Permanente do Sistema Único de Assistência Social (MNNP-SUAS).',
    href: drive('1gJ5Q9pCPuCFO_1v7e4Un5yIskfnajoZX'),
  },
  {
    title: 'Lei nº 15.197, de 4 de julho de 2024',
    description: 'Institui a Mesa de Negociação e Gestão do Trabalho do SUAS (Ponta Grossa/PR).',
    href: drive('15urv4dyNU88jmyIlTjakQs0IdDfTEgro'),
  },
  {
    title: 'Decreto nº 25.480, de 22 de julho de 2025',
    description: 'Regimento Interno da Mesa Municipal de Ponta Grossa/PR.',
    href: drive('1IRHidmU7kjy99VIQbv9pKmuc7OG0wk84'),
  },
]

export const modelosNucleoLinks: DocLink[] = [
  {
    title: 'Resolução nº 854, de 28 de junho de 2024',
    description: 'Institui o Núcleo Estadual de Educação Permanente do SUAS (NUEEP/SUAS).',
    href: drive('1cDzhybN7YEnM-tRc6nHUwPc51hPqDo6k'),
  },
  {
    title: 'Resolução nº 955, de 28 de maio de 2025',
    description: 'Indica os membros para a composição do Núcleo Estadual de Educação Permanente do SUAS (NUEEP/SUAS).',
    href: drive('1Uk1sNZyiTClzauhuF3SLy7ymgoCvlBm_'),
  },
  {
    title: 'Resolução nº 1, de 12 de novembro de 2021',
    description: 'Regimento Interno do Núcleo Nacional de Educação Permanente.',
    href: drive('1wyoMm2TkaJ7xxE5g_qaRlgOziCYykOl0'),
  },
]

export const planoConsultaLinks: DocLink[] = [
  {
    title: 'Plano Estadual de Educação Permanente (2026-2029)',
    description: 'Documento do Estado do Rio de Janeiro, para consulta.',
    href: drive('14ZOzCP4BYrK-RE8JqO6uFneukpOXFZ9w'),
  },
]

export const CONTATO = {
  email: 'educacaopermanente@sedsdh.rj.gov.br',
  materiaisApoio: 'https://drive.google.com/drive/folders/1eCetOe5Y4rGPJYo5d778CwGv1Ra2VKRP',
}
