import type { Habit } from '../domain/habit'
import type { CheckIn } from '../domain/check-in'

import type { HabitRepository } from '../application/habit-repository'

const HABITS_KEY = 'githabit:habits'
const CHECK_INS_KEY = 'githabit:checkins'

export class LocalStorageHabitRepository implements HabitRepository {
  async getHabits(): Promise<Habit[]> {
    const habitsJson = localStorage.getItem(HABITS_KEY) ?? '[]'
    return JSON.parse(habitsJson) as Habit[]
  }

  async saveHabit(habit: Habit): Promise<void> {
    const habits = await this.getHabits()
    const index = habits.findIndex((h) => h.id === habit.id)
    if (index !== -1) {
      habits[index] = habit
    } else {
      habits.push(habit)
    }
    localStorage.setItem(HABITS_KEY, JSON.stringify(habits))
  }

  private async getAllCheckIns(): Promise<CheckIn[]> {
    const checkInsJson = localStorage.getItem(CHECK_INS_KEY) ?? '[]'
    return JSON.parse(checkInsJson) as CheckIn[]
  }

  async getCheckIns(from: string, to: string): Promise<CheckIn[]> {
    const allCheckIns = await this.getAllCheckIns()
    return allCheckIns.filter(
      (checkIn) => checkIn.date >= from && checkIn.date <= to,
    )
  }

  async addCheckIn(checkIn: CheckIn): Promise<void> {
    const allCheckIns = await this.getAllCheckIns()

    const alreadyExists = allCheckIns.some(
      (existingCheckIn) =>
        existingCheckIn.habitId === checkIn.habitId &&
        existingCheckIn.date === checkIn.date,
    )

    if (alreadyExists) {
      return
    }
    allCheckIns.push(checkIn)
    localStorage.setItem(CHECK_INS_KEY, JSON.stringify(allCheckIns))
  }

  async removeCheckIn(habitId: string, date: string): Promise<void> {
    const allCheckIns = await this.getAllCheckIns()
    const filteredCheckIns = allCheckIns.filter(
      (checkIn) => !(checkIn.habitId === habitId && checkIn.date === date),
    )
    localStorage.setItem(CHECK_INS_KEY, JSON.stringify(filteredCheckIns))
  }
}
