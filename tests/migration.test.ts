import {test} from 'node:test';
import assert from 'node:assert/strict';
import {migrateState,planForWeek,stableKey} from '../src/migrations';
import {weeks} from '../src/data/plano';
test('migração preserva valores e histórico sem modificar entrada',()=>{
 const row=planForWeek(0)[0][2][0];
 const edit={name:row[0],sets:'3',reps:'12',load:'17',interval:'90 s'};
 const old={anaScheduleNov17Applied:true,exerciseEdits:{'0:0':edit,'0:999':{name:'Fictício',load:'9'}},weekChecks:{[weeks[0]+':0:0']:true,[weeks[0]+':0:999']:true},meals:[{description:'Teste'}],measurements:[{weight:'70'}]};
 const snapshot=structuredClone(old),next=migrateState(old),key=stableKey(weeks[0],0,row);
 assert.deepEqual(old,snapshot);assert.deepEqual(next.exerciseEdits[key],edit);assert.equal(next.weekChecks[key],true);assert.deepEqual(next.legacyHistoryV1.exerciseEdits,old.exerciseEdits);assert.deepEqual(next.legacyHistoryV1.unresolvedChecks,{[weeks[0]+':0:999']:true});assert.deepEqual(next.meals,old.meals);assert.deepEqual(next.measurements,old.measurements);assert.deepEqual(migrateState(next),next);
});
test('dezembro possui semanas e sete dias',()=>{const indices=weeks.map((w,i)=>w.startsWith('2026-12')?i:-1).filter(i=>i>=0);assert.ok(indices.length>=4);for(const i of indices){assert.equal(planForWeek(i).length,7);for(const d of planForWeek(i))assert.ok(d[2].length>0);}});
test('semana de 14/12 concentra sessões longas na quinta e sábado e deixa domingo opcional',()=>{
 const plan=planForWeek(weeks.indexOf('2026-12-14'));
 assert.ok(plan[3][2].length>=10);
 assert.ok(plan[5][2].length>=11);
 assert.match(plan[3][1],/Treino longo/);
 assert.match(plan[5][1],/Treino longo/);
 assert.match(plan[6][1],/Opcional/);
 assert.ok(plan[6][2].every(row=>/opcional/i.test(row[0]+' '+row[1])));
 assert.equal(plan[6][2].some(row=>/HIIT/i.test(row[0])),false);
});
test('versão desconhecida não é sobrescrita',()=>assert.throws(()=>migrateState({schemaVersion:99})));
