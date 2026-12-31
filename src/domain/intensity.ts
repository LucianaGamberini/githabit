export type IntensityLevel = 0 | 1 | 2 | 3 | 4

/**
 * Calcula el nivel de intensidad basado en el número de hábitos completados y el número total de hábitos.
 * Devuelve un número entero entre 0 y 4, donde:
 * - 0: No se completó ningún hábito o no hay hábitos.
 * - 1: Se completó menos del 33% de los hábitos.
 * - 2: Se completó entre el 33% y menos del 66% de los hábitos.
 * - 3: Se completó entre el 66% y menos del 100% de los hábitos.
 * - 4: Se completó el 100% de los hábitos.
 *
 * @param completedHabits - Número de hábitos completados.
 * @param totalHabits - Número total de hábitos.
 * @returns Nivel de intensidad (0 a 4).
 * @throws Error si completedHabits es negativo o mayor que totalHabits.
 */
export function getIntensityLevel(
  completedHabits: number,
  totalHabits: number,
): IntensityLevel {
  if (completedHabits < 0) {
    throw new Error('El número de hábitos no puede ser negativo')
  }
  if (completedHabits > totalHabits) {
    throw new Error(
      'El número de hábitos cumplidos no puede ser mayor que el número de hábitos',
    )
  }
  if (totalHabits === 0) {
    return 0
  }
  if (completedHabits === 0) {
    return 0
  }
  const ratio = completedHabits / totalHabits
  if (ratio === 1) {
    return 4
  }
  if (ratio >= 0.66) {
    return 3
  }
  if (ratio >= 0.33) {
    return 2
  }
  return 1
}
