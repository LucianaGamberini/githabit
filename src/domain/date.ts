/**
 * Calcula la fecha resultante de sumar un número de días a una fecha dada.
 * La fecha se representa como un string en formato "AAAA-MM-DD".
 * Usar solo métodos con UTC en el nombre (getUTCDate, setUTCDate) para evitar problemas de zona horaria.
 * Días negativos restan días a la fecha.
 * @param date - Fecha de partida, en formato "AAAA-MM-DD".
 * @param days - número de días a sumar (puede ser negativo para restar días).
 * @returns - Fecha resultante, en formato "AAAA-MM-DD".
 */
export function addDays(date: string, days: number): string {
  const d = new Date(date + 'T00:00:00Z')
  d.setUTCDate(d.getUTCDate() + days)
  return d.toISOString().slice(0, 10)
}
