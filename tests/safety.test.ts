import {test} from 'node:test';
import assert from 'node:assert/strict';
import {STORAGE_KEY, backup, loadStoredState, parseImportedBackup, saveStoredState} from '../src/backup';
import {syncAction} from '../src/syncDecision';
import {weeks} from '../src/data/plano';

const entries = new Map<string,string>();
Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: {
  getItem:(key:string)=>entries.get(key)??null,
  setItem:(key:string,value:string)=>entries.set(key,value),
}});

test('restauro preserva cópia local e carrega os registros escolhidos',()=>{
  const original = {profile:{name:'Pessoa fictícia'},workouts:[{name:'Treino'}],measurements:[],meals:[],notes:[],plan:[],weekChecks:{}};
  saveStoredState(original);
  backup('import');
  const restored = {...original, workouts:[{name:'Outro treino'}]};
  saveStoredState(restored);
  assert.deepEqual(loadStoredState(),restored);
  assert.ok([...entries].some(([key,value])=>key.startsWith(STORAGE_KEY+'-backup-')&&JSON.parse(value).workouts[0]?.name==='Treino'));
  assert.throws(()=>saveStoredState({profile:[]}));
  assert.deepEqual(loadStoredState(),restored);
});

test('avançar semana preserva limites e cardio histórico tem início configurável',async()=>{
  const plan = await import('../src/planState');
  plan.shiftWeek(-99);
  assert.equal(plan.weekKey(),weeks[0]);
  assert.equal(plan.activePlan().slice(5).flatMap(d=>d[2]).some(x=>x[0]==='Esteira — caminhada inclinada'),false);
  plan.shiftWeek(1);
  assert.equal(plan.weekKey(),weeks[1]);
  assert.equal(plan.getSelectedDay(),0);
  assert.equal(plan.activePlan().slice(5).flatMap(d=>d[2]).filter(x=>x[0]==='Esteira — caminhada inclinada').length,1);
  assert.equal(plan.activePlan(weeks[3]).slice(5).flatMap(d=>d[2]).some(x=>x[0]==='Esteira — caminhada inclinada'),false);
  plan.shiftWeek(3);
  assert.equal(plan.weekKey(),'2026-12-14');
  assert.equal(plan.activePlan().slice(5).flatMap(d=>d[2]).some(x=>x[0]==='Esteira — caminhada inclinada'),false);
  assert.ok(plan.activePlan()[5][2].some(x=>x[0]==='Bicicleta ou elíptico — cardio'));
  assert.ok(plan.activePlan()[6][2].every(x=>/opcional/i.test(x[0]+' '+x[1])));
  plan.shiftWeek(99);
  assert.equal(plan.weekKey(),weeks.at(-1));
  assert.equal(plan.planHasEnded(new Date(2027,1,28,12)),false);
  assert.equal(plan.planHasEnded(new Date(2027,2,1,12)),true);
});

test('sincronização distingue conflito de envio seguro',()=>{
  assert.equal(syncAction('anterior',true,'novo'),'conflict');
  assert.equal(syncAction('anterior',false,'novo'),'pull');
  assert.equal(syncAction('atual',true,'atual'),'push');
  assert.equal(syncAction('atual',false,'atual'),'keep');
});

test('a validação da importação usa a mesma estrutura do armazenamento', () => {
  const valid = {profile:{name:'Pessoa fictícia'},workouts:[],measurements:[],meals:[],notes:[],plan:[],weekChecks:{}};
  assert.deepEqual(parseImportedBackup(JSON.stringify(valid)), valid);
  assert.throws(() => parseImportedBackup(JSON.stringify({...valid, loadLog:{}})), /inválido/);
  assert.throws(() => parseImportedBackup(JSON.stringify({...valid, anaPreviousWeekBackup:[]})), /inválido/);
});
