import type { ImageMetadata } from 'astro';

/** Prefixo de todas as rotas. Vazio: o site responde na raiz do domínio. */
export const BASE = '';

export const href = (caminho = '') => `${BASE}/${caminho}`.replace(/\/+$/, '/').replace(/\/\/+/g, '/');

/** Separador de metadados: espaço inflexível antes do ponto, para nunca abrir linha com "·". */
export const SEP = ' · ';
/** Nomes que nunca quebram no fim da linha (régua §9): "São Paulo" e "r2 arquitetos", com espaço inflexível. */
export const inseparavel = (t: string) => t.replace(/São Paulo/g, 'São Paulo').replace(/r2 arquitetos/g, 'r2 arquitetos');

export const meta = (itens: (string | undefined | null)[]) => inseparavel(itens.filter((t): t is string => !!t && t.trim() !== '').join(SEP));

/** Nome no índice: abrevia títulos longos para manter a leitura da grade. */
export const nomeIndice = (d: { titulo: string; tituloCurto: string }) => (d.titulo.length > 28 ? d.tituloCurto : d.titulo);

/** A fachada do Lausanne (capas-projetos/006_cff1282f.jpg) tem uma descrição só: abertura da home,
 *  cartão do índice, og:image:alt padrão e flyer (FOTO_ALT em gerar-flyer-r2.py). */
export const LEGENDA_LAUSANNE = 'Fachada do Edifício Lausanne, de Franz Heep: venezianas vinho, verdes e cinza';

/**
 * Foto de cada obra nos índices (home e /projetos) e na imagem de compartilhamento da página do projeto.
 * Padrão visual (02/12/2026): todas na mesma perspectiva, frontal, com o ponto de fuga no centro e
 * a câmera na altura dos olhos, como a ilha da Cozinha Tremembé (003). Legendas: as da curadoria.
 */
export interface Quadro { pasta: string; arquivo: string; posicao: string; legenda: string }
export const quadros: Record<string, Quadro> = {
  '01': { pasta: '01-casa-de-praia', arquivo: '011_9f8a8926.jpg', posicao: '50% 50%', legenda: 'Deck de madeira ao longo da piscina, sob o pavimento superior com venezianas' },
  '02': { pasta: '02-louveira-1', arquivo: '009_a884a917.jpg', posicao: '50% 50%', legenda: 'Cozinha e espaço de trabalho junto à caixilharia da fachada' },
  '04': { pasta: '04-guanabara', arquivo: '009_b66571d9.jpg', posicao: '50% 50%', legenda: 'Salão com pilares e vigas recuperados, mesas de madeira e piso xadrez verde e branco' },
  '05': { pasta: '05-praca-roosevelt', arquivo: '009_8a072393.jpg', posicao: '50% 50%', legenda: 'Sob o pergolado: caixas de vidro das floriculturas e forro de madeira' },
  '06': { pasta: '06-lausanne', arquivo: '006_405400d9.jpg', posicao: '50% 50%', legenda: 'Sala de estar com o caixilho original aberto para as árvores' },
  '07': { pasta: '07-cozinha-tremembe', arquivo: '003_45c36012.jpg', posicao: '50% 50%', legenda: 'A cozinha no eixo: ilha à frente, bancada sob as janelas à direita' },
  '08': { pasta: '08-studio-bh', arquivo: '001_6416b6dc.jpg', posicao: '50% 50%', legenda: 'Cama sob a prateleira corrida e a composição de quadros' },
  '09': { pasta: '09-lausanne-14', arquivo: '014_e7c4696f.jpg', posicao: '50% 50%', legenda: 'Estar junto aos caixilhos, emoldurado pela viga e pelo pilar de concreto' },
};

/**
 * Fotos que se alternam na abertura da home (pedido de 02/12/2026), na ordem da troca.
 * Só entram fotos de paisagem com 2000 px ou mais: a abertura sangra até a largura do original
 * (régua §7, nunca acima de 100%), e todas dividem a mesma caixa. Por isso ficam de fora, por ora,
 * o Lausanne 14 (1280 px, WhatsApp) e a fachada do Lausanne (1500 px).
 * A legenda vem da curadoria da obra.
 */
export interface FotoAbertura { numero: string; pasta: string; arquivo: string }
export const ABERTURA_HOME: FotoAbertura[] = [
  { numero: '07', pasta: '07-cozinha-tremembe', arquivo: '022_ea2a7d4e.jpg' }, // 2400 px, a treliça
  { numero: '02', pasta: '02-louveira-1', arquivo: '003_860d06ac.jpg' }, // 2000 px, venezianas e painéis
  { numero: '01', pasta: '01-casa-de-praia', arquivo: '006_a15ddf60.jpg' }, // 2000 px, fachada e coqueiros
  { numero: '07', pasta: '07-cozinha-tremembe', arquivo: '019_d14b0783.jpg' }, // 2400 px, a ilha no eixo
];
/** Tempo de cada foto na abertura, em milissegundos. */
export const ABERTURA_INTERVALO = 6000;

/** Decisões de edição da Opção B sobre a curadoria: hero por projeto e enquadramento (object-position) de fotos específicas. */
export const heroB: Record<string, string> = {
  '02-louveira-1': '005_81f5fe68.jpg', // o apartamento abre a página; a fachada e o jardim do prédio descem para o fim
  // régua §7, arquitetura antes de decoração: a fachada de venezianas (002, 1500×1125, a capa da
  // curadoria) abre a página; o interior que abria (008: TV, poltronas, forro com dominante lilás)
  // desce para o corpo. A 019 (caixilho) foi descartada: luminária, vaso e poltrona em primeiro plano.
  '06-lausanne': '002_c68f4a53.jpg',
};
export const posicoes: Record<string, string> = {
  '05-praca-roosevelt/016_a11690c2.jpg': '40% 50%',
  '02-louveira-1/005_81f5fe68.jpg': '50% 35%',
  '01-casa-de-praia/001_952ee7ff.jpg': '50% 40%',
};
export const posicao = (pasta: string, arquivo: string) => posicoes[`${pasta}/${arquivo}`];

/**
 * Crédito fotográfico (régua §6: "foto: Nome"), por pasta/arquivo. Louveira: digitalizações da
 * reportagem "Patrimônio paulistano" da revista Arquitetura & Construção, cuja página de abertura
 * (publicacoes/007_244ca33d.jpg) traz "Fotos Victor Affaro".
 */
export const creditos: Record<string, string> = {
  '02-louveira-1/005_81f5fe68.jpg': 'Victor Affaro',
  '02-louveira-1/006_66a840ec.jpg': 'Victor Affaro',
  '02-louveira-1/007_aa48a8f6.jpg': 'Victor Affaro',
  '02-louveira-1/008_e864d74a.jpg': 'Victor Affaro',
  '02-louveira-1/009_a884a917.jpg': 'Victor Affaro',
  '02-louveira-1/010_52de2295.jpg': 'Victor Affaro',
};
/** Crédito de uma pasta inteira (obra fotografada por um só fotógrafo). */
export const creditosPasta: Record<string, string> = {
  '07-cozinha-tremembe': 'Renato Stockler', // metadados dos arquivos: fotos de 18/02/2026
};
export const credito = (pasta: string, arquivo: string) => creditos[`${pasta}/${arquivo}`] ?? creditosPasta[pasta];

/** Capítulos: normaliza os títulos vindos da curadoria ("Nova praça - 2012" → "Nova praça, 2012"). */
export function tituloCapitulo(t: string): string {
  return t
    .toLowerCase()
    .replace(/^fase de obras$/, 'Fase de obras')
    // sem datas de projeto no site (02/12/2026): os anos saem dos títulos dos capítulos do projeto
    .replace(/^nova praça - 2012$/, 'Nova praça')
    .replace(/^antiga praça - anos 70$/, 'Antiga praça, anos 1970')
    .replace(/^estudos e projetos 1990 \/ 2007$/, 'Estudos e projetos')
    .replace(/^(\w)/, (c) => c.toUpperCase());
}

/**
 * Fator de recorte de uma foto com object-fit: cover numa caixa de outra proporção (largura/altura).
 * Foto mais larga que a caixa aparece mais larga que a caixa; o arquivo escolhido pelo navegador
 * precisa acompanhar (régua §7: nunca ampliar acima de 100%).
 */
export const fatorRecorte = (img: { width: number; height: number }, caixa: number) => Math.max(1, img.width / img.height / caixa);

/** Multiplica o tamanho de cada entrada de `sizes` pelo fator de recorte (as condições de mídia ficam como estão). */
export function sizesRecorte(sizes: string, k: number): string {
  if (k <= 1.001) return sizes;
  return sizes
    .split(',')
    .map((parte) => {
      const s = parte.trim();
      const m = s.match(/^(.*\s)?(\d+(?:\.\d+)?)(vw|px)$/);
      return m ? `${m[1] ?? ''}${Math.ceil(Number(m[2]) * k)}${m[3]}` : s;
    })
    .join(', ');
}

/** Larguras responsivas sem nunca ultrapassar o original. */
export function larguras(img: ImageMetadata, base: number[] = [480, 800, 1200, 1600]): number[] {
  const ok = base.filter((w) => w <= img.width);
  if (ok.length === 0 || ok[ok.length - 1] < img.width) ok.push(img.width);
  return ok;
}

/**
 * Ordem das obras nos índices, da mais recente para a mais antiga, pelo número da obra.
 * Lista explícita: o site não mostra datas de projeto (02/12/2026), então a ordem não sai mais
 * do campo `anos`. Obra nova entra no começo; obra fora da lista vai para o fim, pelo número.
 */
export const ORDEM_OBRAS = ['09', '07', '08', '01', '02', '04', '05', '06'];
export function ordenarObras<T extends { data: { numero: string } }>(lista: T[]): T[] {
  const pos = (n: string) => { const i = ORDEM_OBRAS.indexOf(n); return i < 0 ? ORDEM_OBRAS.length : i; };
  return [...lista].sort((a, b) => pos(a.data.numero) - pos(b.data.numero) || a.data.numero.localeCompare(b.data.numero));
}
