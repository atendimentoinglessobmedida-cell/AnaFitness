// Phase 4: non-destructive migration preview. No storage writes here.
type Row = readonly [string, ...unknown[]];
type MapData = Record<string, unknown>;
type LegacyState = MapData & { exerciseEdits?: MapData; weekChecks?: MapData; schemaVersion?: number };
type Resolve = (week: string, day: number) => readonly Row[] | undefined;
export const SCHEMA_VERSION = 2;
const firstWeek = '2026-11-16';
const normalize = (s: string) => s.normalize('NFC').trim().toLocaleLowerCase('pt-BR');
export function exerciseId(name: string): string {
 return encodeURIComponent(normalize(name));
}
export function previewMigration(input: LegacyState, resolve: Resolve) {
 const edits: MapData = {}, checks: MapData = {};
 const unresolved: { map: string; key: string; reason: string }[] = [];
 const convert = (source: MapData, target: MapData, map: string) => {
  for (const [key,value] of Object.entries(source)) {
   const match = /^(?:(\d{4}-\d{2}-\d{2}):)?([0-6]):(\d+)$/.exec(key);
   if (!match) { unresolved.push({map,key,reason:'Chave não reconhecida'}); continue; }
   const week=match[1] || firstWeek, day=Number(match[2]), index=Number(match[3]);
   const rows=resolve(week,day);
   if (!rows?.[index]) { unresolved.push({map,key,reason:'Plano histórico indisponível'}); continue; }
   const name=rows[index][0];
   const recorded=typeof value==='object' && value!==null && 'name' in value ? (value as {name:unknown}).name : undefined;
   if (typeof recorded==='string' && normalize(recorded)!==normalize(name)) {
    unresolved.push({map,key,reason:'Nome registrado diverge da posição histórica'}); continue;
   }
   const id=exerciseId(name);
   if(rows.filter(row=>exerciseId(row[0])===id).length!==1) {
    unresolved.push({map,key,reason:'Exercício duplicado; identidade ambígua'}); continue;
   }
   const next=week+':'+day+':'+id;
   if(Object.prototype.hasOwnProperty.call(target,next)) {
    unresolved.push({map,key,reason:'Colisão de identidade'}); continue;
   }
   target[next]=structuredClone(value);
  }
 };
 convert(input.exerciseEdits||{},edits,'exerciseEdits');
 convert(input.weekChecks||{},checks,'weekChecks');
 return {schemaVersion:SCHEMA_VERSION,ready:unresolved.length===0,exerciseEdits:edits,weekChecks:checks,unresolved,legacy:structuredClone(input)};
}
