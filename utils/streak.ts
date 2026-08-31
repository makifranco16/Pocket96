import { localDateKey, isYesterday } from './dates';
import { StreakState } from '@/types';
export function completeStreak(current: StreakState, now = new Date()): StreakState { const today=localDateKey(now); if(current.lastCompletionDate===today) return current; return { count: current.lastCompletionDate && isYesterday(current.lastCompletionDate,today) ? current.count+1 : 1, lastCompletionDate:today }; }
export function currentStreak(current: StreakState, now = new Date()) { if(!current.lastCompletionDate) return 0; const today=localDateKey(now); return current.lastCompletionDate===today || isYesterday(current.lastCompletionDate,today) ? current.count : 0; }
