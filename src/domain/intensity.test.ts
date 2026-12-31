import { describe, it, expect } from 'vitest'
import { getIntensityLevel } from './intensity'

describe('getIntensityLevel', () => {
  it('devuelve 1 si se cumplió algo pero menos de 33%', () => {
    expect(getIntensityLevel(1, 10)).toBe(1)
  })
  it('devuelve 2 si se cumplió desde 33% y menos de 66%', () => {
    expect(getIntensityLevel(1, 3)).toBe(2)
  })
  it('devuelve 3 si se cumplió desde 66% y menos de 100%', () => {
    expect(getIntensityLevel(2, 3)).toBe(3)
  })
  it('devuelve 4 si se cumplió el 100%', () => {
    expect(getIntensityLevel(4, 4)).toBe(4)
  })
  it('devuelve 0 si no se cumplió nada', () => {
    expect(getIntensityLevel(0, 4)).toBe(0)
  })
  it('devuelve 0 si no hay hábitos, evita dividir por 0', () => {
    expect(getIntensityLevel(0, 0)).toBe(0)
  })
  it('lanza error si los hábitos cumplidos están en negativo', () => {
    expect(() => getIntensityLevel(-1, 4)).toThrow(
      'El número de hábitos no puede ser negativo',
    )
  })
  it('lanza error si se cumplen más hábitos de los que existen', () => {
    expect(() => getIntensityLevel(5, 4)).toThrow(
      'El número de hábitos cumplidos no puede ser mayor que el número de hábitos',
    )
  })
})
