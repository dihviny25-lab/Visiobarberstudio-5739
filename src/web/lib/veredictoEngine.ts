import {
  CORTES_POR_PERFIL,
  EXCECOES_VISAGISMO,
  AJUSTE_TIPO_FIO,
  AJUSTE_OBJETIVO,
  ESTILOS_INFO,
  type FormatoRosto,
  type Temperamento,
  type TipoFio,
  type ObjetivoImagem,
  type EstiloVisual,
} from '../constantes';
import type { Veredito, Cliente } from '../types';

// Detecta o estilo visual mais compatível com o perfil do cliente
function detectarEstilo(
  temperamento: Temperamento,
  objetivo: ObjetivoImagem,
  estiloManual?: EstiloVisual
): EstiloVisual {
  if (estiloManual) return estiloManual;
  // Mapeamento temperamento + objetivo → estilo mais provável
  if (objetivo === 'executivo') {
    return temperamento === 'melancolico' ? 'classico' : 'classico';
  }
  if (objetivo === 'esportivo') return 'esportivo';
  if (objetivo === 'artistico') {
    return temperamento === 'sanguineo' ? 'boho' : 'rebelde';
  }
  // casual
  if (temperamento === 'colerico') return 'contemporaneo';
  if (temperamento === 'sanguineo') return 'streetwear';
  if (temperamento === 'melancolico') return 'romantico';
  return 'contemporaneo';
}

export function gerarVeredito(cliente: Cliente): Veredito {
  const formato = (cliente.formatoRosto ?? 'oval') as FormatoRosto;
  const temperamento = (cliente.temperamento ?? 'sanguineo') as Temperamento;
  const tipoFio = (cliente.tipoFio ?? 'liso_1b') as TipoFio;
  const objetivo = (cliente.objetivoImagem ?? 'casual') as ObjetivoImagem;

  const estiloDetectado = detectarEstilo(temperamento, objetivo, cliente.estiloVisual);

  // Base: cortes por formato + temperamento
  let cortes = [...CORTES_POR_PERFIL[formato][temperamento]];

  // Enriquecer com cortes do estilo detectado se não estiverem já presentes
  const estiloInfo = ESTILOS_INFO[estiloDetectado];
  if (estiloInfo) {
    for (const c of estiloInfo.cortesPrincipais) {
      if (!cortes.includes(c) && cortes.length < 3) cortes.push(c);
    }
    // Substituir o último corte genérico pelo primeiro do estilo se não houver overlap
    if (!cortes.some(c => estiloInfo.cortesPrincipais.includes(c))) {
      cortes[2] = estiloInfo.cortesPrincipais[0];
    }
  }

  cortes = cortes.slice(0, 3);

  const chaveExcecao = `${formato}_${temperamento}`;
  const excecoes = EXCECOES_VISAGISMO[chaveExcecao] ?? [];
  const ajusteFio = AJUSTE_TIPO_FIO[tipoFio];
  const ajusteObjetivo = AJUSTE_OBJETIVO[objetivo];

  return {
    id: crypto.randomUUID(),
    clienteId: cliente.id,
    cortes,
    excecoes,
    ajusteFio,
    ajusteObjetivo,
    estiloDetectado,
    dataVeredito: new Date().toISOString(),
    fotoAntes: cliente.fotoBase64,
  };
}
