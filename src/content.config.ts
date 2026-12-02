import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projetos = defineCollection({
  loader: glob({ base: './src/content/projetos', pattern: '*.md' }),
  schema: z.object({
    numero: z.string(), // "01".."06", estrutural: URL, prev/próximo, número na página
    slug: z.string(),
    titulo: z.string(),
    tituloCurto: z.string(),
    subtitulo: z.string().optional(),
    local: z.string(),
    bairro: z.string(),
    cidade: z.string(),
    tipo: z.string(),
    original: z.string().default(''), // "Vilanova Artigas, 1946"
    autorOriginal: z.string().default(''),
    anoOriginal: z.string().default(''),
    tombamento: z.string().default(''),
    intervencao: z.string(),
    // anos da obra: não aparece no site (decisão de 02/12/2026: sem datas de projeto);
    // fica só para os geradores de cartão, flyer e Instagram que ainda leem o campo
    anos: z.string().default(''),
    cor: z.string(), // cor da obra: só o fio no topo da ficha (régua §3)
    corNome: z.string(),
    pasta: z.string(), // src/assets/fotos/<pasta>
    resumo: z.string(),
    // texto escrito na montagem, a partir das fotos, até o escritório mandar o seu; não é texto de Rita e Rubens
    textoProvisorio: z.boolean().default(false),
  }),
});

export const collections = { projetos };
