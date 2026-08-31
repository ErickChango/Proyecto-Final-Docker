export interface Game {
  id?: number;
  titulo: string;
  tipo: string;
  anio: number;
  calificacion?: number;
  visto: boolean;
  fechaCreacion?: string;
  fechaActualizacion?: string;
}
