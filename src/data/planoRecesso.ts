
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
 '2026-12-14':{6:['Descanso',[],'Sem treino obrigatório. Caminhada curta e confortável, se quiser.']},
 '2026-12-21':{
  0:['Caminhada e mobilidade sem equipamento',[
   ['Caminhada leve','15–25 min, ritmo conversável'],['Mobilidade de tornozelos sentada','2 × 10 por lado'],
  ],'Se estiver cansada, faça somente mobilidade ou descanse.'],
  1:['Circuito leve sem equipamento · opcional',[
   ['Sentar e levantar de cadeira firme','2 × 8–10'],['Ponte de glúteos','2 × 10–12'],
   ['Flexão na parede','2 × 8–10'],['Mobilidade de tornozelos sentada','2 × 10 por lado'],
  ],'Faça apenas se estiver confortável. Sem saltos, sem falha e com pausas entre exercícios.'],
  2:['Descanso · mobilidade opcional',[],'Se quiser, faça 5–10 min de mobilidade à tarde. Academia não é necessária neste dia.'],
  3:off,4:off,5:full,6:off,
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
