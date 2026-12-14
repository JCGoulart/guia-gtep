# Guia de Gestão do Trabalho e Educação Permanente no SUAS

Guia web de implementação da Gestão do Trabalho e Educação Permanente (GTEP) no SUAS, para gestores e equipes técnicas municipais do Estado do Rio de Janeiro.

Publicação: https://guia-gtep.sedsodh.org

Segue o padrão dos demais guias SUAS (ver `~/projects/guias-suas/README.md`): Astro estático, Tailwind, React para as partes interativas e Pagefind.

## Desenvolvimento

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # astro check + build + índice Pagefind em dist/
```

Node: ver `.nvmrc` e `engines` no `package.json`.

## Estrutura do conteúdo

Página única (`src/pages/index.astro`), com um componente por seção em `src/components/astro/capitulos/`.

| Bloco | Seções |
|---|---|
| Abertura | Capa, Expediente, Sumário, Apresentação |
| 1. Fundamentos | Introdução, O que é e o que não é EP, Marcos Legais |
| 2. Estruturação | Como Estruturar a GTEP, Modelo de Normativa, Níveis de Implementação |
| 3. Arranjos Participativos | Mesa de Negociação, Núcleo de Educação Permanente |
| 4. EP na Prática | Planejamento da EP, Capacitação e Formação, Plano de Educação Permanente |
| Final | Considerações Finais, Perguntas Frequentes, Contatos, Contracapa |

A ordem das seções está em três lugares que precisam ficar em sincronia:

- `src/lib/constants.ts` (`BLOCKS`, `FINAL_SECTIONS`): alimenta a sidebar e a navegação anterior/próximo.
- `src/pages/index.astro`: ordem real na página.
- `src/components/astro/capitulos/Sumario.astro`: sumário numerado.

O `id` do elemento raiz de cada capítulo deve ser igual ao `id` em `constants.ts`.

Dados estruturados ficam em `src/data/`:

- `checklist.ts`: níveis de implementação e ações recomendadas (checklist de autoavaliação, salvo em `localStorage` com a chave `gtep-checklist-<nível>`).
- `faq.ts`: perguntas frequentes.
- `referencias.ts`: links externos (normativos, modelos, contato).
- `welcome.ts`: modal de boas-vindas.

## Vídeos

Os três vídeos são self-hosted e **não ficam no git** (`public/videos/` está no `.gitignore`).

| Arquivo | Seção | Formato |
|---|---|---|
| `gtep-no-suas.mp4` | Apresentação | 1280×720, 2 min 38 s |
| `o-que-e-educacao-permanente.mp4` | O que é e o que não é EP | 1280×720, 8 min 10 s |
| `papel-da-educacao-permanente.mp4` | Planejamento da EP | 720×1280 (vertical), 1 min 31 s |

- Componente: `src/components/astro/content/VideoPlayer.astro` (`orientation="portrait"` para vídeo vertical).
- Posters: `public/images/posters/` (versionados). Para gerar outro: `ffmpeg -ss 4 -i video.mp4 -frames:v 1 -q:v 4 poster.jpg`.
- Local: copie os MP4 para `public/videos/` com os nomes acima.
- Produção: os MP4 ficam em `/var/www/guia-gtep/videos/` e o nginx os serve em `/videos/`, fora do `dist/`. Um `npm run build` no servidor não os apaga.

Enviar ou atualizar vídeos no servidor:

```bash
rsync -az --progress public/videos/ root@<VPS>:/var/www/guia-gtep/videos/
```

Os MP4 devem ter o átomo `moov` no início (faststart) para permitir avanço sem baixar o arquivo inteiro. Os atuais já têm. Para converter outro: `ffmpeg -i in.mp4 -c copy -movflags +faststart out.mp4`.

## Deploy

Push em `main` dispara `.github/workflows/deploy.yml`: SSH no VPS, `git pull`, `npm ci`, `npm run build` em `/var/www/guia-gtep`.

Bloco nginx específico deste guia, além do modelo do runbook:

```nginx
location /videos/ {
    alias /var/www/guia-gtep/videos/;
    try_files $uri =404;
    expires 30d;
    add_header Cache-Control "public";
}
```

## Material de origem

Os DOCX e MP4 originais ficam em `fontes/` (fora do git). O texto do site vem de `Guia GTEP.docx`; de `O que é Educação Permanente.docx` entraram as partes que não estão no guia principal (lista "o que não é", "Por onde começar", Certificação, Monitoramento e Avaliação). `Intro vídeo.docx` aparece como texto de apoio do vídeo da Apresentação.

## Pendências de conteúdo

- Link do guia de criação do plano ("LINK AQUI" no original): marcado em `PlanoEP.astro`.
- Legendas (`.vtt`) dos dois vídeos horizontais.

## Licença

CC BY-SA 4.0. Ver `LICENSE`.
