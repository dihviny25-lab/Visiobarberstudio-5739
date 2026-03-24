import type { FormatoRosto, Temperamento, TipoFio, ObjetivoImagem } from './constantes';

export interface Cliente {
  id: string;
  nome: string;
  whatsapp: string;
  dataNascimento: string;
  // Visagismo
  formatoRosto?: FormatoRosto;
  temperamento?: Temperamento;
  tipoFio?: TipoFio;
  objetivoImagem?: ObjetivoImagem;
  // Foto capturada
  fotoBase64?: string;
  // Meta
  criadoEm: string;
  atualizadoEm: string;
  totalVereditos: number;
}

export interface Veredito {
  id: string;
  clienteId: string;
  cortes: string[]; // IDs dos cortes de constantes.ts
  excecoes: string[];
  ajusteFio: string;
  ajusteObjetivo: string;
  dataVeredito: string;
  fotoAntes?: string;
}

export interface BarberProfile {
  nome: string;
  nivel: 'Junior' | 'Master' | 'Expert';
}
