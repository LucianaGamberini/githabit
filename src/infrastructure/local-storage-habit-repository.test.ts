// @vitest-environment happy-dom

import { LocalStorageHabitRepository } from './local-storage-habit-repository'
import type { Habit } from '../domain/habit'

import type { CheckIn } from '../domain/check-in'

import { describe, it, expect, beforeEach } from 'vitest'

const reading: Habit = {
  id: 'abc123',
  name: 'Leer 10 páginas diarias',
  color: '#226ec5',
  createdAt: '2027-01-01',
  archivedAt: null,
}

const checkInJan1: CheckIn = {
  habitId: reading.id,
  date: '2027-01-01',
}

const checkInJan5: CheckIn = {
  habitId: reading.id,
  date: '2027-01-05',
}

const checkInJan10: CheckIn = {
  habitId: reading.id,
  date: '2027-01-10',
}

describe('LocalStorageHabitRepository', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('devuelve una lista vacía si no hay hábitos guardados', async () => {
    const repository = new LocalStorageHabitRepository()
    expect(await repository.getHabits()).toEqual([])
  })

  it('devuelve el hábito después de guardarlo', async () => {
    const repository = new LocalStorageHabitRepository()
    await repository.saveHabit(reading)
    expect(await repository.getHabits()).toEqual([reading])
  })

  it('reemplaza el hábito si ya existe uno con el mismo id', async () => {
    const repository = new LocalStorageHabitRepository()
    await repository.saveHabit(reading)
    const readingUpdated = { ...reading, color: '#6e4b1a' }
    await repository.saveHabit(readingUpdated)
    expect(await repository.getHabits()).toEqual([readingUpdated])
  })

  it('devuelve los check-ins de un rango de fechas, incluyendo las fechas extremas', async () => {
    const repository = new LocalStorageHabitRepository()
    await repository.addCheckIn(checkInJan1)
    await repository.addCheckIn(checkInJan5)
    await repository.addCheckIn(checkInJan10)
    const checkIns = await repository.getCheckIns('2027-01-01', '2027-01-05')
    expect(checkIns).toEqual([checkInJan1, checkInJan5])
  })

  it('no duplica un check-in del mismo hábito y día', async () => {
    // 1. Preparar
    const repository = new LocalStorageHabitRepository()

    // 2. Actuar: agregar EL MISMO check-in dos veces
    await repository.addCheckIn(checkInJan1)
    await repository.addCheckIn(checkInJan1)

    // 3. Comprobar
    const checkIns = await repository.getCheckIns('2027-01-01', '2027-01-01')
    expect(checkIns).toEqual([checkInJan1])
  })

  it('borra solo el check-in del hábito y día indicados', async () => {
    // 1. Preparar: dos check-ins guardados
    const repository = new LocalStorageHabitRepository()
    await repository.addCheckIn(checkInJan1)
    await repository.addCheckIn(checkInJan5)

    // 2. Actuar: borrar el del 01
    await repository.removeCheckIn(checkInJan1.habitId, checkInJan1.date)

    // 3. Comprobar
    const checkIns = await repository.getCheckIns('2027-01-01', '2027-01-05')
    expect(checkIns).toEqual([checkInJan5])
  })
})
