import type { AgendaItem } from './views/agenda';
import type {ProductData} from './productWeek';
export interface ExerciseEdit { name?: string; sets?: string; reps?: string; load?: string; loadUnit?: string; dose?: string; interval?: string; previousCompleted?: boolean }
export type ExerciseRow = [name:string,dose:string,id?:string];
export interface Profile { name:string; age?:string; goal?:string; weight?:string; waist?:string; height?:string; days?:string; routine?:string }
export interface Activity { date:string; name:string; minutes:string; effort:string; notes?:string }
export interface Meal { date:string; type:string; description:string }
export interface Measurement { date:string; weight:string; waist?:string; notes?:string }
export interface HealthNote { date:string; type:string; description:string }
export interface HealthMetric { date:string; category:string; name:string; value:string; unit:string; notes?:string }
export interface LegacyHistory { exerciseEdits:Record<string,ExerciseEdit>; weekChecks:Record<string,boolean>; unresolvedEdits:Record<string,ExerciseEdit>; unresolvedChecks:Record<string,boolean> }
export type Feeling = 'facil'|'ok'|'pesado'|'dor';
export interface LoadLogEntry { key:string; date:string; week:string; name:string; load:number; sets:number; reps:string; fb?:Feeling }
export interface Challenge10k {
  start: string;
  friday: Record<number, boolean>;
  logs: Record<string, {metrics: Record<string, string>; completed: boolean; savedAt: string}>;
}

export interface AppState { weightChallenge?:{start:string}; challenge10k?:Challenge10k; agenda?:AgendaItem[]; productV2?:ProductData; loadLog?:LoadLogEntry[]; profile:Profile; workouts:Activity[]; measurements:Measurement[]; meals:Meal[]; notes:HealthNote[]; plan:unknown[]; tab:string; schemaVersion?:number; weekChecks:Record<string,boolean>; exerciseEdits:Record<string,ExerciseEdit>; extraExercises:Record<string,ExerciseRow[]>; weekRestDays:Record<string,number>; settings?:{defaultRest?:number; swaps?:Record<string,[number,number][]>}; healthMetrics?:HealthMetric[]; lipedemaLogs?:Record<string,string>[]; legacyHistoryV1?:LegacyHistory; anaPreviousWeekBackup?:{exerciseEdits:Record<string,ExerciseEdit>;weekChecks:Record<string,boolean>}; anaDec14LongPlanApplied?:boolean }
