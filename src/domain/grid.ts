import { addDays, getWeekday } from './date'

/**
 * Representa un día en el grid de la aplicación.
 * Cada día tiene una fecha y un indicador de si es un día futuro o no.
 * Si es un día futuro, el color de fondo de ese día será del mismo color del fondo, para que no se pueda ver.
 */
export type GridDay = {
  date: string
  isFuture: boolean
}

/**
 * Representa la cuadrícula de días en la aplicación.
 * Es una matriz bidimensional de GridDay, donde cada submatriz representa una semana.
 * Cada GridDay contiene la fecha y un indicador de si es un día futuro.
 * El grid se organiza de manera que cada semana comienza en lunes y termina en domingo.
 * El grid se ordena de la semana más antigua a la más reciente.
 * El grid puede contener días de meses anteriores o posteriores para completar las semanas.
 */
export type Grid = GridDay[][]

/**
 * Construye la cuadrícula de las últimas N semanas hasta hoy, con semanas de lunes a domingo
 * @param today Fecha de hoy en formato "AAAA-MM-DD", según el dispositivo.
 *   Se recibe como parámetro (en lugar de leer el reloj) para que la función sea pura y testeable.
 * @param weeks El número de semanas a incluir en la cuadrícula.
 * @returns La cuadrícula de días.
 */
export function buildGrid(today: string, weeks: number): Grid {
  const currentMonday = addDays(today, -getWeekday(today))
  const firstMonday = addDays(currentMonday, -7 * (weeks - 1))

  const grid: Grid = []
  for (let week = 0; week < weeks; week++) {
    const weekDays: GridDay[] = []
    for (let day = 0; day < 7; day++) {
      const date = addDays(firstMonday, week * 7 + day)
      weekDays.push({ date, isFuture: date > today })
    }
    grid.push(weekDays)
  }
  return grid
}
