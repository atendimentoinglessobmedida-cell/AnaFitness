import {test} from 'node:test';
import assert from 'node:assert/strict';
import {reviewWeek} from '../src/weeklyReview';
test('só compara séries completas e não inventa evolução',()=>{
 assert.match(reviewWeek([],'2026-12-28'),/não é possível/);
 const rows=[
 {week:'2026-12-21',day:1,name:'Leg press',load:20,reps:12},
 {week:'2026-12-28',day:1,name:'Leg press',load:25,reps:12},
 {week:'2026-12-28',day:2,name:'Puxada',load:10,reps:null}
 ];
 const report=reviewWeek(rows,'2026-12-28');
 assert.match(report,/1 séries registradas/);
 assert.match(report,/20 → 25 kg × 12 reps/);
 assert.doesNotMatch(report,/Puxada/);
});
