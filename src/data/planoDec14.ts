import type {PlanDay} from './plano';

// Semana solicitada em 13/12/2026: quinta e sábado concentram o maior volume;
// domingo é inteiramente opcional. Mantemos nomes conhecidos para que as
// cargas salvas nas semanas anteriores continuem aparecendo como referência.
export const PLANO_ANA_2026_12_14:PlanDay[]=[
 ['Segunda','Bike Indoor + inferiores curtos',[
  ['Bike Indoor Bluefit — aula intensa','30 min; sessão principal, não aquecimento'],
  ['Leg press 45°','2 × 10–12'],['Hip thrust na máquina','2 × 10–12'],
  ['Cadeira abdutora','2 × 12–15'],['Mobilidade de tornozelos sentada','2 × 10 por lado'],
 ],'Sessão moderada. Se não houver Bike Indoor, faça 20–25 min de bicicleta em ritmo conversável. Preserve energia para o treino longo de quinta.'],
 ['Terça','Superiores A + cardio leve',[
  ['Bicicleta ergométrica — aquecimento','5 min, leve'],['Chest press na máquina','3 × 10–12'],
  ['Puxada frontal neutra','3 × 10–12'],['Remada com apoio para o peito','3 × 10–12'],
  ['Tríceps na corda','2 × 12'],['Rosca bíceps na polia','2 × 12'],
  ['Elíptico ou bicicleta — cardio','8–10 min, leve'],
 ],'Treino moderado, 45–55 min. Termine as séries com 2–3 repetições em reserva e mantenha o pescoço confortável.'],
 ['Quarta','Bike + mobilidade e recuperação',[
  ['Bike Indoor Bluefit — aula intensa','30 min; substituir por 20–25 min leves se houver cansaço'],
  ['Mobilidade de tornozelos sentada','2 × 10 por lado'],['Mobilidade suave de quadril','2 × 8 por lado'],
  ['Alongamento suave de panturrilhas','2 × 20 s por lado, sem dor'],['Respiração diafragmática','3–5 min'],
 ],'Dia de recuperação entre as sessões de força. Não acrescente musculação de pernas. Com dor ou aumento do inchaço, faça somente mobilidade ou descanse.'],
 ['Quinta','Treino longo · inferiores e glúteos',[
  ['Bicicleta ergométrica — aquecimento','7–8 min, leve'],['Leg press 45°','3 × 10–12'],
  ['Hip thrust na máquina','3 × 10–12'],['Cadeira flexora','3 × 10–12'],
  ['Cadeira extensora','3 × 12'],['Glúteo na máquina','3 × 12 por perna'],
  ['Cadeira abdutora','3 × 12–15'],['Panturrilha na máquina','3 × 15'],
  ['Pallof press na polia','2 × 10 por lado'],['Bicicleta ergométrica — volta à calma','8–10 min, leve'],
 ],'Sessão principal de 65–80 min. Use as cargas já registradas; progrida somente se completar todas as séries com boa técnica e sem piora de dor ou inchaço.'],
 ['Sexta','Funcional adaptado ou recuperação',[
  ['Funcional de baixo impacto (se houver)','15–20 min; sem saltos; opcional'],
  ['Remada articulada com apoio','2 × 10–12, leve'],['Supino inclinado na máquina','2 × 10–12, leve'],
  ['Tríceps na polia','2 × 12'],['Rosca bíceps com halteres','2 × 12'],
  ['Alongamento suave de ombros e costas','2 × 20 s'],
 ],'Sessão leve de 30–40 min. Se fizer funcional ou estiver cansada do treino de quinta, escolha apenas uma parte da sessão ou descanse.'],
 ['Sábado','Treino longo · corpo inteiro + core',[
  ['Bicicleta ergométrica — aquecimento','7–8 min, leve'],['Chest press na máquina','3 × 10–12'],
  ['Puxada frontal neutra','3 × 10–12'],['Remada sentada com apoio','3 × 10–12'],
  ['Agachamento goblet confortável','3 × 10'],['Glúteo na máquina','2 × 12 por perna'],
  ['Tríceps na corda','3 × 12'],['Rosca bíceps com halteres','3 × 12'],
  ['Abdominal na máquina','3 × 12'],['Dead bug','2 × 10 por lado'],
  ['Bicicleta ou elíptico — cardio','12–15 min, ritmo conversável'],
 ],'Sessão principal de 70–85 min. Não buscar falha. Se as pernas ainda estiverem pesadas de quinta, retire agachamento e glúteo e mantenha superiores, core e cardio leve.'],
 ['Domingo','Opcional · cardio e core',[
  ['Bicicleta ou elíptico — cardio opcional','20–30 min, ritmo conversável'],
  ['Pallof press na polia','2 × 10 por lado, opcional'],['Dead bug','2 × 10 por lado, opcional'],
  ['Prancha inclinada','2 × 20–30 s, opcional'],['Mobilidade e respiração','5–8 min, opcional'],
 ],'Treino totalmente opcional, 25–40 min. Descanso completo é uma escolha válida. Não faça HIIT nem repita caminhada inclinada se houver cansaço, dor ou inchaço.'],
];

