import {test} from 'node:test';
import assert from 'node:assert/strict';
import {coreCircuit,showCoreCircuit} from '../src/data/coreCircuit';
test('circuito complementar conserva ordem, doses e descanso',()=>{
 assert.equal(coreCircuit.exercises.length,4);
 assert.deepEqual(coreCircuit.exercises.map(x=>x.dose),['15–20 repetições','12–15 repetições','20 repetições (10 por lado)','30–45 s']);
 assert.match(coreCircuit.rounds,/3 voltas; 4ª opcional/);
 assert.equal(coreCircuit.interval,'45–60 s ao final de cada volta');
 assert.equal(showCoreCircuit('2026-12-28',4),false);
 assert.equal(showCoreCircuit('2026-12-28',5),true);
});
