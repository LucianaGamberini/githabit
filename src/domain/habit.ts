/**
 * Definición del tipo de dato Habit, que representa un hábito en la aplicación.
 */
export type Habit = {
  id: string
  name: string
  color: string
  /**
   * Fecha de creación del hábito, en formato "AAAA-MM-DD".
   * Es un string y no un Date para evitar problemas con la zona horaria:
   * solo importa el día, no la hora.
   */
  createdAt: string
  /**
   * Fecha en que se archivó el hábito (mismo formato que createdAt).
   * Desde ese día deja de contar en la cuadrícula.
   * Es null si el hábito está activo.
   */
  archivedAt: string | null
}
