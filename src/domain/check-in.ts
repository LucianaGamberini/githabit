/**
 * Registro de que un hábito se cumplió en un día determinado.
 * Solo existe si se cumplió: si no hay check-in, ese día no se cumplió.
 * Cada hábito tiene como máximo un check-in por día (habitId + date es único).
 */
export type CheckIn = {
  /**
   * id del hábito al que pertenece el check-in, debe coincidir con un id de Habit
   */
  habitId: string
  /**
   * Día en que se cumplió el hábito, mismo formato que Habit.createdAt ("AAAA-MM-DD").
   */
  date: string
}
