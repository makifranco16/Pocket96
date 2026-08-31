export type Difficulty = 'easy' | 'medium' | 'hard';
export type RepeatType = 'none' | 'daily' | 'weekdays' | 'weekly';
export type ChallengeType = 'none' | 'hold' | 'code' | 'math';
export type Mood = 'happy' | 'neutral' | 'sad';

export interface Task { id: string; title: string; completed: boolean; date: string; createdAt: string; completedAt: string | null; difficulty: Difficulty; batteryReward: number }
export interface Reminder { id: string; title: string; notes: string; scheduledAt: string; repeatType: RepeatType; challengeType: ChallengeType; notificationId: string | null; enabled: boolean; createdAt: string }
export interface DiaryEntry { id: string; date: string; content: string; mood: Mood; createdAt: string; updatedAt: string }
export interface PetState { name: string; energy: number; happiness: number; level: number; experience: number; lastUpdatedAt: string }
export interface Settings { sound: boolean; haptics: boolean; contrast: 'low' | 'normal' | 'high'; clock24: boolean }
export interface StreakState { count: number; lastCompletionDate: string | null }
export interface PocketData { tasks: Task[]; reminders: Reminder[]; diary: DiaryEntry[]; pet: PetState; settings: Settings; streak: StreakState; battery: number }
export type ModuleName = 'home' | 'tasks' | 'reminders' | 'diary' | 'pet' | 'settings';
