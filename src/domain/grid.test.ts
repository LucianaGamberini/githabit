import { describe, it, expect } from 'vitest'
import { buildGrid } from './grid'

describe('buildGrid', () => {
  const grid = buildGrid('2026-12-31', 2)
  it('Tiene tantas semanas como se pide', () => {
    expect(grid.length).toBe(2)
  })
  it('Cada semana tiene 7 días', () => {
    expect(grid[0].length).toBe(7)
  })
  it('El primer día de la primera semana es lunes', () => {
    expect(grid[0][0].date).toBe('2026-12-21')
  })
  it('La última semana contiene el hoy', () => {
    expect(grid[1][3].date).toBe('2026-12-31')
  })
  it('Hoy no es un día futuro', () => {
    expect(grid[1][3].isFuture).toBe(false)
  })
  it('Mañana es un día futuro', () => {
    expect(grid[1][4].isFuture).toBe(true)
  })
})
