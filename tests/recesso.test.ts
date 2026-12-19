import {test} from 'node:test';
import assert from 'node:assert/strict';
import {applyRecesso,recessoDay} from '../src/data/planoRecesso';
import type {PlanDay} from '../src/data/plano';
const base=Array.from({length:7},(_,i):PlanDay=>[String(i),'Plano original',[['Original','1 × 10']],'Nota']);
test('praia até quarta e academia na quinta',()=>{
 assert.deepEqual(recessoDay('2026-12-14',6)?.[1],[]);
 for(const d of [0,1,2])assert.doesNotMatch(JSON.stringify(recessoDay('2026-12-21',d)),/Leg press|Bicicleta ergométrica/);
 for(const d of [0,1,2])assert.match(JSON.stringify(recessoDay('2026-12-21',d)),/Dead bug|Prancha/);
 assert.equal(recessoDay('2026-12-21',3)?.[0],'Bike + inferiores curtos');
 assert.equal(recessoDay('2026-12-21',5)?.[0],'Superiores');
 assert.equal(recessoDay('2027-01-04',2)?.[0],'Bike leve + mobilidade');
 assert.equal(recessoDay('2027-01-04',3),undefined);
});
test('protege dia existente e deixa semanas sem recesso intactas',()=>{
 const result=applyRecesso('2026-12-21',base,d=>d===1);
 assert.equal(result[1],base[1]);
 assert.notEqual(result[0],base[0]);
 assert.deepEqual(applyRecesso('2027-01-11',base,()=>false),base);
 assert.equal(base[0][1],'Plano original');
});