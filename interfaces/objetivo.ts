import { ICriarReferencia, IReferencia, IUpdateReferencia } from "./referencia";

export interface IObjetivo {
  id: number;
  titulo: string;
  descricao: string;
  anotacao: string;
  concluido: boolean;
  ordem: number;
  referencias?: IReferencia[];
}

export interface ICriarObjetivo {
  titulo: string;
  descricao?: string;
  anotacao?: string;
  concluido: boolean;
  ordem: number;
  referencias?: ICriarReferencia[];
}

export interface IUpdateObjetivo {
  titulo?: string;
  descricao?: string;
  anotacao?: string;
  concluido?: boolean;
  ordem?: number;
  referencias?: IUpdateReferencia[];
}
