import type { Habit } from '../domain/habit'
import type { CheckIn } from '../domain/check-in'

/**
 * Contrato (el "enchufe") para guardar y leer hábitos y check-ins.
 * Lo implementan localStorage y Supabase; la app solo conoce esta interfaz.
 * Todas las operaciones son asíncronas para que cualquier almacenamiento pueda implementarla.
 */
export interface HabitRepository {
  /**
   * Obtiene todos los hábitos del almacenamiento, incluidos los archivados.
   * Decidir cuáles cuentan cada día es tarea de la app, no del repositorio.
   * @returns Una promesa que se resuelve con la lista de hábitos.
   */
  getHabits(): Promise<Habit[]>

  /**
   * Guarda un hábito. Si ya existe uno con el mismo id, lo reemplaza; si no, lo crea.
   * @param habit - El hábito a guardar.
   * @returns Una promesa que se resuelve cuando el hábito quedó guardado.
   */
  saveHabit(habit: Habit): Promise<void>

  /**
   * Obtiene los check-ins de todos los hábitos entre dos fechas, ambas incluidas.
   * @param from - Fecha de inicio ("AAAA-MM-DD").
   * @param to - Fecha de fin ("AAAA-MM-DD").
   * @returns Una promesa que se resuelve con la lista de check-ins de ese rango.
   */
  getCheckIns(from: string, to: string): Promise<CheckIn[]>

  /**
   * Agrega un check-in (marca un hábito como cumplido en un día).
   * @param checkIn - El check-in a agregar.
   * @returns Una promesa que se resuelve cuando el check-in quedó guardado.
   */
  addCheckIn(checkIn: CheckIn): Promise<void>

  /**
   * Elimina el check-in de un hábito en un día (lo desmarca).
   * @param habitId - El id del hábito.
   * @param date - El día del check-in a eliminar ("AAAA-MM-DD").
   * @returns Una promesa que se resuelve cuando el check-in quedó eliminado.
   */
  removeCheckIn(habitId: string, date: string): Promise<void>
}
