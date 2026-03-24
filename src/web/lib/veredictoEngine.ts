import {
  CORTES_POR_PERFIL,
  EXCECOES_VISAGISMO,
  AJUSTE_TIPO_FIO,
  AJUSTE_OBJETIVO,
  type FormatoRosto,
  type Temperamento,
  type TipoFio,
  type ObjetivoImagem,
} from '../constantes';
import type { Veredito, Cliente } from '../types';

export function gerarVeredito(cliente: Cliente): Veredito {
  const formato = cliente.formatoRosto ?? 'oval';
  const temperamento = cliente.temperamento ?? 'sanguineo';
  const tipoFio = cliente.tipoFio ?? 'liso';
  const objetivo = cliente.objetivoImagem ?? 'casual';

  // Busca cortes base pelo formato + temperamento
  const cortes = CORTES_POR_PERFIL[formato][temperamento].slice(0, 3);

  // Busca exceções de visagismo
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
    dataVeredito: new Date().toISOString(),
    fotoAntes: cliente.fotoBase64,
  };
}
