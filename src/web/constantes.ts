// ============================================================
// VISIO BARBER — Constantes de Visagismo
// ============================================================

export type FormatoRosto =
  | 'oval'
  | 'redondo'
  | 'quadrado'
  | 'retangular'
  | 'triangulo'
  | 'diamante'
  | 'coracao';

export type Temperamento = 'colerico' | 'sanguineo' | 'melancolico' | 'fleumatico';
export type TipoFio = 'liso' | 'ondulado' | 'crespo' | 'cacheado';
export type ObjetivoImagem = 'executivo' | 'casual' | 'artistico' | 'esportivo';

export interface CorteInfo {
  nome: string;
  nomeEN: string;
  descricao: string;
  tecnica: string;
  iconeId: string; // maps to lucide icon
}

export const CORTES_INFO: Record<string, CorteInfo> = {
  classic_taper: {
    nome: 'Classic Taper',
    nomeEN: 'Classic Taper',
    descricao: 'Degradê clássico nas laterais com volume moderado no topo. Atemporal e versátil.',
    tecnica: 'Máquina 0–3 nas laterais, tesoura no topo com degradê suave.',
    iconeId: 'scissors',
  },
  high_and_tight: {
    nome: 'High & Tight',
    nomeEN: 'High & Tight',
    descricao: 'Laterais raspadas alto com topo curto e estruturado. Transmite autoridade e poder.',
    tecnica: 'Máquina 0 a partir da têmpora, topo em 2–3cm uniforme.',
    iconeId: 'shield',
  },
  undercut_estruturado: {
    nome: 'Undercut Estruturado',
    nomeEN: 'Structured Undercut',
    descricao: 'Separação marcada entre lateral raspada e topo volumoso. Estilo forte e moderno.',
    tecnica: 'Separação hard line, lateral máquina 0, topo 5–7cm com direcionamento.',
    iconeId: 'layers',
  },
  textured_crop: {
    nome: 'Textured Crop',
    nomeEN: 'Textured Crop',
    descricao: 'Franja curta texturizada com laterais em fade. Jovem, moderno e dinâmico.',
    tecnica: 'Fade médio lateral, topo point cut para textura, franja a 3–4cm.',
    iconeId: 'wind',
  },
  french_crop: {
    nome: 'French Crop',
    nomeEN: 'French Crop',
    descricao: 'Franja horizontal reta com fade nas laterais. Sofisticado e com personalidade.',
    tecnica: 'Lateral fade alto, franja reta cortada em linha horizontal.',
    iconeId: 'minus',
  },
  quiff_moderno: {
    nome: 'Quiff Moderno',
    nomeEN: 'Modern Quiff',
    descricao: 'Volume na frente com degradê. Carismático e expressivo, ideal para rostos expressivos.',
    tecnica: 'Fade médio, topo longo na frente (6–8cm), styling para cima e frente.',
    iconeId: 'trending-up',
  },
  side_part_classico: {
    nome: 'Side Part Clássico',
    nomeEN: 'Classic Side Part',
    descricao: 'Repartido lateral elegante com topo pente. O corte do gentleman atemporal.',
    tecnica: 'Degradê suave lateral, repartido marcado, topo pente com produto.',
    iconeId: 'align-left',
  },
  ivy_league: {
    nome: 'Ivy League',
    nomeEN: 'Ivy League',
    descricao: 'Evolução do crew cut com repartido sutil. Inteligência e refinamento.',
    tecnica: 'Topo 4–5cm, repartido suave, laterais clipper over comb.',
    iconeId: 'graduation-cap',
  },
  slick_back: {
    nome: 'Slick Back',
    nomeEN: 'Slick Back',
    descricao: 'Todo o cabelo para trás com produto. Dramático, misterioso e sofisticado.',
    tecnica: 'Laterais fade baixo, topo 7–10cm, todo penteado para trás.',
    iconeId: 'arrow-right',
  },
  caesar_cut: {
    nome: 'Caesar Cut',
    nomeEN: 'Caesar Cut',
    descricao: 'Franja horizontal curta uniforme. Simples, limpo e prático.',
    tecnica: 'Comprimento uniforme 3–4cm, franja horizontal reta.',
    iconeId: 'square',
  },
  buzz_cut_texturizado: {
    nome: 'Buzz Cut Texturizado',
    nomeEN: 'Textured Buzz Cut',
    descricao: 'Corte curto com variação sutil de comprimento para textura. Minimalista e assertivo.',
    tecnica: 'Máquina 2–4 com blend lateral suave, textura leve no topo.',
    iconeId: 'zap',
  },
  crew_cut: {
    nome: 'Crew Cut',
    nomeEN: 'Crew Cut',
    descricao: 'Topo curto e levantado com laterais curtas. Limpo, funcional e masculino.',
    tecnica: 'Topo 2–3cm levantado, laterais máquina 1–2, blend suave.',
    iconeId: 'box',
  },
  pompadour: {
    nome: 'Pompadour',
    nomeEN: 'Pompadour',
    descricao: 'Volume máximo na frente, penteado para cima. Presença marcante e memorável.',
    tecnica: 'Topo 8–12cm, fade alto nas laterais, styling blow-dry para cima.',
    iconeId: 'crown',
  },
  fohawk: {
    nome: 'Faux Hawk',
    nomeEN: 'Faux Hawk',
    descricao: 'Volume central suave com fade nas laterais. Ousado sem exagero.',
    tecnica: 'Fade médio-alto, topo central 5–6cm estilizado para cima.',
    iconeId: 'chevrons-up',
  },
  long_top_fade: {
    nome: 'Long Top Fade',
    nomeEN: 'Long Top Fade',
    descricao: 'Topo longo com fade dramático nas laterais. Contraste visual marcante.',
    tecnica: 'Fade baixo acentuado, topo 8–12cm com textura e movimento.',
    iconeId: 'bar-chart-2',
  },
};

// Mapeamento: FormatoRosto + Temperamento → lista de cortes (IDs)
export const CORTES_POR_PERFIL: Record<FormatoRosto, Record<Temperamento, string[]>> = {
  oval: {
    colerico: ['high_and_tight', 'undercut_estruturado', 'classic_taper'],
    sanguineo: ['textured_crop', 'quiff_moderno', 'french_crop'],
    melancolico: ['side_part_classico', 'ivy_league', 'slick_back'],
    fleumatico: ['caesar_cut', 'crew_cut', 'buzz_cut_texturizado'],
  },
  redondo: {
    colerico: ['high_and_tight', 'fohawk', 'undercut_estruturado'],
    sanguineo: ['quiff_moderno', 'pompadour', 'fohawk'],
    melancolico: ['ivy_league', 'side_part_classico', 'long_top_fade'],
    fleumatico: ['crew_cut', 'caesar_cut', 'classic_taper'],
  },
  quadrado: {
    colerico: ['classic_taper', 'ivy_league', 'crew_cut'],
    sanguineo: ['textured_crop', 'french_crop', 'quiff_moderno'],
    melancolico: ['slick_back', 'side_part_classico', 'long_top_fade'],
    fleumatico: ['caesar_cut', 'buzz_cut_texturizado', 'crew_cut'],
  },
  retangular: {
    colerico: ['classic_taper', 'crew_cut', 'caesar_cut'],
    sanguineo: ['textured_crop', 'french_crop', 'fohawk'],
    melancolico: ['side_part_classico', 'ivy_league', 'caesar_cut'],
    fleumatico: ['buzz_cut_texturizado', 'crew_cut', 'classic_taper'],
  },
  triangulo: {
    colerico: ['pompadour', 'quiff_moderno', 'fohawk'],
    sanguineo: ['textured_crop', 'quiff_moderno', 'pompadour'],
    melancolico: ['slick_back', 'ivy_league', 'long_top_fade'],
    fleumatico: ['crew_cut', 'buzz_cut_texturizado', 'caesar_cut'],
  },
  diamante: {
    colerico: ['classic_taper', 'high_and_tight', 'crew_cut'],
    sanguineo: ['textured_crop', 'french_crop', 'caesar_cut'],
    melancolico: ['side_part_classico', 'ivy_league', 'slick_back'],
    fleumatico: ['crew_cut', 'caesar_cut', 'buzz_cut_texturizado'],
  },
  coracao: {
    colerico: ['classic_taper', 'crew_cut', 'buzz_cut_texturizado'],
    sanguineo: ['textured_crop', 'caesar_cut', 'french_crop'],
    melancolico: ['side_part_classico', 'ivy_league', 'caesar_cut'],
    fleumatico: ['buzz_cut_texturizado', 'crew_cut', 'classic_taper'],
  },
};

// Exceções de visagismo por formato de rosto
export const EXCECOES_VISAGISMO: Record<string, string[]> = {
  redondo_colerico: ['Evite cortes muito volumosos nas laterais', 'Priorize volume no topo para alongar visualmente'],
  redondo_sanguineo: ['Evite franjas espessas que encurtam o rosto', 'Volume na testa é seu aliado'],
  redondo_melancolico: ['Evite cortes curtos e uniformes — achatam o rosto', 'Side parts criam ilusão de comprimento'],
  redondo_fleumatico: ['Evite buzz cuts muito curtos nas laterais', 'Mantenha ao menos 2cm no topo'],
  quadrado_colerico: ['Evite laterais muito longas — destacam o maxilar quadrado', 'Fade alto suaviza a angularidade'],
  quadrado_sanguineo: ['Evite franja reta — enfatiza a linha do queixo', 'Textura suaviza as linhas duras'],
  quadrado_melancolico: ['O slick back pode dramatizar demais o ângulo do rosto', 'Side part suaviza com elegância'],
  quadrado_fleumatico: ['Evite uniformidade total — adicione ao menos gradação lateral'],
  retangular_colerico: ['Evite topetes altos — alongam ainda mais o rosto', 'Volume lateral equilibra proporções'],
  retangular_sanguineo: ['Evite volume só no topo — prefira distribuição lateral'],
  retangular_melancolico: ['Long top fade pode exagerar o comprimento — use com parcimônia'],
  triangulo_colerico: ['Volume no topo equilibra a testa mais estreita', 'Evite fade muito alto'],
  triangulo_sanguineo: ['O pompadour é seu melhor aliado de proporção'],
  diamante_colerico: ['Laterais com pouco volume equilibram as maçãs salientes'],
  diamante_melancolico: ['Evite fade muito alto — amplia a parte média do rosto'],
  coracao_colerico: ['Evite cortes que adicionem volume no topo — testa já é larga'],
  coracao_sanguineo: ['Caesar cut equilibra bem a diferença testa-queixo'],
};

// Ajuste por tipo de fio
export const AJUSTE_TIPO_FIO: Record<TipoFio, string> = {
  liso: 'Cabelo liso tem excelente definição — aproveite para cortes com linhas precisas.',
  ondulado: 'Fio ondulado ganha volume após secar — calcule 20% a mais no comprimento.',
  crespo: 'Fio crespo requer tesoura sobre pente — máquina pode quebrar a estrutura natural.',
  cacheado: 'Corte sempre no seco para ver o caimento real. Cachos encolhem 40% ao secar.',
};

// Ajuste por objetivo de imagem
export const AJUSTE_OBJETIVO: Record<ObjetivoImagem, string> = {
  executivo: 'Prefira cortes estruturados com degradê limpo. Nada acima do nariz na frente.',
  casual: 'Textura e movimento são aliados. Cortes com 20–30% de volume casual.',
  artistico: 'Assimetria controlada e comprimentos variados transmitem criatividade autêntica.',
  esportivo: 'Praticidade primeiro — fade alto, manutenção quinzenal, gel leve.',
};

// Frases de Napoleon Hill
export const NAPOLEON_HILL_FRASES = [
  'O sucesso chega para aqueles que se tornam conscientes do sucesso.',
  'Tudo que a mente do homem pode conceber e acreditar, ele pode conquistar.',
  'O ponto de partida de toda conquista é o desejo ardente.',
  'A qualidade da sua aparência fala antes mesmo de você abrir a boca.',
  'Não espere o momento perfeito — tome o momento e o torne perfeito.',
  'A persistência é ao caráter do homem o que o carbono é ao aço.',
  'Um homem que domina sua imagem domina a percepção que o mundo tem dele.',
  'O sucesso requer nenhuma explicação. O fracasso não permite nenhuma desculpa.',
  'Grandes realizações são precedidas por grandes preparações.',
  'A mente é o único milagre irrestrito disponível aos seres humanos.',
];

// Labels para UI
export const FORMATO_ROSTO_LABELS: Record<FormatoRosto, string> = {
  oval: 'Oval',
  redondo: 'Redondo',
  quadrado: 'Quadrado',
  retangular: 'Retangular',
  triangulo: 'Triângulo',
  diamante: 'Diamante',
  coracao: 'Coração',
};

export const TEMPERAMENTO_LABELS: Record<Temperamento, string> = {
  colerico: 'Colérico',
  sanguineo: 'Sanguíneo',
  melancolico: 'Melancólico',
  fleumatico: 'Fleumático',
};

export const TEMPERAMENTO_DESC: Record<Temperamento, string> = {
  colerico: 'Determinado, líder, assertivo. Busca poder e respeito.',
  sanguineo: 'Carismático, social, expressivo. Busca atenção e vibração.',
  melancolico: 'Analítico, profundo, refinado. Busca elegância e significado.',
  fleumatico: 'Calmo, prático, confiável. Busca conforto e simplicidade.',
};

export const TIPO_FIO_LABELS: Record<TipoFio, string> = {
  liso: 'Liso',
  ondulado: 'Ondulado',
  crespo: 'Crespo',
  cacheado: 'Cacheado',
};

export const OBJETIVO_LABELS: Record<ObjetivoImagem, string> = {
  executivo: 'Executivo',
  casual: 'Casual Moderno',
  artistico: 'Artístico',
  esportivo: 'Esportivo',
};
