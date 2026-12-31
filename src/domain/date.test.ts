import { describe, it, expect } from 'vitest'
import { addDays, getWeekday } from './date'

describe('addDays', () => {
  it('suma un día dentro del mismo mes', () => {
    expect(addDays('2026-12-10', 1)).toBe('2026-12-11')
  })
  it('pasa al mes siguiente al sumar un día al último día del mes', () => {
    expect(addDays('2026-01-31', 1)).toBe('2026-02-01')
  })
  it('pasa al año siguiente al sumar un día al último día del año', () => {
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01')
  })
  it('no pasa al siguiente mes, si es año bisiesto y se suma un día al 28 de febrero', () => {
    expect(addDays('2024-02-28', 1)).toBe('2024-02-29')
  })
  it('pasa al siguiente mes, si no es año bisiesto y se suma un día al 28 de febrero', () => {
    expect(addDays('2023-02-28', 1)).toBe('2023-03-01')
  })
  it('retrocede un año al restar un día al primer día del año', () => {
    expect(addDays('2026-01-01', -1)).toBe('2025-12-31')
  })
})

describe('getWeekday', () => {
  it('devuelve 0 para un lunes (primer día de la semana)', () => {
    expect(getWeekday('2026-12-28')).toBe(0)
  })
  it('devuelve 3 para un jueves (mitad de la semana)', () => {
    expect(getWeekday('2026-12-31')).toBe(3)
  })
  it('devuelve 6 para un domingo (último día de la semana)', () => {
    expect(getWeekday('2027-01-03')).toBe(6)
  })
  it('vuelve a 0 en el lunes que sigue a un domingo', () => {
    expect(getWeekday('2027-01-04')).toBe(0)
  })
})
