
import type {PlanDay} from './plano';
type Session = [string,string[][],string];
const off:Session=['Descanso ou caminhada leve',[],'Descanso é válido. Se quiser se mover, caminhe 15–20 min em ritmo confortável.'];
const bike:Session=['Bike leve + mobilidade',[
 ['Bicicleta ergométrica — ritmo contínuo','20–25 min, ritmo conversável'],
 ['Mobilidade de tornozelos sentada','2 × 10 por lado'],
 ['Mobilidade suave de quadril','2 × 8 por lado'],
],'Se houver aula de Bike Indoor, ela pode substituir a bicicleta; mantenha esforço moderado.'];
const lower:Session=['Bike + inferiores curtos',[
 ['Bicicleta ergométrica — aquecimento','5–8 min, leve'],
 ['Leg press 45°','2 × 10–12'],['Hip thrust na máquina','2 × 10–12'],
 ['Cadeira flexora','2 × 10–12'],
],'Se houver Bike Indoor, ela substitui a bicicleta. Use carga já tolerada e deixe 2–3 repetições em reserva.'];
const upper:Session=['Superiores',[
 ['Chest press na máquina','2 × 10–12'],['Puxada frontal neutra','2 × 10–12'],
 ['Remada com apoio para o peito','2 × 10–12'],['Tríceps na corda','2 × 12'],
],'Aqueça 5 min. Mantenha o esforço confortável, com 2–3 repetições em reserva.'];
const full:Session=['Corpo inteiro',[
 ['Leg press 45°','2 × 10–12'],['Hip thrust na máquina','2 × 10–12'],
 ['Chest press na máquina','2 × 10–12'],['Remada com apoio para o peito','2 × 10–12'],
],'Aqueça 5 min. Na primeira volta à academia, mantenha leve; não tente compensar treinos nem aumentar a carga.'];
const plans:Record<string,Partial<Record<number,Session>>>={
 '2026-12-14':{6:['Descanso',[],'Dia livre, sem treino.']},
 '2026-12-21':{
  0:['Praia · caminhada, trote e core',[
   ['Caminhada leve','5 min'],['Caminhada ritmada','5 × 3 min: 1 min de trote leve opcional + 2 min caminhando'],
   ['Caminhada leve de volta','3 min'],['Dead bug','2 × 8 por lado'],
  ],'Piso firme e plano. Pode caminhar o tempo todo em ritmo de conversa.'],
  1:['Praia · funcional e core',[
   ['Caminhada leve','5 min'],['Agachamento curto','2 × 10'],['Flexão na parede','2 × 8'],
   ['Ponte de glúteos','2 × 12'],['Bird dog','2 × 8 por lado'],['Prancha com joelhos apoiados','2 × 15 s'],
  ],'Peso corporal, sem saltos. Descanse 45–60 s entre séries.'],
  2:['Praia · cardio leve e core',[
   ['Caminhada leve','5 min'],['Caminhada ou trote','5 × 3 min: 30 s de trote opcional + 2 min e 30 s de caminhada'],
   ['Caminhada de volta','3 min'],['Dead bug','2 × 6 por lado'],
  ],'Mantenha o ritmo confortável em piso plano. Pode substituir o trote por caminhada.'],
  3:lower,
  4:['Braços em casa · 3 × 12',[
   'Rosca direta com barra',
   'Supino fechado com halteres no colchonete',
   'Rosca martelo sentada com halteres',
   'Tríceps testa com halteres no colchonete',
   'Rosca com halteres no banco inclinado',
   'Tríceps coice com halteres e peito apoiado no banco inclinado',
   'Elevação lateral sentada com halteres',
   'Rosca inversa com barra leve',
  ].map((name,i)=>[name,'3 × 12','bracos-natal-'+i]),
  'Aqueça 5 min. Descanse 60–90 s. Deixe 2–3 repetições em reserva. Registre kg por halter ou o total da barra com anilhas.'],
  5:upper,6:off,
 },
 '2026-12-28':{0:lower,1:upper,2:bike,3:off,4:off,5:full,6:off},
 '2027-01-04':{0:lower,1:upper,2:bike},
};
export const recessoDay = (week:string,day:number)=>plans[week]?.[day];
export function applyRecesso(week:string,base:PlanDay[],protectedDay:(day:number)=>boolean):PlanDay[]{
 return base.map((day,index):PlanDay=>{
  const replacement=recessoDay(week,index);
  return replacement&&!protectedDay(index)?[day[0],replacement[0],replacement[1].map(row=>[...row]),replacement[2]]:day;
 });
}
