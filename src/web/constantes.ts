// ============================================================
// VISIO BARBER — Constantes de Visagismo
// Fonte: Visagism Architecture of Image, O Código Visual Masculino,
//        Visagismo e Classificação Capilar, Geometria Facial para Barbeiros
// ============================================================

// ─── TIPOS DE ROSTO ─────────────────────────────────────────
export type FormatoRosto =
  | 'oval' | 'redondo' | 'quadrado' | 'retangular'
  | 'triangulo' | 'diamante' | 'coracao';

// ─── TEMPERAMENTOS ──────────────────────────────────────────
export type Temperamento = 'colerico' | 'sanguineo' | 'melancolico' | 'fleumatico';

// ─── TIPOS DE FIO (Sistema André Walker expandido) ──────────
export type TipoFio =
  | 'liso_1a' | 'liso_1b'
  | 'ondulado_2a' | 'ondulado_2b' | 'ondulado_2c'
  | 'crespo_3a' | 'crespo_3b' | 'crespo_3c'
  | 'afro_4a' | 'afro_4b' | 'afro_4c';

// ─── ESTILOS VISUAIS (Arquétipos) ───────────────────────────
export type EstiloVisual =
  | 'classico' | 'contemporaneo' | 'rebelde'
  | 'romantico' | 'boho' | 'esportivo' | 'streetwear';

// ─── OBJETIVO ───────────────────────────────────────────────
export type ObjetivoImagem = 'executivo' | 'casual' | 'artistico' | 'esportivo';

// ─── INTERFACE CORTE ────────────────────────────────────────
export interface CorteInfo {
  nome: string;
  nomeEN: string;
  descricao: string;
  tecnica: string;
  iconeId: string;
  estilos: EstiloVisual[];
}

// ─── INTERFACE ESTILO VISUAL ────────────────────────────────
export interface EstiloInfo {
  id: EstiloVisual;
  nome: string;
  tagline: string;
  descricao: string;
  personalidade: string[];
  palavrasChave: string[];
  paleta: string[];
  cortesPrincipais: string[];
  barbaSugerida: string;
  temperamentosAfinados: Temperamento[];
  fiosIdeais: TipoFio[];
  imagem: string;
}

// ============================================================
// BANCO DE CORTES
// ============================================================
export const CORTES_INFO: Record<string, CorteInfo> = {
  // ── CLÁSSICOS ───────────────────────────────────────────
  classic_taper: {
    nome: 'Classic Taper',
    nomeEN: 'Classic Taper',
    descricao: 'Degradê clássico nas laterais com volume moderado no topo. Atemporal e versátil — funciona em qualquer contexto social.',
    tecnica: 'Máquina 0–3 nas laterais, tesoura no topo com degradê suave. Finalizar com produto fixação média.',
    iconeId: 'scissors',
    estilos: ['classico', 'contemporaneo'],
  },
  high_and_tight: {
    nome: 'High & Tight',
    nomeEN: 'High & Tight',
    descricao: 'Laterais raspadas alto com topo curto e estruturado. Transmite autoridade, disciplina e poder.',
    tecnica: 'Máquina 0 a partir da têmpora, topo em 2–3cm uniforme. Hard line opcional.',
    iconeId: 'shield',
    estilos: ['esportivo', 'classico'],
  },
  undercut_estruturado: {
    nome: 'Undercut Estruturado',
    nomeEN: 'Structured Undercut',
    descricao: 'Separação marcada entre lateral raspada e topo volumoso. Estilo forte, moderno, impacto visual imediato.',
    tecnica: 'Separação hard line, lateral máquina 0, topo 5–7cm com direcionamento lateral.',
    iconeId: 'layers',
    estilos: ['contemporaneo', 'rebelde'],
  },
  textured_crop: {
    nome: 'Textured Crop',
    nomeEN: 'Textured Crop',
    descricao: 'Franja curta texturizada com laterais em fade. Jovem, moderno e dinâmico — o corte mais versátil da atualidade.',
    tecnica: 'Fade médio lateral, topo point cut para textura, franja a 3–4cm. Pasta de textura para finalizar.',
    iconeId: 'wind',
    estilos: ['contemporaneo', 'esportivo'],
  },
  french_crop: {
    nome: 'French Crop',
    nomeEN: 'French Crop',
    descricao: 'Franja horizontal reta com fade nas laterais. Sofisticado, europeu, com personalidade própria.',
    tecnica: 'Lateral fade alto, franja reta cortada em linha horizontal precisa.',
    iconeId: 'minus',
    estilos: ['contemporaneo', 'classico'],
  },
  quiff_moderno: {
    nome: 'Quiff Moderno',
    nomeEN: 'Modern Quiff',
    descricao: 'Volume na frente com degradê. Carismático e expressivo — ideal para quem quer presença e elegância.',
    tecnica: 'Fade médio, topo longo na frente (6–8cm), styling blow-dry para cima e frente.',
    iconeId: 'trending-up',
    estilos: ['romantico', 'classico'],
  },
  side_part_classico: {
    nome: 'Side Part Clássico',
    nomeEN: 'Classic Side Part',
    descricao: 'Repartido lateral elegante com topo pente. O corte do gentleman — atemporal, sofisticado, impecável.',
    tecnica: 'Degradê suave lateral, repartido marcado com pente fino, topo pente com produto brilhoso.',
    iconeId: 'align-left',
    estilos: ['classico'],
  },
  ivy_league: {
    nome: 'Ivy League',
    nomeEN: 'Ivy League',
    descricao: 'Evolução do crew cut com repartido sutil. Inteligência, refinamento e credibilidade em um único corte.',
    tecnica: 'Topo 4–5cm, repartido suave, laterais clipper over comb com degradê natural.',
    iconeId: 'graduation-cap',
    estilos: ['classico', 'contemporaneo'],
  },
  slick_back: {
    nome: 'Slick Back',
    nomeEN: 'Slick Back',
    descricao: 'Todo o cabelo para trás com produto. Dramático, misterioso, sofisticado — presença que antecede a chegada.',
    tecnica: 'Laterais fade baixo, topo 7–10cm, todo penteado para trás com pomada brilhosa.',
    iconeId: 'arrow-right',
    estilos: ['romantico', 'classico'],
  },
  caesar_cut: {
    nome: 'Caesar Cut',
    nomeEN: 'Caesar Cut',
    descricao: 'Franja horizontal curta uniforme. Simples, limpo, prático — máxima legibilidade visual.',
    tecnica: 'Comprimento uniforme 3–4cm, franja horizontal reta, laterais máquina 2.',
    iconeId: 'square',
    estilos: ['esportivo', 'contemporaneo'],
  },
  buzz_cut_texturizado: {
    nome: 'Buzz Cut Texturizado',
    nomeEN: 'Textured Buzz Cut',
    descricao: 'Corte curto com variação sutil de comprimento para textura. Minimalista, assertivo, sem distrações.',
    tecnica: 'Máquina 2–4 com blend lateral suave, textura leve no topo com tesoura.',
    iconeId: 'zap',
    estilos: ['esportivo'],
  },
  crew_cut: {
    nome: 'Crew Cut',
    nomeEN: 'Crew Cut',
    descricao: 'Topo curto e levantado com laterais curtas. Limpo, funcional, masculino — facilidade máxima.',
    tecnica: 'Topo 2–3cm levantado, laterais máquina 1–2, blend suave na transição.',
    iconeId: 'box',
    estilos: ['esportivo', 'classico'],
  },
  pompadour: {
    nome: 'Pompadour',
    nomeEN: 'Pompadour',
    descricao: 'Volume máximo na frente, penteado para cima. Presença marcante e memorável — o rei dos cortes.',
    tecnica: 'Topo 8–12cm, fade alto nas laterais, styling blow-dry para cima com pomada forte.',
    iconeId: 'crown',
    estilos: ['romantico', 'rebelde'],
  },
  fohawk: {
    nome: 'Faux Hawk',
    nomeEN: 'Faux Hawk',
    descricao: 'Volume central suave com fade nas laterais. Ousado sem radicalismo — impacto controlado.',
    tecnica: 'Fade médio-alto, topo central 5–6cm estilizado para cima com gel ou pomada.',
    iconeId: 'chevrons-up',
    estilos: ['rebelde', 'contemporaneo'],
  },
  long_top_fade: {
    nome: 'Long Top Fade',
    nomeEN: 'Long Top Fade',
    descricao: 'Topo longo com fade dramático nas laterais. Contraste visual marcante — moderno e ousado.',
    tecnica: 'Fade baixo acentuado, topo 8–12cm com textura e movimento natural.',
    iconeId: 'bar-chart-2',
    estilos: ['contemporaneo', 'rebelde'],
  },

  // ── BOHO / ROMÂNTICO ────────────────────────────────────
  curtains: {
    nome: 'Curtains (Middle Part)',
    nomeEN: 'Curtains',
    descricao: 'Cabelo médio repartido ao meio, caindo naturalmente pelos lados. Retro-moderno, artístico, livre.',
    tecnica: 'Comprimento 8–15cm, repartido central, sem produto ou com óleo leve para movimento natural.',
    iconeId: 'columns',
    estilos: ['boho', 'romantico'],
  },
  long_shag: {
    nome: 'Long Shag',
    nomeEN: 'Long Shag',
    descricao: 'Corte longo com camadas e textura intencional. Despretenso, artístico, autêntico — o corte da liberdade.',
    tecnica: 'Camadas internas point cut, franja raseada, sem linha definida. Secar naturalmente.',
    iconeId: 'feather',
    estilos: ['boho', 'rebelde'],
  },
  wavy_crop: {
    nome: 'Wavy Crop',
    nomeEN: 'Wavy Crop',
    descricao: 'Crop com ondas naturais realçadas. Casual, moderno, descontraído — fio ondulado como elemento estético.',
    tecnica: 'Fade suave lateral, topo 4–6cm, sem interferir no padrão natural das ondas.',
    iconeId: 'activity',
    estilos: ['boho', 'contemporaneo'],
  },
  shag_texturizado: {
    nome: 'Shag Texturizado',
    nomeEN: 'Textured Shag',
    descricao: 'Versão moderna do shag com degradê sutil. Camadas criam movimento e volume sem estrutura rígida.',
    tecnica: 'Camadas internas, laterais fade 1, franja texturizada. Difusor para fios ondulados.',
    iconeId: 'wind',
    estilos: ['boho', 'romantico'],
  },
  pompadour_suave: {
    nome: 'Pompadour Suave',
    nomeEN: 'Soft Pompadour',
    descricao: 'Pompadour com volume reduzido e queda natural. Elegante sem exagero — charme discreto e refinado.',
    tecnica: 'Topo 6–8cm, fade médio, volume frontal 30% menor que o pompadour clássico. Pomada leve.',
    iconeId: 'trending-up',
    estilos: ['romantico'],
  },

  // ── REBELDE ─────────────────────────────────────────────
  mohawk_moderno: {
    nome: 'Mohawk Moderno',
    nomeEN: 'Modern Mohawk',
    descricao: 'Laterais raspadas com crista central expressiva. Declaração de identidade — individualismo máximo.',
    tecnica: 'Laterais máquina 0 ou 1, crista central 4–8cm estilizada para cima com gel forte.',
    iconeId: 'chevrons-up',
    estilos: ['rebelde'],
  },
  disconnected_undercut: {
    nome: 'Disconnected Undercut',
    nomeEN: 'Disconnected Undercut',
    descricao: 'Separação extrema entre lateral e topo sem degradê de transição. Contraste visual máximo, muito ousado.',
    tecnica: 'Hard line marcada, lateral máquina 0, topo 6–10cm com nenhuma fusão na transição.',
    iconeId: 'layers',
    estilos: ['rebelde'],
  },

  // ── STREETWEAR ──────────────────────────────────────────
  drop_fade: {
    nome: 'Drop Fade',
    nomeEN: 'Drop Fade',
    descricao: 'Fade que desce em arco atrás da orelha. Define o contorno do crânio com precisão cirúrgica.',
    tecnica: 'Fade em curva descendente atrás da orelha, line-up frontal e temporal definidos.',
    iconeId: 'arrow-down',
    estilos: ['streetwear'],
  },
  high_top_fade: {
    nome: 'High Top Fade',
    nomeEN: 'High Top Fade',
    descricao: 'Laterais totalmente raspadas com topo alto e plano. Ícone da cultura urbana — presença inegável.',
    tecnica: 'Laterais máquina 0, topo mantido alto e nivelado com tesoura horizontal, bordas em ângulo 90°.',
    iconeId: 'box',
    estilos: ['streetwear'],
  },
  waves_360: {
    nome: '360 Waves',
    nomeEN: '360 Waves',
    descricao: 'Padrão de ondas uniformes ao redor do crânio. Técnica que exige fio crespo, rotina e disciplina.',
    tecnica: 'Buzz cut base 1.5, escovação diária com rag, durags para manter o padrão das ondas.',
    iconeId: 'refresh-cw',
    estilos: ['streetwear'],
  },
};

// ============================================================
// ESTILOS VISUAIS — Arquétipos completos
// ============================================================
export const ESTILOS_INFO: Record<EstiloVisual, EstiloInfo> = {
  classico: {
    id: 'classico',
    nome: 'Clássico',
    tagline: 'Estrutura, autoridade e atemporalidade',
    descricao: 'O arquétipo clássico comunica poder sem precisar gritar. Cada detalhe é calculado — do repartido milimétrico ao colarinho impecável. É o estilo do homem que compreende que a elegância verdadeira é invisível, mas inegável.',
    personalidade: ['Disciplinado', 'Confiável', 'Ambicioso', 'Tradicional', 'Autoritário'],
    palavrasChave: ['Estrutura', 'Precisão', 'Atemporal', 'Autoridade', 'Legado'],
    paleta: ['#1B2A4A', '#4A4A4A', '#FFFFFF', '#C9A84C'],
    cortesPrincipais: ['side_part_classico', 'ivy_league', 'classic_taper', 'high_and_tight'],
    barbaSugerida: 'Aparada e definida — stubble 3–5mm ou barba curta em linha',
    temperamentosAfinados: ['colerico', 'melancolico'],
    fiosIdeais: ['liso_1a', 'liso_1b', 'ondulado_2a'],
    imagem: '/styles/style-classico.png',
  },
  contemporaneo: {
    id: 'contemporaneo',
    nome: 'Contemporâneo',
    tagline: 'Minimalismo urbano e funcionalidade refinada',
    descricao: 'O homem contemporâneo edita para impactar. Seu visual é limpo, intencionalmente sem excessos — cada elemento tem função. Influenciado pelo design escandinavo e pela cultura criativa global, este arquétipo é o futuro do masculino.',
    personalidade: ['Analítico', 'Inovador', 'Direto', 'Eficiente', 'Cosmopolita'],
    palavrasChave: ['Minimalismo', 'Funcional', 'Urbano', 'Clean', 'Moderno'],
    paleta: ['#2C2C2C', '#FFFFFF', '#E2E2E2', '#C9A84C'],
    cortesPrincipais: ['textured_crop', 'french_crop', 'undercut_estruturado', 'ivy_league'],
    barbaSugerida: 'Clean shave ou stubble 1–2mm bem definido',
    temperamentosAfinados: ['melancolico', 'fleumatico'],
    fiosIdeais: ['liso_1b', 'ondulado_2a', 'ondulado_2b'],
    imagem: '/styles/style-contemporaneo.png',
  },
  rebelde: {
    id: 'rebelde',
    nome: 'Rebelde',
    tagline: 'Individualismo, ousadia e contracultura',
    descricao: 'O rebelde não pede permissão ao espelho. Seu visual é manifesto — uma declaração de que ele traça seu próprio caminho. Referenciado no rock, no punk e na cultura alternativa, este arquétipo usa a imagem como linguagem de resistência.',
    personalidade: ['Independente', 'Intenso', 'Autêntico', 'Provocador', 'Criativo'],
    palavrasChave: ['Ousadia', 'Contraste', 'Intensidade', 'Liberdade', 'Ruptura'],
    paleta: ['#1A1A1B', '#8B0000', '#C9A84C', '#3D3D3D'],
    cortesPrincipais: ['fohawk', 'mohawk_moderno', 'disconnected_undercut', 'long_shag'],
    barbaSugerida: 'Heavy stubble descuidado ou barba cheia sem aparar',
    temperamentosAfinados: ['colerico', 'sanguineo'],
    fiosIdeais: ['ondulado_2c', 'crespo_3a', 'crespo_3b'],
    imagem: '/styles/style-rebelde.png',
  },
  romantico: {
    id: 'romantico',
    nome: 'Romântico',
    tagline: 'Sensibilidade, elegância suave e charme',
    descricao: 'O romântico seduz com sutileza. Seu visual é poético — movimentos suaves no cabelo, olhar que convida. Influenciado pela estética italiana e pelos atores de cinema clássico, este arquétipo usa a imagem para criar conexão emocional.',
    personalidade: ['Sensível', 'Carismático', 'Expressivo', 'Apaixonado', 'Artístico'],
    palavrasChave: ['Suavidade', 'Movimento', 'Charme', 'Emoção', 'Poesia'],
    paleta: ['#2D1B0E', '#8B6914', '#C9A84C', '#F5DEB3'],
    cortesPrincipais: ['slick_back', 'quiff_moderno', 'pompadour_suave', 'curtains'],
    barbaSugerida: 'Barba curta bem estilizada com linha definida — stubble 3–4mm sculpted',
    temperamentosAfinados: ['sanguineo', 'melancolico'],
    fiosIdeais: ['ondulado_2a', 'ondulado_2b', 'liso_1b'],
    imagem: '/styles/style-romantico.png',
  },
  boho: {
    id: 'boho',
    nome: 'Boho',
    tagline: 'Liberdade, natureza e autenticidade radical',
    descricao: 'O boho recusa a rigidez do convencional. Seu visual é orgânico — o cabelo flui, a barba cresce, o fio se expressa. Referenciado na cultura hippie evoluída, no surf e na arte, este arquétipo transforma a imperfeição em beleza intencional.',
    personalidade: ['Livre', 'Espiritual', 'Criativo', 'Natural', 'Desapegado'],
    palavrasChave: ['Orgânico', 'Textura', 'Movimento', 'Natureza', 'Autenticidade'],
    paleta: ['#5C4A2A', '#8B7355', '#C9A84C', '#3D5A3E'],
    cortesPrincipais: ['curtains', 'long_shag', 'wavy_crop', 'shag_texturizado'],
    barbaSugerida: 'Barba natural com volume — crescimento livre, aparada apenas nas extremidades',
    temperamentosAfinados: ['sanguineo', 'fleumatico'],
    fiosIdeais: ['ondulado_2b', 'ondulado_2c', 'crespo_3a'],
    imagem: '/styles/style-boho.png',
  },
  esportivo: {
    id: 'esportivo',
    nome: 'Esportivo',
    tagline: 'Performance, vitalidade e funcionalidade máxima',
    descricao: 'O esportivo elimina o supérfluo. Seu visual é pura função — nada atrapalha o movimento, nada distrai do objetivo. Influenciado pela cultura atlética e pelo universo militar, este arquétipo usa a imagem para transmitir saúde, disciplina e determinação.',
    personalidade: ['Disciplinado', 'Energético', 'Focado', 'Competitivo', 'Direto'],
    palavrasChave: ['Performance', 'Funcional', 'Energia', 'Saúde', 'Movimento'],
    paleta: ['#0D1B2A', '#1A5276', '#E2E2E2', '#C9A84C'],
    cortesPrincipais: ['buzz_cut_texturizado', 'high_and_tight', 'crew_cut', 'caesar_cut'],
    barbaSugerida: 'Sem barba ou stubble mínimo 1–2mm uniformemente aparado',
    temperamentosAfinados: ['colerico', 'fleumatico'],
    fiosIdeais: ['liso_1a', 'liso_1b', 'ondulado_2a'],
    imagem: '/styles/style-esportivo.png',
  },
  streetwear: {
    id: 'streetwear',
    nome: 'Streetwear',
    tagline: 'Cultura urbana, hip-hop e identidade contemporânea',
    descricao: 'O streetwear é linguagem. Seu visual cita referências culturais — do hip-hop ao skate, da arte de rua à moda de luxo. Cada detalhe é intencional: o line-up preciso, o drop fade geométrico. Este arquétipo usa a imagem para pertencimento e afirmação identitária.',
    personalidade: ['Expressivo', 'Cultural', 'Confiante', 'Conectado', 'Criativo'],
    palavrasChave: ['Cultura', 'Identidade', 'Urbano', 'Exclusivo', 'Movimento'],
    paleta: ['#1A1A1B', '#2C2C2C', '#FFFFFF', '#FF4500'],
    cortesPrincipais: ['high_top_fade', 'drop_fade', 'waves_360', 'fohawk'],
    barbaSugerida: 'Barba riscada com line-up preciso — design geométrico nas entradas',
    temperamentosAfinados: ['sanguineo', 'colerico'],
    fiosIdeais: ['crespo_3b', 'crespo_3c', 'afro_4a', 'afro_4b'],
    imagem: '/styles/style-streetwear.png',
  },
};

// ============================================================
// CORTES POR PERFIL (Formato de Rosto × Temperamento)
// ============================================================
export const CORTES_POR_PERFIL: Record<FormatoRosto, Record<Temperamento, string[]>> = {
  oval: {
    colerico:    ['high_and_tight', 'undercut_estruturado', 'classic_taper'],
    sanguineo:   ['textured_crop', 'quiff_moderno', 'french_crop'],
    melancolico: ['side_part_classico', 'ivy_league', 'slick_back'],
    fleumatico:  ['caesar_cut', 'crew_cut', 'buzz_cut_texturizado'],
  },
  redondo: {
    colerico:    ['high_and_tight', 'fohawk', 'mohawk_moderno'],
    sanguineo:   ['quiff_moderno', 'pompadour', 'long_top_fade'],
    melancolico: ['ivy_league', 'side_part_classico', 'pompadour_suave'],
    fleumatico:  ['crew_cut', 'caesar_cut', 'classic_taper'],
  },
  quadrado: {
    colerico:    ['classic_taper', 'ivy_league', 'crew_cut'],
    sanguineo:   ['textured_crop', 'french_crop', 'quiff_moderno'],
    melancolico: ['slick_back', 'side_part_classico', 'long_top_fade'],
    fleumatico:  ['caesar_cut', 'buzz_cut_texturizado', 'wavy_crop'],
  },
  retangular: {
    colerico:    ['classic_taper', 'crew_cut', 'caesar_cut'],
    sanguineo:   ['textured_crop', 'french_crop', 'wavy_crop'],
    melancolico: ['side_part_classico', 'ivy_league', 'curtains'],
    fleumatico:  ['buzz_cut_texturizado', 'crew_cut', 'classic_taper'],
  },
  triangulo: {
    colerico:    ['pompadour', 'quiff_moderno', 'fohawk'],
    sanguineo:   ['textured_crop', 'quiff_moderno', 'long_top_fade'],
    melancolico: ['slick_back', 'ivy_league', 'pompadour_suave'],
    fleumatico:  ['crew_cut', 'buzz_cut_texturizado', 'caesar_cut'],
  },
  diamante: {
    colerico:    ['classic_taper', 'high_and_tight', 'crew_cut'],
    sanguineo:   ['textured_crop', 'french_crop', 'wavy_crop'],
    melancolico: ['side_part_classico', 'ivy_league', 'slick_back'],
    fleumatico:  ['crew_cut', 'caesar_cut', 'buzz_cut_texturizado'],
  },
  coracao: {
    colerico:    ['classic_taper', 'crew_cut', 'buzz_cut_texturizado'],
    sanguineo:   ['textured_crop', 'caesar_cut', 'french_crop'],
    melancolico: ['side_part_classico', 'ivy_league', 'curtains'],
    fleumatico:  ['buzz_cut_texturizado', 'crew_cut', 'classic_taper'],
  },
};

// ============================================================
// EXCEÇÕES DE VISAGISMO POR PERFIL
// ============================================================
export const EXCECOES_VISAGISMO: Record<string, string[]> = {
  redondo_colerico:    ['Evite laterais volumosas — amplia a largura', 'Priorize volume no topo para elongar visualmente'],
  redondo_sanguineo:   ['Evite franjas espessas que encurtam o rosto', 'Volume frontal é seu maior aliado'],
  redondo_melancolico: ['Evite cortes uniformes — achatam o rosto', 'Side parts criam ilusão de comprimento'],
  redondo_fleumatico:  ['Evite buzz cuts muito curtos nas laterais', 'Mantenha ao menos 2cm no topo'],
  quadrado_colerico:   ['Evite laterais longas — enfatizam o maxilar angular', 'Fade alto suaviza a angularidade'],
  quadrado_sanguineo:  ['Evite franja reta — enfatiza a linha do queixo', 'Textura e movimento suavizam linhas duras'],
  quadrado_melancolico:['O slick back pode dramatizar demais o ângulo', 'Side part equilibra com elegância'],
  retangular_colerico: ['Evite topetes altos — alongam ainda mais o rosto', 'Volume lateral equilibra as proporções'],
  retangular_sanguineo:['Evite volume só no topo — distribua nas laterais para equilibrar'],
  triangulo_colerico:  ['Volume no topo equilibra a testa mais estreita', 'Evite fade muito alto nas laterais'],
  triangulo_sanguineo: ['O pompadour é seu maior aliado de proporção facial'],
  diamante_colerico:   ['Laterais com pouco volume equilibram as maçãs salientes'],
  diamante_melancolico:['Evite fade muito alto — amplia a parte média do rosto'],
  coracao_colerico:    ['Evite volume excessivo no topo — a testa já é dominante'],
  coracao_sanguineo:   ['Caesar cut e French Crop equilibram testa larga com queixo estreito'],
};

// ============================================================
// AJUSTE POR TIPO DE FIO (Sistema expandido)
// ============================================================
export const AJUSTE_TIPO_FIO: Record<TipoFio, string> = {
  liso_1a:     'Fio ultra-liso e muito fino — excelente definição de linhas, porém sem volume natural. Ideal para cortes precisos com produto para fixação leve.',
  liso_1b:     'Fio liso com leve corpo — o mais versátil. Aceita qualquer técnica e produto. Degradê limpo e fácil.',
  ondulado_2a: 'Ondas suaves e finas — use a textura a favor. Calcule 10% a mais no comprimento ao cortar molhado.',
  ondulado_2b: 'Ondas médias bem definidas — o fio colabora com o estilo. French Crop e Quiff ficam naturais sem produto.',
  ondulado_2c: 'Ondas pronunciadas e grossas — encurpam 20% ao secar. Corte sempre considerando a retração natural.',
  crespo_3a:   'Cachos abertos elásticos — cortar sempre no seco para ver o caimento real. Tesoura exclusiva, nunca máquina direta.',
  crespo_3b:   'Cachos definidos e densos — encolhem 30–40% ao secar. Especialista em fios crespos recomendado.',
  crespo_3c:   'Cachos muito fechados — alta densidade, requer técnica navalha-free. Volume natural intenso e belo.',
  afro_4a:     'Coils abertos, fio fino — retração de até 50%. Corte seco, tesoura de ponta, evitar máquina direta.',
  afro_4b:     'Coils em Z, fio médio — técnica Low Caesar ou fade natural. Line-up define e estrutura visualmente.',
  afro_4c:     'Coils muito fechados, máxima densidade — especialista afro é mandatório. O fio mais versátil para estilos culturais.',
};

// ============================================================
// AJUSTE POR OBJETIVO
// ============================================================
export const AJUSTE_OBJETIVO: Record<ObjetivoImagem, string> = {
  executivo: 'Prefira cortes estruturados com degradê limpo. Nada ultrapassando o nariz na frente. Produto discreto.',
  casual:    'Textura e movimento são aliados. Cortes com 20–30% de volume casual acrescentam autenticidade.',
  artistico: 'Assimetria controlada e comprimentos variados transmitem criatividade autêntica. Regras são pontos de partida.',
  esportivo: 'Praticidade máxima — fade alto, manutenção quinzenal, produto zero ou gel fixação leve.',
};

// ============================================================
// FRASES NAPOLEON HILL
// ============================================================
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

// ============================================================
// LABELS PARA UI
// ============================================================
export const FORMATO_ROSTO_LABELS: Record<FormatoRosto, string> = {
  oval: 'Oval', redondo: 'Redondo', quadrado: 'Quadrado',
  retangular: 'Retangular', triangulo: 'Triângulo', diamante: 'Diamante', coracao: 'Coração',
};

export const TEMPERAMENTO_LABELS: Record<Temperamento, string> = {
  colerico: 'Colérico', sanguineo: 'Sanguíneo', melancolico: 'Melancólico', fleumatico: 'Fleumático',
};

export const TEMPERAMENTO_DESC: Record<Temperamento, string> = {
  colerico:    'Determinado, líder, assertivo. Busca poder e respeito.',
  sanguineo:   'Carismático, social, expressivo. Busca atenção e vibração.',
  melancolico: 'Analítico, profundo, refinado. Busca elegância e significado.',
  fleumatico:  'Calmo, prático, confiável. Busca conforto e simplicidade.',
};

export const TIPO_FIO_LABELS: Record<TipoFio, string> = {
  liso_1a: 'Liso 1A — Ultra Liso', liso_1b: 'Liso 1B — Liso com Corpo',
  ondulado_2a: 'Ondulado 2A — Ondas Suaves', ondulado_2b: 'Ondulado 2B — Ondas Médias', ondulado_2c: 'Ondulado 2C — Ondas Pronunciadas',
  crespo_3a: 'Crespo 3A — Cachos Abertos', crespo_3b: 'Crespo 3B — Cachos Definidos', crespo_3c: 'Crespo 3C — Cachos Fechados',
  afro_4a: 'Afro 4A — Coils Abertos', afro_4b: 'Afro 4B — Coils em Z', afro_4c: 'Afro 4C — Coils Densos',
};

export const TIPO_FIO_GRUPO_LABELS: Record<string, string> = {
  liso: 'Liso', ondulado: 'Ondulado', crespo: 'Crespo', afro: 'Afro',
};

export const OBJETIVO_LABELS: Record<ObjetivoImagem, string> = {
  executivo: 'Executivo', casual: 'Casual Moderno', artistico: 'Artístico', esportivo: 'Esportivo',
};

export const ESTILO_LABELS: Record<EstiloVisual, string> = {
  classico: 'Clássico', contemporaneo: 'Contemporâneo', rebelde: 'Rebelde',
  romantico: 'Romântico', boho: 'Boho', esportivo: 'Esportivo', streetwear: 'Streetwear',
};
