
import type {PlanDay} from './plano';
type Session = [string,string[][],string];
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
const recovery:Session=['Recuperação ativa',[
 ['Caminhada plana','15–20 min, ritmo conversável'],
 ['Mobilidade de tornozelos sentada','2 × 10 por lado'],
 ['Mobilidade suave de quadril','2 × 8 por lado'],
],'Opcional; se cansada, descanse. Sem corrida ou saltos, nem compensar sessões anteriores.'];
const lowerB:Session=['Inferiores B',[
 ['Bicicleta ergométrica — aquecimento','5 min, leve'],
 ['Cadeira flexora','2 × 10–12'],['Leg press 45°','2 × 10–12'],
 ['Glúteo na máquina','2 × 12'],['Cadeira abdutora','2 × 12'],['Panturrilha na máquina','2 × 12'],
],'Use carga tolerada, 2–3 repetições em reserva; 90–120 s no leg press, 60–90 s nos acessórios. Alternativa: ponte de glúteos no solo em vez da máquina.'];
const upperA:Session=['Superiores A',[
 ['Bicicleta ergométrica — aquecimento','5 min, leve'],
 ['Chest press na máquina','2 × 10–12'],['Puxada frontal neutra','2 × 10–12'],
 ['Remada com apoio para o peito','2 × 10–12'],['Elevação lateral leve','2 × 12'],
 ['Tríceps na corda','2 × 12'],['Rosca bíceps na polia','2 × 12'],
],'Descanse 60–90 s; mantenha o pescoço confortável e 2–3 repetições em reserva. Alternativa: supino com halteres ou remada apoiada equivalente, sem somar exercícios.'];
const upperB:Session=['Superiores B + core',[
 ['Bicicleta ergométrica — aquecimento','5 min, leve'],
 ['Remada articulada com apoio','2 × 10–12'],['Supino inclinado na máquina','2 × 10–12'],
 ['Puxada frontal neutra','2 × 10–12'],['Elevação lateral leve','2 × 12'],
 ['Rosca bíceps com halteres','2 × 12'],['Tríceps na polia','2 × 12'],['Abdominal na máquina','2 × 12'],
],'Descanse 60–90 s (core 45–60 s); sem falha. Se o exercício estiver ocupado, use o equivalente apoiado e não duplique. Se houver sintomas, reduza ou descanse.'];
const newYear:Session=['Descanso · academia fechada',[],'1º de janeiro: descanso programado. Sem aula funcional, força ou cardio obrigatório.'];
export const methodWeek=(week:string,day:number)=>week==='2026-12-21'&&day===6||week==='2026-12-28';
export const holidayRest=(week:string,day:number)=>week==='2026-12-28'&&day===4;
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
  5:upper,6:recovery,
 },
 '2026-12-28':{0:lower,1:upperA,2:bike,3:lowerB,4:newYear,5:upperB,6:recovery},
 '2027-01-04':{0:lower,1:upper,2:bike},
};
export const recessoDay = (week:string,day:number)=>plans[week]?.[day];
export function applyRecesso(week:string,base:PlanDay[],protectedDay:(day:number)=>boolean):PlanDay[]{
 return base.map((day,index):PlanDay=>{
  const replacement=recessoDay(week,index);
  return replacement&&!protectedDay(index)?[day[0],replacement[0],replacement[1].map(row=>[...row]),replacement[2]]:day;
 });
}
