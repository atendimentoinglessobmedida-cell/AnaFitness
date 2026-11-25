import './styles.css';
const KEY = 'fitness46-ana-tassi-v1';
const weeklyPlan = [
  [
    "Segunda",
    "Inferiores A + bicicleta",
    [
      [
        "Bicicleta ergométrica — aquecimento",
        "5 min, leve"
      ],
      [
        "Leg press 45°",
        "3 × 10–12"
      ],
      [
        "Hip thrust na máquina",
        "3 × 10–12"
      ],
      [
        "Agachamento goblet confortável",
        "2 × 10"
      ],
      [
        "Cadeira flexora",
        "2 × 12"
      ],
      [
        "Cadeira abdutora",
        "2 × 12–15"
      ],
      [
        "Bicicleta ergométrica — cardio",
        "8–12 min, ritmo conversável"
      ]
    ],
    "Prioridade: Bike Indoor na manhã de segunda, se houver aula na Bluefit Vila Galvão. Ela substitui aquecimento e cardio do checklist. Horário ainda não confirmado."
  ],
  [
    "Terça",
    "Superiores A + cardio",
    [
      [
        "Bicicleta ergométrica — aquecimento",
        "5 min, leve"
      ],
      [
        "Chest press na máquina",
        "3 × 10–12"
      ],
      [
        "Puxada frontal neutra",
        "3 × 10–12"
      ],
      [
        "Remada com apoio para o peito",
        "2 × 10–12"
      ],
      [
        "Tríceps na corda",
        "2 × 12"
      ],
      [
        "Rosca bíceps na polia",
        "2 × 12"
      ],
      [
        "Elíptico ou bicicleta — cardio",
        "8–12 min, leve a moderado"
      ]
    ],
    "Cardio já incluído; mantenha pescoço em posição confortável."
  ],
  [
    "Quarta",
    "Bicicleta + mobilidade",
    [
      [
        "Bicicleta ergométrica — aquecimento",
        "5 min, leve"
      ],
      [
        "Bicicleta ergométrica — ritmo contínuo",
        "12–20 min, ritmo conversável"
      ],
      [
        "Caminhada plana opcional",
        "5–8 min, somente se confortável"
      ],
      [
        "Mobilidade de tornozelos sentada",
        "2 × 10 por lado"
      ],
      [
        "Mobilidade suave de quadril",
        "2 × 8 por lado"
      ],
      [
        "Respiração diafragmática",
        "3–5 min"
      ],
      [
        "Alongamento suave de panturrilhas",
        "2 × 20 s por lado, sem dor"
      ]
    ],
    "Prioridade: Bike Indoor na manhã de quarta, se houver aula na Bluefit Vila Galvão. Ela substitui o cardio contínuo; faça mobilidade apenas se confortável. Horário não confirmado."
  ],
  [
    "Quinta",
    "Inferiores B + bicicleta",
    [
      [
        "Bicicleta ergométrica — aquecimento",
        "5 min, leve"
      ],
      [
        "Cadeira flexora",
        "3 × 10–12"
      ],
      [
        "Leg press com posição confortável",
        "2 × 12"
      ],
      [
        "Glúteo na máquina",
        "2 × 12"
      ],
      [
        "Cadeira abdutora",
        "2 × 12–15"
      ],
      [
        "Panturrilha na máquina",
        "2 × 15"
      ],
      [
        "Bicicleta ergométrica — cardio",
        "8–12 min, ritmo conversável"
      ]
    ],
    "Cardio já incluído; evite forçar pernas com dor ou inchaço."
  ],
  [
    "Sexta",
    "Superiores B + funcional adaptado",
    [
      [
        "Bicicleta ergométrica — aquecimento",
        "5 min, leve"
      ],
      [
        "Remada articulada com apoio",
        "2 × 10–12"
      ],
      [
        "Supino inclinado na máquina",
        "2 × 10–12"
      ],
      [
        "Puxada frontal neutra",
        "2 × 12"
      ],
      [
        "Elevação lateral leve",
        "2 × 12, se confortável"
      ],
      [
        "Tríceps na polia",
        "2 × 12"
      ],
      [
        "Rosca bíceps com halteres",
        "2 × 12"
      ],
      [
        "Bicicleta ou caminhada — cardio",
        "8–12 min, leve"
      ]
    ],
    "Prioridade: Funcional às 6h50 de sexta, se houver aula na Bluefit Vila Galvão. Substitua o cardio e, se necessário, parte dos acessórios. Horário não confirmado."
  ],
  [
    "Sábado",
    "Treino misto leve + core",
    [
      ["Bicicleta ergométrica — aquecimento", "5 min leve"],
      ["Remada sentada com apoio", "2 × 12, leve"],
      ["Chest press na máquina", "2 × 12, leve"],
      ["Cadeira extensora", "2 × 12, leve e sem dor"],
      ["Cadeira flexora", "2 × 12, leve"],
      ["Abdominal na máquina", "2 × 12, confortável"],
      ["Bicicleta ergométrica — cardio", "10–15 min, ritmo conversável"]
    ],
    "Sessão complementar, sem buscar falha muscular. Se a semana foi pesada, transforme este dia em recuperação ou descanso."
  ],
  [
    "Domingo",
    "Recuperação ativa + mobilidade",
    [
      ["Caminhada plana ou bicicleta leve", "10–15 min, ritmo confortável"],
      ["Mobilidade de tornozelos sentada", "2 × 10 por lado"],
      ["Mobilidade suave de quadril", "2 × 8 por lado"],
      ["Alongamento suave de panturrilhas", "2 × 20 s, sem dor"],
      ["Respiração diafragmática", "3–5 min"],
      ["Ponte de glúteos sem carga", "2 × 10, somente se confortável"],
      ["Bicicleta leve opcional", "5–10 min, somente se recuperada"]
    ],
    "Dia leve e flexível; é uma boa opção para descanso completo quando necessário. Não é obrigatório concluir as sete atividades."
  ]
];
// Video references (17 Nov): arm strength and low-impact functional class.
// Append to the two existing upper-body days without shifting saved exercise indices.
// Optional replacements, not mandatory extra volume.
weeklyPlan[1][1] = 'Superiores A · braços, ombros e costas';
weeklyPlan[1][2].push(
 ['Desenvolvimento de ombros com halteres (vídeo)','2 × 8–10; substituir chest press se necessário'],
 ['Elevação frontal com halteres (vídeo)','2 × 10–12; opcional, substituir acessório de ombro'],
 ['Tríceps francês com halter (vídeo)','2 × 10–12; substituir tríceps corda, não somar']
);
weeklyPlan[1][3] += ' Referência: vídeo de braços enviado em 17/11. Não acumule todos os acessórios: substitua movimentos equivalentes para manter 40–50 min.';
weeklyPlan[4][1] = 'Superiores B · braços e costas + funcional';
weeklyPlan[4][2].push(
 ['Rosca direta com halteres, descida lenta (vídeo)','2 × 10–12; substituir rosca já planejada'],
 ['Remada curvada com halteres (vídeo)','2 × 10–12; substituir uma remada de máquina'],
 ['Tríceps com halter deitada no banco (vídeo)','2 × 10–12; substituir tríceps polia']
);
weeklyPlan[4][3] += ' Referência: vídeo de braços enviado em 17/11. Se fizer funcional, reduza acessórios. Aula Mamãe Sarada: exercícios de solo e quadril, somente como alternativa de baixo impacto, não treino específico de braços.';
const novemberPlan = [
  ['2026-11-09', 'Bike Indoor pela manhã (se houver) + inferiores A adaptados — confirmar'],
  ['2026-11-10', 'Superiores A + cardio'],
  ['2026-11-11', 'Bike Indoor pela manhã (se houver) — confirmar horário'],
  ['2026-11-12', 'Inferiores B'],
  ['2026-11-13', 'Funcional às 6h50 (se houver) — confirmar'],
  ['2026-11-14', 'Treino misto leve + core (ou descanso flexível)'],
  ['2026-11-15', 'Recuperação ativa + mobilidade (ou descanso flexível)'],
  ['2026-11-16', 'Bike Indoor pela manhã (se houver) + inferiores A adaptados — confirmar'],
  ['2026-11-17', 'Superiores A + cardio'],
  ['2026-11-18', 'Bike Indoor pela manhã (se houver) — confirmar horário'],
  ['2026-11-19', 'Inferiores B + bicicleta'],
  ['2026-11-20', 'Superiores B + funcional adaptado às 6h50 (se houver); aula substitui cardio/acessórios — confirmar'],
  ['2026-11-21', 'Treino misto leve + core (ou descanso flexível)'],
  ['2026-11-22', 'Descanso programado; mobilidade suave opcional'],
  ['2026-11-23', 'Bike Indoor pela manhã (se houver) + inferiores A adaptados — confirmar'],
  ['2026-11-24', 'Superiores A + cardio'],
  ['2026-11-25', 'Bike Indoor pela manhã (se houver) — confirmar horário'],
  ['2026-11-26', 'Inferiores B'],
  ['2026-11-27', 'Funcional às 6h50 (se houver) — confirmar'],
  ['2026-11-28', 'Treino misto leve + core (ou descanso flexível)'],
  ['2026-11-29', 'Recuperação ativa + mobilidade (ou descanso flexível)'],
  ['2026-11-30', 'Bike Indoor pela manhã (se houver) + avaliação mensal — confirmar']
];
const originalAnaPlan=weeklyPlan.map(d=>d[2].map(x=>[...x]));
const anaCustom=[
 ['Superiores + bike · realizado',[...weeklyPlan[1][2].slice(0,6),['Bicicleta ergométrica — cardio','15–25 min, conforme realizado']]],
 ['Pernas A',[...weeklyPlan[0][2].slice(0,6),['Panturrilha na máquina','2 × 15']]],
 ['Superiores + bike',[...weeklyPlan[4][2].slice(0,7),['Bicicleta ergométrica — cardio','12–20 min, leve']]],
 ['Pernas B + esteira',[...weeklyPlan[3][2].filter(x=>!x[0].includes('cardio')),['Esteira — caminhada confortável','10–20 min, sem dor']]],
 ['Folga · recuperação',[['Descanso e recuperação','Sem treino obrigatório']]],
 ['Cardio + funcional + alongamento',[['Bicicleta ou elíptico — cardio','15–25 min'],['Funcional adaptado de baixo impacto','15–20 min, sem saltos'],['Alongamento suave de ombros e costas','2 × 20 s'],['Alongamento suave de quadril','2 × 20 s por lado'],['Alongamento suave de panturrilhas','2 × 20 s por lado']]],
 ['Combinado · braços, abdômen e glúteos',[['Bicicleta ergométrica — aquecimento','5 min'],['Rosca bíceps com halteres','2 × 12'],['Tríceps na polia','2 × 12'],['Elevação lateral leve','2 × 12'],['Remada sentada com apoio','2 × 12'],['Abdominal na máquina','2 × 12'],['Ponte de glúteos sem carga','2 × 12'],['Glúteo na máquina','2 × 12'],['Hip thrust na máquina','2 × 10–12']]]
];
anaCustom.forEach(([title,items],i)=>{weeklyPlan[i][1]=title;weeklyPlan[i][2]=items;weeklyPlan[i][3]=i===0?'Segunda informada como realizada: marque somente os exercícios realmente feitos.':i===4?'Descanso programado.':i===6?'Treino moderado; não buscar redução localizada de gordura.':'Adapte intensidade e duração à recuperação, evitando dor ou inchaço.';novemberPlan[7+i][1]=title;});
// Ajustes de cardio solicitados em 17/11, sem alterar índices dos exercícios salvos.
weeklyPlan[0][2][weeklyPlan[0][2].length-1]=['Bike Indoor Bluefit — aula intensa','30 min, aula completa; NÃO é aquecimento'];
weeklyPlan[2][2][weeklyPlan[2][2].length-1]=['Bike Indoor Bluefit — aula intensa','30 min, aula completa; NÃO é aquecimento'];
weeklyPlan[1][2][0]=['Esteira inclinada — aquecimento','6–10 min; inclinação 6%, velocidade confortável'];
weeklyPlan[3][2][0]=['Esteira inclinada — aquecimento','6–10 min; inclinação 6%, velocidade confortável'];
weeklyPlan[3][2]=weeklyPlan[3][2].filter(x=>!x[0].startsWith('Esteira — caminhada confortável'));
weeklyPlan[5][2][0]=['Corrida intervalada HIIT adaptada','12–18 min: 4 min caminhada + 5–6 ciclos de 30 s trote/corrida moderada e 90 s caminhada; finalizar leve'];
weeklyPlan[6][2][0]=['HIIT de corrida opcional / caminhada intervalada','8–12 min: 3 min caminhada + 3–4 ciclos de 20 s trote e 100 s caminhada; trocar por caminhada se cansada'];
weeklyPlan[0][3]='Bike Indoor Bluefit 30 minutos intensos é sessão principal, não aquecimento. Segunda já realizada conforme informado.';
weeklyPlan[2][3]='Bike Indoor Bluefit 30 minutos intensos é sessão principal, não aquecimento. Ajustar musculação à recuperação.';
weeklyPlan[5][3]='HIIT adaptado e funcional de baixo impacto; reduzir ou substituir corrida por caminhada se dor, inchaço ou fadiga. Não é necessário maximizar intensidade.';
weeklyPlan[6][3]='Segundo intervalo de corrida apenas se recuperada do sábado; caminhada intervalada ou descanso são alternativas. Manter braços, abdômen e glúteos.';
novemberPlan[7][1]='Superiores + aula Bike Indoor Bluefit 30 min intensa — realizado';
novemberPlan[8][1]='Pernas A + aquecimento esteira inclinação 6%';
novemberPlan[9][1]='Superiores + aula Bike Indoor Bluefit 30 min intensa';
novemberPlan[10][1]='Pernas B + aquecimento esteira inclinação 6%';
novemberPlan[12][1]='HIIT adaptado + funcional + alongamento';
novemberPlan[13][1]='HIIT opcional curto + braços, abdômen e glúteos';
// Novos exercícios combinados de superiores solicitados em 18/11.
// Inseridos ao final para preservar os índices e as cargas editáveis existentes.
for(const d of [0,2]){
 weeklyPlan[d][2].push(
  ['Remada alta com elevação lateral','3 × 12; carga confortável, ajustável'],
  ['Rosca martelo com desenvolvimento','3 × 12; carga confortável, ajustável']
 );
 weeklyPlan[d][3]+=' Dois exercícios combinados novos, 3 séries de 12, carga confortável e editável; ajuste o volume se houver fadiga nos ombros.';
}
// Exercícios novos identificados nas imagens do carrossel de Adrian Lubenow.
// Adicionar apenas variações ausentes; nunca duplicar os já presentes
// (hip thrust, glúteo máquina, cadeira abdutora, agachamento goblet).
// Todas são opções de SUBSTITUIÇÃO, não volume obrigatório adicional.
const adrianOptions=[
 [1,'Agachamento búlgaro com apoio','2 × 8 por perna; substituir agachamento ou leg press; equilíbrio e amplitude confortáveis'],
 [1,'Levantamento terra sumô com halter','2 × 10; substituir exercício dominante de quadril; carga leve'],
 [1,'Step-up em caixa baixa','2 × 8 por perna; substituir agachamento; apoio firme'],
 [3,'Afundo estático com apoio','2 × 8 por perna; substituir leg press; evitar se causar dor'],
 [3,'Glúteo no cabo com perna estendida','2 × 12 por perna; substituir glúteo na máquina'],
 [3,'Abdução de quadril no cabo','2 × 12 por perna; substituir cadeira abdutora']
];
for(const [day,name,dose] of adrianOptions){
 if(!weeklyPlan[day][2].some(x=>x[0].toLocaleLowerCase('pt-BR')===name.toLocaleLowerCase('pt-BR')))weeklyPlan[day][2].push([name+' (alternativa opcional)',dose]);
}
for(const day of [1,3])weeklyPlan[day][3]+=' Exercícios do carrossel Adrian Lubenow são alternativas de substituição: escolha no máximo um movimento equivalente com o personal, sem somar todos à sessão. Respeite dor, inchaço e recuperação.';
// Retirar elevação lateral isolada dos dois dias de superiores; manter a versão combinada.
for(const d of [0,2]) weeklyPlan[d][2] = weeklyPlan[d][2].filter(x=>x[0] !== 'Elevação lateral leve');
const weeks=['2026-11-16','2026-11-23','2026-11-30','2026-12-07','2026-12-14','2026-12-21','2026-12-28','2027-01-04','2027-01-11','2027-01-18','2027-01-25','2027-02-01','2027-02-08','2027-02-15','2027-02-22'];
const phases=['Histórico','Retomada','Adaptação','Progressão gradual','Fortalecimento','Manutenção','Recuperação ativa','Retomada de janeiro','Progressão','Consolidação','Fortalecimento','Recuperação (deload)','Retomada de fevereiro','Progressão','Avaliação'];
// Metas por semana: [séries nos principais, repetições, fator sobre a carga-base, orientação]
const weekGoals=[null,
 [2,'10–12',1,'Retomada: cargas-base, técnica e 2–3 repetições em reserva.'],
 [2,'10–12',1,'Adaptação: mantenha as cargas-base; se tolerou bem, passe a 3 séries nos principais.'],
 [3,'10–12',1,'Chegue a 12 repetições em todas as séries antes de subir a carga.'],
 [3,'10–12',1.1,'Primeira subida (≈ +10%), só onde fez 12 repetições em duas sessões seguidas.'],
 [2,'10–12',1.1,'Manutenção de fim de ano: mesma carga, 2 séries, sem buscar o limite.'],
 [2,'12–15',0.8,'Recuperação: cargas ≈ 20% menores, mais mobilidade e caminhada.'],
 [3,'10–12',1.1,'Retomada de janeiro: volte a 3 séries com a carga tolerada em dezembro.'],
 [3,'10–12',1.15,'Suba o menor degrau onde completou 12 repetições.'],
 [3,'10–12',1.15,'Consolide a técnica; não force a subida se houver cansaço.'],
 [3,'10–12',1.2,'Segunda subida (≈ +20% sobre a base), só se estiver confortável.'],
 [2,'12–15',0.9,'Recuperação: cargas ≈ 10% menores, 2 séries.'],
 [3,'10–12',1.2,'Retomada do bloco de fevereiro: volte ao nível de 25/01.'],
 [3,'10–12',1.25,'Terceira subida (≈ +25%), apenas onde completou 12 repetições.'],
 [3,'10–12',1.25,'Avaliação: repita as cargas de 15/02, registre medidas e reavalie metas com o personal.']
];
const goalPct=()=>weekGoals[weekIndex]?.[2]??1;
const isDeload=()=>goalPct()<1;
const loadAt=(base,p)=>{if(p===1)return base;const step=base>=12?2.5:1;return Math.max(step,Math.round(base*p/step)*step);};
const goalLoad=base=>weekIndex===0?base:loadAt(base,goalPct());
const backupNoticeHTML=()=>{const last=state?.settings?.lastExport;const days=last?Math.floor((Date.now()-new Date(last+'T12:00:00').getTime())/86400000):null;if(days!==null&&days<=30)return '';return '<section class="notice"><strong>💾 Faça um backup</strong><p>'+(last?'Último backup há '+days+' dias.':'Você ainda não exportou um backup.')+' Vá em Perfil e toque em Exportar, e guarde o arquivo no Drive ou no e-mail.</p><button class="button ghost" data-tab="perfil">Abrir Perfil</button></section>';};
const weekGoalHTML=()=>{const g=weekGoals[weekIndex];if(!g)return '';const pct=Math.round((g[2]-1)*100);return '<section class="card"><h3>🎯 Meta da semana · '+esc(phases[weekIndex])+'</h3><p>Séries nos principais: <strong>'+g[0]+'</strong> · repetições: <strong>'+g[1]+'</strong> · cargas: <strong>'+(pct===0?'base':(pct>0?'+':'−')+Math.abs(pct)+'% sobre a base')+'</strong></p><p>'+esc(g[3])+'</p></section>';};
const todayLocal=new Date(); const todayKey=[todayLocal.getFullYear(),String(todayLocal.getMonth()+1).padStart(2,'0'),String(todayLocal.getDate()).padStart(2,'0')].join('-');
let weekIndex=Math.max(0,weeks.findLastIndex(w=>w<=todayKey));
let selectedPlanDay=(todayLocal.getDay()+6)%7;
const weekKey=()=>weeks[weekIndex];
const datesForWeek=()=>Array.from({length:7},(_,i)=>{const d=new Date(weekKey()+'T12:00:00');d.setDate(d.getDate()+i);return d.toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'});});
const restSetting=()=>Number.isInteger(state?.settings?.defaultRest)?state.settings.defaultRest:null;
const defaultRest=()=>restSetting()??(weekIndex===0?4:weekIndex===1?0:6);
const activePlan=()=>weekIndex===0?weeklyPlan:weeklyPlan.map((d,i)=>{
 const source=i===4?weeklyPlan[0]:d;
 const items=source[2].filter(x=>!x[0].includes('alternativa opcional')).map(x=>[...x]);
 if(i===4){items[items.length-1]=['Funcional de baixo impacto (se houver)','15–20 min, substitui cardio'];}
 if(i===5||i===6){items[0]=['Caminhada ou bicicleta confortável','15–25 min, ritmo conversável'];}
 return [d[0],i===4?'Superiores + funcional adaptado':source[1].replace(' · realizado',''),items,'Ajuste à recuperação; não some aulas ao cardio. '+(goalPct()<1?'Reduza volume e intensidade.':weekIndex>=3?'Progrida somente se confortável, mantendo 2–3 repetições em reserva.':'Mantenha cargas toleradas.')];
});
const editKey=(di,ei)=>weekIndex===0?di+':'+ei:weekKey()+':'+di+':'+ei;
const extraKey=di=>weekIndex===0?String(di):weekKey()+':'+di;
const normalizedExercise=n=>String(n||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
function previousExercise(name){
 if(weekIndex===0)return undefined;
 const norm=normalizedExercise(name);
 const candidates=Object.entries(state.exerciseEdits||{}).filter(([k,v])=>v&&normalizedExercise(v.name)===norm&&(!/^\d{4}-/.test(k)||k.slice(0,10)<weekKey()));
 const ranked=candidates.map(([k,v],i)=>({v,k,week:/^\d{4}-/.test(k)?k.slice(0,10):weeks[0],i,done:!!state.weekChecks[/^\d{4}-/.test(k)?k:weeks[0]+':'+k]})).sort((a,b)=>b.week.localeCompare(a.week)||Number(b.done)-Number(a.done)||b.i-a.i);
 const archived=Object.values(state.anaPreviousWeekBackup?.exerciseEdits||{}).find(v=>normalizedExercise(v.name)===norm);
 const previous=ranked[0]?.v||archived;
 if(!previous)return undefined;
 const result={...previous};
 if(!result.sets&&norm==='panturrilha na maquina')result.sets='2';
 if(!result.reps&&norm==='panturrilha na maquina')result.reps='15';
 if(norm.includes('abdominal')&&norm.includes('supra')){result.sets='3';result.reps='20';}
 if(norm==='cadeira abdutora'&&ranked.length&&ranked[0].week===weeks[0]){const loads=ranked.filter(x=>x.week===weeks[0]).map(x=>Number(x.v.load)).filter(x=>x>0);if(loads.length)result.load=String(Math.min(...loads));}
 result.previousCompleted=!!ranked[0]?.done;
 return result;
}



const base = {
  profile: {
    name: 'Ana Tassi',
    age: '46',
    goal: 'Perda de peso com fortalecimento e condicionamento',
    weight: '',
    waist: '',
    height: '',
    days: '',
  },
  workouts: [],
  measurements: [],
  meals: [],
  notes: [],
  weekChecks: {},
  plan: [],
  tab: 'inicio',
};
let state;
try {
  state = { ...base, ...JSON.parse(localStorage.getItem(KEY) || '{}') };
} catch {
  state = structuredClone(base);
}
// Backup automático diário (mantém os 3 mais recentes) antes de qualquer migração.
try{const raw=localStorage.getItem(KEY);if(raw){const bk=KEY+'-auto-'+new Date().toISOString().slice(0,10);if(!localStorage.getItem(bk))localStorage.setItem(bk,raw);Object.keys(localStorage).filter(k=>k.startsWith(KEY+'-auto-')).sort().slice(0,-3).forEach(k=>localStorage.removeItem(k));}}catch{}
state.tab = 'plano';
state.exerciseEdits ||= {};
state.extraExercises ||= {};
state.weekRestDays ||= {};
state.settings ||= {};
if(!state.anaScheduleNov17Applied){
 const old={...state.exerciseEdits},checks={...state.weekChecks};
 state.anaPreviousWeekBackup={exerciseEdits:old,weekChecks:Object.fromEntries(Object.entries(checks).filter(([k])=>k.startsWith('2026-11-16:')))};
 const next={...old},nextChecks={...checks};
 for(let d=0;d<7;d++)for(let j=0;j<weeklyPlan[d][2].length;j++){
  const name=weeklyPlan[d][2][j][0],sources=[];
  originalAnaPlan.forEach((rows,od)=>rows.forEach((x,oj)=>{if(x[0]===name)sources.push([od,oj]);}));
  const source=sources.find(([od,oj])=>old[od+':'+oj])||sources[0];
  const key=d+':'+j,check='2026-11-16:'+d+':'+j;
  if(source&&old[source[0]+':'+source[1]])next[key]={...old[source[0]+':'+source[1]]};else delete next[key];
  if(sources.some(([od,oj])=>checks['2026-11-16:'+od+':'+oj]))nextChecks[check]=true;else delete nextChecks[check];
 }
 state.exerciseEdits=next;state.weekChecks=nextChecks;state.weekRestDays['2026-11-16']=4;
 state.anaScheduleNov17Applied=true;localStorage.setItem(KEY,JSON.stringify(state));
}


const referenceLoads = {
  'Leg press 45°': [40, 'kg adicionados no total, sem o carrinho'],
  'Leg press com posição confortável': [40, 'kg adicionados no total, sem o carrinho'],
  'Hip thrust na máquina': [20, 'kg indicados na máquina'],
  'Agachamento goblet confortável': [8, 'kg no halter'],
  'Cadeira flexora': [25, 'kg indicados na máquina'],
  'Cadeira abdutora': [35, 'kg indicados na máquina'],
  'Chest press na máquina': [20, 'kg indicados na máquina'],
  'Puxada frontal neutra': [25, 'kg indicados na máquina'],
  'Remada com apoio para o peito': [20, 'kg indicados na máquina'],
  'Tríceps na corda': [12, 'kg indicados na polia'],
  'Rosca bíceps na polia': [10, 'kg indicados na polia'],
  'Glúteo na máquina': [15, 'kg indicados na máquina'],
  'Panturrilha na máquina': [25, 'kg indicados na máquina'],
  'Remada articulada com apoio': [20, 'kg adicionados no total'],
  'Supino inclinado na máquina': [15, 'kg indicados na máquina'],
  'Elevação lateral leve': [3, 'kg por halter'],
  'Tríceps na polia': [12, 'kg indicados na polia'],
  'Rosca bíceps com halteres': [5, 'kg por halter'],
  'Remada sentada com apoio': [15, 'kg indicados na máquina'],
  'Cadeira extensora': [20, 'kg indicados na máquina'],
  'Abdominal na máquina': [15, 'kg indicados na máquina'],
};

const planForDay = di => [...activePlan()[di][2], ...(state.extraExercises[extraKey(di)] || [])];
const save = () => localStorage.setItem(KEY, JSON.stringify(state));
const el = document.getElementById('app');
const esc = s =>
  String(s ?? '').replace(
    /[&<>"']/g,
    c =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[
        c
      ]
  );
const date = () => new Date().toISOString().slice(0, 10);
const spotify46 = [
 {name:'Playlist sugerida · Spotify',when:'Musculação, bike ou cardio, conforme preferência',note:'Playlist compartilhada em 18/11/2026; sugestão musical opcional.',url:'https://open.spotify.com/playlist/37i9dQZF1EIdy7dVdne3kM'},
 {name:'Playlist adicional 1 · Spotify',when:'Musculação, bike ou cardio',note:'Sugestão musical compartilhada; escolha conforme preferência.',url:'https://open.spotify.com/playlist/37i9dQZF1EIgzSCNweQzPQ'},
 {name:'Playlist adicional 2 · Spotify',when:'Musculação, bike ou cardio',note:'Sugestão musical compartilhada; escolha conforme preferência.',url:'https://open.spotify.com/playlist/37i9dQZF1DWYp5sAHdz27Y'},
 {name:'Playlist adicional 3 · Spotify',when:'Musculação, bike ou cardio',note:'Sugestão musical compartilhada; escolha conforme preferência.',url:'https://open.spotify.com/playlist/37i9dQZF1EIdBKZUQJyqDm'},
 {name:'Playlist adicional 4 · Spotify',when:'Musculação, bike ou cardio',note:'Sugestão musical compartilhada; escolha conforme preferência.',url:'https://open.spotify.com/playlist/37i9dQZF1DX36TRAnIL92N'},
 {name:'Playlist adicional 5 · Spotify',when:'Musculação, bike ou cardio',note:'Sugestão musical compartilhada; escolha conforme preferência.',url:'https://open.spotify.com/playlist/1jVnlXuuq8PlhmHniYHKTC'},
 {name:'Playlist adicional 6 · Spotify',when:'Musculação, bike ou cardio',note:'Sugestão musical compartilhada; escolha conforme preferência.',url:'https://open.spotify.com/playlist/4GsNHZShgU5q0b6HaL7D9k'},
 {name:'Nova playlist 1 · Spotify',when:'Música para treinar',note:'Link direto enviado por você.',url:'https://open.spotify.com/playlist/1QVvmzfnOaqBM0Go8FvKKW'},
 {name:'Nova playlist 2 · Spotify',when:'Música para treinar',note:'Link direto enviado por você.',url:'https://open.spotify.com/playlist/0XwAX4iHIDaEe3FukqnerS'},
 {name:'Nova playlist 3 · Spotify',when:'Música para treinar',note:'Link direto enviado por você.',url:'https://open.spotify.com/playlist/0g9WkzFoJJlYGGSn0WyeUO'},
 {name:'Nova playlist 4 · Spotify',when:'Música para treinar',note:'Link direto enviado por você.',url:'https://open.spotify.com/playlist/6zYnCMF2oO7btK61FapHHs'},
 {name:'Nova playlist 5 · Spotify',when:'Música para treinar',note:'Link direto enviado por você.',url:'https://open.spotify.com/playlist/70W5NjWZ7fu4sR2xYnP21N'},
 {name:'Nova playlist 6 · Spotify',when:'Música para treinar',note:'Link direto enviado por você.',url:'https://open.spotify.com/playlist/6azlv4aMrg4dkTTdORMdXh'},
 {name:'Podcast indicado · Spotify',when:'Caminhada, cardio leve ou recuperação',note:'Podcast compartilhado; reprodução externa no Spotify.',url:'https://open.spotify.com/show/49vY5pWIlpvlgtMeQjJDxj'},
 {name:'Yoga with Kassandra — mobilidade leve',when:'Quarta ou domingo',note:'10–20 min; escolha aula suave e evite posições que provoquem dor cervical.',url:'https://open.spotify.com/search/Yoga%20with%20Kassandra'},
 {name:'Pilates Body by Raven — estabilidade',when:'Quarta ou domingo',note:'10–20 min, sem movimentos dolorosos; pode substituir parte da mobilidade.',url:'https://open.spotify.com/search/Pilates%20Body%20by%20Raven'},
 {name:'Peloton — alongamento',when:'Depois de treino ou recuperação',note:'5–15 min, suave, sem forçar amplitude ou substituir descanso necessário.',url:'https://open.spotify.com/search/Peloton%20stretching'},
 {name:'Peloton — força com baixo impacto',when:'Somente como alternativa a uma sessão',note:'Verifique intensidade, equipamento e movimentos; não somar ao treino atual.',url:'https://open.spotify.com/search/Peloton%20strength'},
 {name:'Chloe Ting — core adaptado',when:'Opcional, em substituição',note:'Selecione opções sem saltos ou exercícios que agravem sintomas; não é obrigação.',url:'https://open.spotify.com/search/Chloe%20Ting%20Home%20Workouts'}
];
const spotify46HTML=()=>'<h2>Spotify Fitness · aulas opcionais</h2><div class="notice">Playlists específicas enviadas por você, com links diretos. Escolha conforme sua preferência e intensidade do treino. Em caso de piora de dor ou inchaço, interrompa e consulte profissional.</div>'+spotify46.filter(x=>x.url.includes('/playlist/')).map(x=>'<div class="card"><h3>'+esc(x.name)+'</h3><p><strong>'+esc(x.when)+'</strong></p><p>'+esc(x.note)+'</p><p><a class="button" href="'+x.url+'" target="_blank" rel="noopener noreferrer">Abrir playlist no Spotify ↗</a></p></div>').join('');
function rewards46(){
 const checks=Object.entries(state.weekChecks||{}).filter(([k,v])=>v);const weeks={};checks.forEach(([k])=>{const w=k.split(':')[0];(weeks[w]||=new Set()).add(k.split(':')[1]);});
 const completedDays=Object.values(weeks).reduce((n,s)=>n+s.size,0);
 const weekly=Object.values(weeks).filter(s=>s.size>=6).length;
 const xp=completedDays*50+weekly*100;
 const level=Math.floor(xp/250)+1;
 const achievements=[completedDays>=1?'Primeiro treino':'',completedDays>=10?'10 dias ativos':'',weekly>=1?'Semana consistente':''].filter(Boolean);
 return '<h2>🏆 Minhas conquistas · TreinoFlow Rewards</h2><div class="card"><h3>Nível '+level+' · '+xp+' XP · ⭐ '+achievements.length+' conquistas</h3><p>Treino com atividade marcada: +50 XP · semana com 6 dias ativos: +100 XP.</p><p>Próximo nível: '+(level*250)+' XP</p><p>Conquistas: '+(achievements.length?achievements.map(esc).join(' · '):'Comece registrando atividades')+'</p><p>O descanso é parte do plano. Não há penalidade por repouso, aula cancelada ou sintomas; sem rankings competitivos obrigatórios.</p></div>';
}
let anaNavHistory=[];
state.healthMetrics ||= [];
const tabs = [
  ['inicio', 'Início'],
  ['treinos', '＋ Atividade'],
  ['videoaulas', '▶ Videoaulas'],
  ['conquistas', '🏆 Conquistas'],
  ['plano', 'Meu Treino'],
  ['lipedema', '💜 Lipedema'],
  ['novembro', 'Novembro 2026'],
  ['ciclo', 'Plano Dez–Fev'],
  ['videos', 'Vídeos We Flow'],
  ['spotify', 'Spotify Fitness'],
  ['alimentacao', 'Alimentação'],
  ['evolucao', 'Evolução'],
  ['saude', 'Saúde'],
  ['perfil', 'Perfil'],
];
const cicloHTML=()=>{
  const dt=w=>new Date(w+'T12:00:00').toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'});
  const cols=[[4,'14/12'],[10,'25/01'],[14,'22/02']];
  const rows=Object.entries(referenceLoads).filter(([n])=>!/Elevação lateral/.test(n)).map(([n,[b]])=>'<tr><td>'+esc(n)+'</td><td>'+b+'</td>'+cols.map(([i])=>'<td>'+loadAt(b,weekGoals[i][2])+'</td>').join('')+'</tr>').join('');
  const wk=weeks.map((w,i)=>weekGoals[i]?'<div class="entry"><div class="row"><strong>'+dt(w)+' · '+esc(phases[i])+'</strong></div><small>'+weekGoals[i][0]+' séries · '+weekGoals[i][1]+' rep · cargas '+(weekGoals[i][2]===1?'base':Math.round(weekGoals[i][2]*100)+'% da base')+'</small><p>'+esc(weekGoals[i][3])+'</p></div>':'').join('');
  return '<h2>Plano Dezembro a Fevereiro</h2><div class="notice">Cargas-alvo em kg, sobre as cargas-base do app. Só suba quando completar 12 repetições com 2–3 em reserva e sem dor ou inchaço. Valide com o personal e com o médico.</div><div class="card"><h3>Semana-tipo</h3><p>Seg: Bike Indoor + Inferiores A reduzido · Ter: Superiores A · Qua: Bike Indoor + core e mobilidade · Qui: Inferiores B · Sex: Funcional à noite · Sáb: Superiores B + caminhada · Dom: recuperação. Descanso: segunda ou sexta, ou nenhum, em Meu Treino.</p></div><div class="card"><h3>Cargas-alvo (kg)</h3><div style="overflow-x:auto"><table style="width:100%;font-size:13px;border-collapse:collapse"><tr><th align="left">Exercício</th><th>Base</th>'+cols.map(c=>'<th>'+c[1]+'</th>').join('')+'</tr>'+rows+'</table></div></div><div class="card"><h3>Semana a semana</h3>'+wk+'</div>';
};
function render() {
  el.innerHTML = `<style>
  body{background:#faf8fc} header{background:white;color:#39234d;padding:12px 16px;border-bottom:1px solid #eee5f2} header .avatar{width:46px;height:46px;border-radius:12px} header h1{font-size:23px;margin:0} header p{font-size:12px;color:#786c81} main.wrap{padding:12px 14px 100px;max-width:760px} .ana-bottom{position:fixed;bottom:0;left:0;right:0;z-index:20;display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:8px 12px calc(8px + env(safe-area-inset-bottom));background:white;border-top:1px solid #e9e0ef;box-shadow:0 -4px 18px #39235e0a} .ana-bottom button{border:0;border-radius:12px;padding:8px 4px;font-size:12px;display:grid;gap:3px;justify-items:center} .ana-bottom button span{font-size:20px} .ana-menu{display:grid;gap:8px} .ana-menu button{text-align:left;justify-content:space-between;background:white;color:#39234d;border:1px solid #eee5f2;width:100%} .plan-hero{padding:14px!important;background:#f0e8f7!important;color:#39234d!important;border:1px solid #e5d8eb;box-shadow:none!important} .plan-hero h2{font-size:21px;margin:4px 0 8px} .plan-hero p{font-size:12px} .plan-hero .plan-eyebrow{display:none} .plan-progress{background:#fff!important;color:#39234d!important} .plan-day-nav{margin:12px 0!important} .plan-day-nav button{padding:8px 2px!important;min-width:0} .plan-exercise{padding:12px!important;box-shadow:none!important} .plan-heading{padding:12px!important} .exercise-editor{margin-top:3px} .exercise-editor summary{padding:6px 0} .plan-rest{margin:8px 0!important} footer{padding-bottom:90px!important} .ana-back{margin:0 0 10px} .ana-week-help{font-size:13px;margin:8px 0} .ana-week-help summary{cursor:pointer;color:#75459a} 
  </style><header><div class="wrap brand"><img class="avatar" src="/resources/fitness46-icon.png" alt="AnaFitness"><div><h1>AnaFitness</h1><p>Projeto Fitness 46</p></div><button class="button ghost" style="margin-left:auto" data-tab="perfil" aria-label="Meu perfil">Perfil</button></div></header><main class="wrap">${['plano','evolucao','mais'].includes(state.tab)?'':'<button class="button ghost ana-back" id="ana-back">← Voltar</button>'}<div id="view"></div></main><nav class="ana-bottom" aria-label="Navegação principal">${[['plano','Meu treino','▤'],['evolucao','Evolução','↗'],['mais','Mais','☰']].map(([id,label,icon])=>`<button data-tab="${id}" class="${(state.tab===id||(id==='mais'&&!['plano','evolucao'].includes(state.tab)))?'active':''}"><span aria-hidden="true">${icon}</span>${label}</button>`).join('')}</nav>`;
  const v = document.getElementById('view');
  if(state.tab==='mais') v.innerHTML='<h2>Mais opções</h2><div class="ana-menu">'+tabs.filter(([id])=>!['plano','evolucao'].includes(id)).map(([id,label])=>'<button class="button" data-tab="'+id+'">'+esc(label)+' <span>›</span></button>').join('')+'</div>';
  if (state.tab === 'videoaulas') v.innerHTML = '<h2>▶ Videoaulas e execução</h2><p class="notice">Para abrir os vídeos no Brave, configure o Brave como navegador padrão do Android e desative a abertura automática de links no aplicativo YouTube. Os links deste app abrem externamente; a escolha do navegador depende do sistema.</p><p class="muted">Selecione aulas externas de referência. Adapte intensidade e impacto conforme tolerância e sintomas do lipedema.</p>'+[['Força · superiores','treino superiores musculação execução correta'],['Pernas e glúteos · baixo impacto','fortalecimento glúteos pernas baixo impacto'],['Bike Indoor','aula bike indoor baixo impacto'],['Corrida e caminhada','técnica corrida caminhada iniciantes'],['Core e estabilidade','core estabilidade baixo impacto'],['Mobilidade e yoga','yoga mobilidade suave']].map(([n,q])=>'<section class="card"><h3>'+esc(n)+'</h3><p><a class="button ghost" target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/results?search_query='+encodeURIComponent(q)+'">Pesquisar videoaulas ↗</a></p></section>').join('')+'<p class="notice">Vídeos externos não verificados individualmente. Substitua atividades equivalentes, sem duplicar volume semanal.</p>';
  if (state.tab === 'conquistas') v.innerHTML = rewards46();
  if (state.tab === 'lipedema') { const records=state.lipedemaLogs||[];v.innerHTML=`<h2>💜 Lipedema · Movimento e bem-estar</h2><div class="notice">Área de acompanhamento de sintomas, não diagnóstico. Mantenha as cargas e treinos atuais; as alternativas abaixo substituem movimentos equivalentes, sem aumentar o volume semanal. Ajuste com o profissional que acompanha Ana.</div><section class="card"><h3>Como me sinto antes e depois</h3><form id="lipedema-form"><label>Data<input name="date" type="date" value="${date()}" required></label><div class="fields"><label>Dor antes (0–10)<input name="painBefore" type="number" min="0" max="10" required></label><label>Dor depois (0–10)<input name="painAfter" type="number" min="0" max="10" required></label><label>Peso nas pernas antes (0–10)<input name="heavyBefore" type="number" min="0" max="10" required></label><label>Peso nas pernas depois (0–10)<input name="heavyAfter" type="number" min="0" max="10" required></label><label>Inchaço percebido antes (0–10)<input name="swellingBefore" type="number" min="0" max="10" required></label><label>Inchaço percebido depois (0–10)<input name="swellingAfter" type="number" min="0" max="10" required></label></div><label>Treino realizado e observações<input name="notes" placeholder="Bike, força, descanso; sintomas e recuperação"></label><button class="button" type="submit">Salvar acompanhamento</button></form></section><section class="card"><h3>Alternativas de fortalecimento</h3><p>Escolha com o personal conforme tolerância, substituindo exercícios similares:</p>${[['Ponte de glúteos','2 × 10–12 · amplitude confortável'],['Sentar e levantar do banco','2 × 10 · sem dor'],['Abdução de quadril','2 × 12 · carga leve'],['Elevação de panturrilhas','2 × 12–15 · apoio estável'],['Extensão de joelho sentada','2 × 10–12 · sem desconforto']].map(([name,dose])=>`<div class="entry"><strong>${name}</strong><p>${dose}</p><a href="https://www.youtube.com/results?search_query=${encodeURIComponent(name+' execução correta exercício')}" target="_blank" rel="noopener noreferrer">Ver demonstrações ↗</a></div>`).join('')}</section><section class="card"><h3>Cardio e recuperação</h3><p>Bike Indoor, caminhada confortável, exercícios aquáticos e yoga suave são alternativas de menor impacto. Se houver aumento de dor ou inchaço, prefira recuperação e discuta os sintomas com profissional de saúde. HIIT não é obrigatório.</p><p><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8652358/" target="_blank" rel="noopener noreferrer">Referência clínica sobre exercício e lipedema ↗</a></p></section><section class="card"><h3>Histórico de sintomas</h3>${records.length?records.slice().reverse().map(x=>`<div class="entry"><strong>${esc(x.date)}</strong><p>Dor: ${esc(x.painBefore)} → ${esc(x.painAfter)} · Peso: ${esc(x.heavyBefore)} → ${esc(x.heavyAfter)} · Inchaço: ${esc(x.swellingBefore)} → ${esc(x.swellingAfter)}</p><small>${esc(x.notes||'')}</small></div>`).join(''):'<p class="muted">Nenhum acompanhamento registrado.</p>'}</section>`; }
  if (state.tab === 'inicio')
    v.innerHTML = `<h2>Seu espaço de evolução ✨</h2><p class="muted">Um começo acolhedor para acompanhar hábitos, atividades e resultados sem pressa.</p><div class="grid"><div class="card"><div class="metric">${state.workouts.length}</div><div class="muted">Atividades registradas</div></div><div class="card"><div class="metric">${state.measurements.length}</div><div class="muted">Medições</div></div><div class="card"><div class="metric">${state.meals.length}</div><div class="muted">Registros alimentares</div></div></div><div class="card"><h3>O plano da Ana</h3><p>Emagrecimento gradual, preservação muscular, mais disposição e constância. Para braços, fortalecer ombros, tríceps, bíceps e costas ajuda a desenvolver definição; exercícios não eliminam gordura localizada.</p><div class="notice">Antes de montar treinos específicos, preencha seu perfil e informe quais atividades já pratica. As cargas de referência em Meu Treino são editáveis e devem ser ajustadas à execução e à máquina utilizada.</div><p><button class="button" data-tab="perfil">Completar meu perfil</button></p></div><div class="card"><h3>Princípios do projeto</h3><p>💜 Movimento prazeroso e sustentável</p><p>🏋️ Força para preservar músculos</p><p>🚶 Cardio ajustado ao condicionamento</p><p>🥗 Alimentação equilibrada, sem dietas extremas</p></div>`;
  if (state.tab === 'treinos')
    v.innerHTML = `<h2>Treinos e atividades</h2><div class="notice">Plano ainda não prescrito: registre atividades reais e combine com orientação profissional. Após conhecer sua rotina, montaremos sua semana personalizada.</div><div class="card"><h3>Registrar atividade</h3><form id="workout-form"><label>Data</label><input name="date" type="date" value="${date()}" required><label>Atividade</label><select name="name"><option>Musculação</option><option>Caminhada</option><option>Corrida</option><option>Bicicleta</option><option>Pilates</option><option>Funcional</option><option>Outra atividade</option></select><div class="fields"><div><label>Duração (min)</label><input name="minutes" type="number" min="1" required></div><div><label>Esforço (1–10)</label><input name="effort" type="number" min="1" max="10" value="5"></div></div><label>Observações / exercícios realizados</label><textarea name="notes" placeholder="Como foi a atividade?"></textarea><p><button class="button">Salvar atividade</button></p></form></div><div class="card"><h3>Histórico</h3>${
      state.workouts.length
        ? state.workouts
            .slice()
            .reverse()
            .map(
              (w, i) =>
                `<div class="entry"><div class="row"><strong>${esc(w.name)}</strong><span class="tag">${esc(w.date)}</span></div><small>${esc(w.minutes)} min · esforço ${esc(w.effort)}/10</small><p>${esc(w.notes)}</p><button class="button ghost" data-delete="workouts:${state.workouts.length - 1 - i}">Excluir</button></div>`
            )
            .join('')
        : '<p class="muted">Nenhuma atividade registrada ainda.</p>'
    }</div>`;
const PELOTON_WEEKLY = [
  [['Bike Indoor · Low Impact Ride 20–30 min','https://www.onepeloton.com/classes/cycling'],['Core · 10 min Andy Speer','https://www.onepeloton.com/app']],
  [['Corrida HIIT · tiros curtos 20–25 min','https://www.onepeloton.com/classes/running'],['Yoga · 10 min Focus Flow Hips','https://www.onepeloton.com/classes/yoga-for-cross-training']],
  [['Bike Indoor · Low Impact Ride 20–30 min','https://www.onepeloton.com/classes/cycling'],['Yoga · 15 min Focus Flow Riders','https://www.onepeloton.com/classes/yoga-for-cross-training']],
  [['Bike · Low Impact Ride 15–20 min','https://www.onepeloton.com/classes/cycling'],['Core · 10 min Callie Gullickson','https://www.onepeloton.com/classes/bodyweight-exercises']],
  [['Corrida progressiva · 20–25 min opcional','https://www.onepeloton.com/classes/running'],['Yoga · 10 min Restorative','https://www.onepeloton.com/classes/10-minute-workouts']],
  [['Corrida HIIT progressiva · 20–30 min (ou bike)','https://www.onepeloton.com/classes/running'],['Core · 15 min Robin Arzón','https://www.onepeloton.com/classes']],
  [['Corrida de recuperação opcional · 15–20 min','https://www.onepeloton.com/classes/running'],['Yoga · 10 min For Runners','https://www.onepeloton.com/classes/yoga-for-cross-training']]
];
const ANA_RUNNING_PROGRESS = [
 'Terça · HIIT: 5 min aquecer; 6 × (1 min forte + 2 min recuperação); 5 min desacelerar. Velocidade dos tiros conforme esforço 7–8/10.',
 'Sexta · progressivo opcional: 5 min aquecer; 3 blocos de 4 min aumentando gradualmente a velocidade, separados por 2 min confortáveis; 5 min desacelerar. Não fazer se o funcional já for intenso.',
 'Sábado · HIIT progressivo: 5 min aquecer; 5 × (2 min forte + 2 min recuperação); 5 min desacelerar. Esforço 7–8/10, sem sprint máximo.',
 'Domingo · recuperação opcional, sem HIIT; preferir yoga se houver fadiga.'
];
function pelotonDayHTML(di) {
  const links = PELOTON_WEEKLY[di].map(([name,url]) => '<a class="button ghost" style="display:inline-block;margin:4px;white-space:normal" target="_blank" rel="noopener noreferrer" href="'+url+'">'+esc(name)+' ↗</a>').join('');
  return '<section class="card"><h3>🎧 Aulas Peloton · '+esc(weeklyPlan[di][0])+'</h3><p class="muted">Referências opcionais para corrida, bike, core e yoga. Core e yoga duram preferencialmente 10–15 minutos. Escolha a aula no catálogo e confirme a duração.</p><div style="display:flex;flex-wrap:wrap;gap:6px">'+links+'</div>' + ([1,4,5,6].includes(di) ? '<p><strong>Corrida estruturada:</strong> '+esc(ANA_RUNNING_PROGRESS[[1,4,5,6].indexOf(di)])+'</p><p class="muted">Progressão: semanas 1–2 tiros controlados; semanas 3–4, se sem sintomas, aumentar 0,3–0,5 km/h nos tiros; semanas 5–6 consolidar. Não aumentar duração e velocidade juntas.</p>' : '') + '<p class="muted">Substitua o cardio equivalente, sem duplicar Bike Indoor ou funcional. Com dor, inchaço ou cansaço, escolha yoga suave ou descanso. Algumas aulas exigem assinatura.</p></section>';
}
  if (state.tab === 'plano') {
    const week = weekKey();
    const restDay = Number.isInteger(state.weekRestDays[week]) ? state.weekRestDays[week] : defaultRest();
    const planDates=datesForWeek(); const plan=activePlan();
    const count = plan.reduce((sum, day, i) => sum + (i === restDay ? 0 : planForDay(i).length), 0);
    const completed = plan.reduce((sum, day, di) => sum + (di === restDay ? 0 : planForDay(di).filter((_, ei) => state.weekChecks[week + ':' + di + ':' + ei]).length), 0);
    const di = selectedPlanDay;
    const [day, title, , finish] = plan[di];
    const items = planForDay(di);
    const dayCompleted = items.filter((_, ei) => state.weekChecks[week + ':' + di + ':' + ei]).length;
    v.innerHTML = `<section class="plan-hero"><div class="plan-eyebrow">MEU TREINO</div><h2>Semana ${planDates[0]} a ${planDates[6]} 💜</h2><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="button ghost" data-week-shift="-1" ${weekIndex===0?'disabled':''}>← Anterior</button><button class="button ghost" data-week-shift="1" ${weekIndex===weeks.length-1?'disabled':''}>Próxima →</button></div><p>${phases[weekIndex]} · cargas editáveis, descanso flexível e registros por semana.</p><div class="plan-progress"><div class="plan-progress-top"><span>Progresso da semana</span><strong>${completed} de ${count} exercícios</strong></div><div class="plan-track"><span style="width:${Math.round(100 * completed / Math.max(1,count))}%"></span></div></div></section>
      ${backupNoticeHTML()}${weekGoalHTML()}
      <details class="ana-week-help"><summary>Cargas de referência e segurança</summary><p>Estimativas iniciais para ajustar no treino, não médias comprovadas para dois anos de prática. Os valores em kg variam entre máquinas. No leg press, conte somente as anilhas adicionadas no total; nos halteres, confira a indicação por halter. Ajuste com o profissional para terminar as séries com 2–3 repetições em reserva e sem dor. Com piora de dor cervical ou inchaço, reduza a carga ou interrompa. Seus valores salvos têm prioridade.</p></details>
      <div class="plan-day-nav" role="group" aria-label="Selecionar dia de treino">${plan.map(([d], i) => `<button type="button" data-plan-day="${i}" class="${i === di ? 'selected' : ''}" aria-pressed="${i === di}"><span>${['SEG','TER','QUA','QUI','SEX','SÁB','DOM'][i]}</span><strong>${planDates[i]}</strong></button>`).join('')}</div>
      <details class="ana-week-help"><summary>Alterar dia de descanso</summary><p>Escolha o dia de folga desta semana, sem perder o plano dos demais dias.</p><button type="button" data-rest-day="${di}" class="button ghost">${restDay === di ? '✓ Descanso selecionado — tocar para remover' : 'Marcar ' + esc(day) + ' como descanso'}</button>${[0,2,4].includes(restDay) ? '<p class="notice">Este descanso cai em dia de aula (bike seg/qua, funcional sex à noite). Confirme se quer mesmo faltar.</p>' : ''}<p class="muted">Descanso padrão das próximas semanas:</p><div style="display:flex;gap:6px;flex-wrap:wrap">${[['0','Segunda'],['4','Sexta'],['-1','Sem descanso fixo'],['auto','Automático']].map(([n,l]) => { const cur = restSetting(); const on = n === 'auto' ? cur === null : cur === Number(n); return '<button type="button" data-default-rest="'+n+'" class="button '+(on?'':'ghost')+'">'+(on?'✓ ':'')+l+'</button>'; }).join('')}</div></details>
      <section class="plan-workout"><div class="plan-heading"><div><span class="plan-kicker">${planDates[di]} · ${esc(day.toUpperCase())}</span><h3>${esc(title)}</h3><p>${items.length} atividades · cerca de 40–50 min, ajustável</p></div><span class="plan-count">${dayCompleted}/${items.length}</span></div>
      <div class="plan-exercises">${items.map(([name,dose],ei) => { const key = week + ':' + di + ':' + ei; const checked = !!state.weekChecks[key];
        const ownEdit=state.exerciseEdits[editKey(di,ei)];
        const prior=previousExercise(name);
        const edit=ownEdit||prior||{};
        const defaultInterval=/leg press|hip thrust|agachamento/i.test(name)?'90–120 s':/abdominal|prancha/i.test(name)?'45–60 s':'60–90 s';
        const interval=edit.interval||defaultInterval;
        const strength=/^\d+\s*[×x]/.test(dose)||!!edit.sets;
        const reference = ei < plan[di][2].length ? referenceLoads[name] : undefined;
        const hasSavedLoad = Object.prototype.hasOwnProperty.call(edit, 'load');
        const load = hasSavedLoad ? edit.load : (reference ? String(goalLoad(reference[0])) : '');
        const loadUnit = edit.loadUnit || (reference ? reference[1] : 'kg');
        name = edit.name || name;
        dose = ownEdit?.dose || (prior?.sets && prior?.reps ? prior.sets+' × '+prior.reps : prior?.dose) || dose;
        const progression=weekKey()>='2026-11-30'&&weekKey()<='2027-02-22'&&!isDeload()&&!ownEdit&&prior?.previousCompleted&&Number.isInteger(Number(prior.reps))&&Number(prior.reps)>=8&&Number(prior.reps)<=15&&Number(prior.load)>0&&!/abdominal|prancha/i.test(name);
        const nextReps=Number(prior?.reps)<15?String(Number(prior?.reps)+1):'12';
        return `<article class="plan-exercise ${checked ? 'is-done' : ''}"><label class="plan-exercise-main"><input type="checkbox" data-plan-check="${key}" ${checked ? 'checked' : ''}><span class="plan-exercise-info"><strong>${esc(name)}</strong><small>${esc(dose)}</small><span style="display:flex;flex-wrap:wrap;gap:6px;margin-top:7px"><span class="tag">Séries: ${esc(edit.sets || (String(dose).match(/^(\\d+)\\s*[×x]/)||[])[1] || '—')}</span><span class="tag">Repetições: ${esc(edit.reps || (String(dose).match(/^[0-9]+\\s*[×x]\\s*([^,]+)/)||[])[1] || '—')}</span><span class="tag">Carga: ${load !== '' ? esc(load)+' kg · '+esc(loadUnit.replace(/^kg\s*/i,'')) : '—'}${!hasSavedLoad && load !== '' ? (weekIndex>0&&goalPct()!==1 ? ' (meta da semana)' : ' (referência)') : ''}</span>${strength?`<span class="tag">Descanso: ${esc(interval)}</span>`:''}${weekIndex>0&&reference&&goalPct()!==1?`<span class="tag">Meta: ${goalLoad(reference[0])} kg</span>`:''}</span>${weekIndex>0?`<small>${ownEdit?'Editado nesta semana':prior?'Referência do histórico · mantenha se confortável':'Sem histórico correspondente · ajuste a carga com orientação'}</small>`:''}</span></label>
         ${progression?`<details class="exercise-editor"><summary>Progressão opcional</summary><p>Último exercício marcado como concluído. ${Number(prior.reps)<15?'Sugestão: '+nextReps+' repetições com a mesma carga.':'Sugestão: avaliar o menor incremento disponível na mesma máquina e retornar a 12 repetições.'} Não há registro suficiente para confirmar facilidade ou recuperação.</p><form data-progression="${editKey(di,ei)}"><input type="hidden" name="name" value="${esc(name)}"><input type="hidden" name="sets" value="${esc(edit.sets||'3')}"><input type="hidden" name="loadUnit" value="${esc(loadUnit)}"><input type="hidden" name="interval" value="${esc(interval)}"><label>Repetições<input name="reps" value="${nextReps}" required></label><label>Carga (kg)<input name="load" type="number" min="0" step="any" value="${esc(load)}" required></label><label><input type="checkbox" required> Completei o treino anterior com boa técnica, 2–3 repetições em reserva e sem piora de sintomas.</label><button class="button" type="submit">Aprovar ajuste</button></form></details>`:''}
        <details class="exercise-editor"><summary>✎ Editar séries, repetições, carga e descanso</summary>
          <form data-exercise-edit="${editKey(di,ei)}">
            <label>Nome<input name="name" value="${esc(name)}" required></label>
            <div class="edit-fields">
              <label>Séries<input name="sets" type="number" min="1" max="100" value="${esc(edit.sets || (String(dose).match(/^(\\d+)\\s*[×x]/)||[])[1] || '')}"></label>
              <label>Repetições<input name="reps" value="${esc(edit.reps || (String(dose).match(/^[0-9]+\\s*[×x]\\s*([^,]+)/)||[])[1] || '')}" placeholder="10–12"></label>
              <label>Carga (kg)<input name="load" type="number" min="0" step="any" value="${esc(load)}"></label>
            </div>
            <label>Como contar a carga<input name="loadUnit" value="${esc(loadUnit)}" placeholder="kg por halter, total ou por lado"></label>
            <label>Intervalo de descanso<input name="interval" value="${esc(strength?interval:edit.interval||'')}" placeholder="60–90 s"></label>
            <label>Duração / orientação<input name="dose" value="${esc(dose)}"></label>
            <button class="button" type="submit">Salvar exercício</button>
          </form>
        </details><details class="exercise-editor"><summary>▶ Demonstração e técnica</summary><p>Consulte o vídeo do movimento e ajuste postura e amplitude conforme sua orientação profissional.</p><p><a href="https://musclewiki.com/exercises" target="_blank" rel="noopener noreferrer">Biblioteca visual MuscleWiki ↗</a> · <a href="https://www.youtube.com/results?search_query=${encodeURIComponent(name + ' execução correta exercício')}" target="_blank" rel="noopener noreferrer">Buscar demonstração específica ↗</a></p><small>Referências externas; interrompa se houver dor ou piora do inchaço.</small></details><div class="plan-exercise-links"><a href="https://www.google.com/search?tbm=isch&q=${encodeURIComponent(name + ' exercício musculação execução')}" target="_blank" rel="noopener noreferrer">▧ Imagens</a><a href="https://www.youtube.com/results?search_query=${encodeURIComponent(name + ' exercício execução correta')}" target="_blank" rel="noopener noreferrer">▷ Vídeos</a></div></article>`; }).join('')}</div>
      ${pelotonDayHTML(di)}
      <div class="plan-finish"><span>🚲</span><div><strong>Para finalizar</strong><p>${esc(finish)}</p></div></div></section>
      <section class="card">
        <h3>Adicionar exercício</h3>
        <form id="add-exercise-form">
          <label>Nome do exercício<input name="name" required></label>
          <label>Séries, repetições ou duração<input name="dose" required placeholder="3 × 12 ou 10 minutos"></label>
          <button class="button" type="submit">Adicionar ao treino de ${esc(day)}</button>
        </form>
        <p><button class="button ghost" data-tab="treinos">Registrar atividade e consultar histórico</button></p>
      </section>
      <details class="plan-tips"><summary>Orientações para treinar com segurança</summary><p>Aqueça por 3–5 minutos. Prefira cargas que deixem 2–3 repetições em reserva. Descanse 60–90 segundos entre séries principais.</p><p>Com lipedema e dor/inchaço, reduza intensidade ou interrompa se os sintomas piorarem. Evite movimentos que provoquem dor cervical. Ajuste o plano com o profissional responsável.</p><p>O plano oferece atividades nos sete dias, mas a meta habitual é seis sessões e um dia de descanso escolhido conforme recuperação. O descanso não deve ser compensado com excesso de exercício.</p></details>`;
  }
  if (state.tab === 'ciclo') v.innerHTML = cicloHTML();
  if (state.tab === 'novembro') {
    v.innerHTML = `<h2>Novembro 2026 · 9 a 30</h2><p class="muted">Unidade exclusiva: Bluefit Vila Galvão, Guarulhos. Plano sugerido para emagrecimento, preservação muscular e manejo de sintomas. Bike Indoor e Funcional somente nesta unidade, com horários ainda sujeitos à confirmação.</p><div class="notice">Bluefit Vila Galvão: Ana prefere Bike Indoor nas manhãs de segunda e quarta e Funcional às 6h50 nas sextas. Esses horários são relatados, não confirmados na grade oficial. Confirme antes de comparecer. Nos dias de aula, substitua o cardio planejado, não some treinos intensos. Se houver dor ou inchaço maior, reduza ou descanse.</div><p><a href="https://www.bluefit.com.br/academia/vila-galvao" target="_blank" rel="noopener noreferrer">Consultar grade oficial da Bluefit Vila Galvão ↗</a></p>${novemberPlan.map(([day,task]) => `<div class="entry"><strong>${day.split('-').reverse().slice(0,2).join('/')} · ${esc(task)}</strong><p class="muted">${task.includes('confirmar') ? 'Aula sugerida, não confirmada pela academia.' : 'Planejamento sugerido; adapte conforme disposição.'}</p></div>`).join('')}<div class="notice">Progressão: começar com bicicleta leve a moderada, em ritmo conversável, e aumentar duração gradualmente apenas se não houver piora de sintomas. Funcional sem saltos e sem movimentos que causem dor cervical ou nas pernas. Revise com profissional habilitado.</div>`;
  }
  if (state.tab === 'videos') {
    const videos = [
      { name: 'Corrida e caminhada guiadas', category: 'Esteira e caminhada', url: 'https://www.youtube.com/watch?v=W2C2q8YPlZo', note: 'Apresentação oficial do running We Flow, não é uma aula completa. Para Ana, prefira caminhada confortável em vez de corrida se houver sintomas.' },
      { name: 'Spinning — aula completa de 55 minutos', category: 'Bicicleta', url: 'https://www.youtube.com/watch?v=_TFP83pVJkQ', note: 'Aula oficial longa. Utilize apenas um trecho leve de 8–12 minutos no início; evite acompanhar picos intensos.' },
      { name: 'Buscar bicicleta para iniciantes', category: 'Bicicleta', url: 'https://www.youtube.com/@weflowoficial/search?query=iniciantes%20bike', note: 'Busca no canal oficial; selecione uma aula curta e leve. A disponibilidade dos resultados pode variar.' },
      { name: 'Buscar aulas de elíptico', category: 'Elíptico', url: 'https://www.youtube.com/@weflowoficial/search?query=eliptico', note: 'Busca no canal oficial. Prefira ritmo conversável e sem intervalos intensos.' },
      { name: 'Buscar Pilates e mobilidade', category: 'Mobilidade', url: 'https://www.youtube.com/@weflowoficial/search?query=pilates', note: 'Busca no canal oficial. Evite posições que causem desconforto cervical.' },
      { name: 'Buscar funcional de baixo impacto', category: 'Funcional', url: 'https://www.youtube.com/@weflowoficial/search?query=funcional', note: 'Busca no canal oficial. Não escolha aulas com saltos ou movimentos dolorosos.' }
    ];
    v.innerHTML = `<h2>Vídeos We Flow</h2><p class="muted">Aulas e buscas no canal oficial do YouTube para complementar o plano semanal.</p><div class="notice">Por causa do lipedema com dor e inchaço, comece com cardio leve, de baixo impacto e em duração tolerável. Pare se os sintomas piorarem. Vídeos não substituem avaliação individual.</div>${videos.map(item => `<div class="card"><h3>${esc(item.name)}</h3><p class="muted">${esc(item.category)}</p><p>${esc(item.note)}</p><p><a class="button" href="${item.url}" target="_blank" rel="noopener noreferrer">Abrir no YouTube ↗</a></p></div>`).join('')}`;
  }
  if (state.tab === 'spotify') v.innerHTML = spotify46HTML();
  if (state.tab === 'alimentacao')
    v.innerHTML = `<h2>Alimentação</h2><div class="notice">Registre refeições e sensações, sem contagem obrigatória de calorias. Recomendações individualizadas devem considerar avaliação nutricional.</div><div class="card"><form id="meal-form"><label>Data</label><input type="date" name="date" value="${date()}" required><label>Refeição</label><select name="type"><option>Café da manhã</option><option>Almoço</option><option>Lanche</option><option>Jantar</option><option>Outro</option></select><label>O que comeu?</label><textarea name="description" required placeholder="Alimentos, bebidas e observações"></textarea><button class="button">Salvar refeição</button></form></div><div class="card"><h3>Meu diário</h3>${
      state.meals
        .slice()
        .reverse()
        .map(
          (m, i) =>
            `<div class="entry"><strong>${esc(m.type)} · ${esc(m.date)}</strong><p>${esc(m.description)}</p><button class="button ghost" data-delete="meals:${state.meals.length - 1 - i}">Excluir</button></div>`
        )
        .join('') || '<p class="muted">Sem registros por enquanto.</p>'
    }</div>`;
  if (state.tab === 'evolucao')
    v.innerHTML = `<h2>Minha evolução</h2><p class="muted">Observe tendências ao longo de semanas, sem se prender às oscilações diárias.</p><div class="card"><form id="measure-form"><label>Data</label><input type="date" name="date" value="${date()}" required><div class="fields"><div><label>Peso (kg)</label><input name="weight" type="number" min="1" step=".1" required></div><div><label>Cintura (cm) — opcional</label><input name="waist" type="number" min="1" step=".1"></div></div><label>Como me sinto?</label><textarea name="notes" placeholder="Energia, sono, roupas, disposição..."></textarea><button class="button">Registrar medidas</button></form></div><div class="card"><h3>Histórico de medidas</h3>${
      state.measurements
        .slice()
        .reverse()
        .map(
          (m, i) =>
            `<div class="entry"><div class="row"><strong>${esc(m.weight)} kg</strong><span class="tag">${esc(m.date)}</span></div><small>Cintura: ${esc(m.waist || 'não informada')} cm</small><p>${esc(m.notes)}</p><button class="button ghost" data-delete="measurements:${state.measurements.length - 1 - i}">Excluir</button></div>`
        )
        .join('') || '<p class="muted">Adicione sua primeira medição.</p>'
    }</div>`;
  if (state.tab === 'saude')
    v.innerHTML = `<h2>Saúde e bem-estar</h2><div class="card"><h3>Meu diário de saúde</h3><form id="health-form"><label>Data</label><input type="date" name="date" value="${date()}" required><label>Assunto</label><select name="type"><option>Sono</option><option>Disposição</option><option>Exames</option><option>Consulta</option><option>Bem-estar</option><option>Outro</option></select><label>Registro</label><textarea name="description" required placeholder="Anotações pessoais"></textarea><button class="button">Salvar registro</button></form></div><div class="card"><h3>Registros</h3>${
      state.notes
        .slice()
        .reverse()
        .map(
          (n, i) =>
            `<div class="entry"><strong>${esc(n.type)} · ${esc(n.date)}</strong><p>${esc(n.description)}</p><button class="button ghost" data-delete="notes:${state.notes.length - 1 - i}">Excluir</button></div>`
        )
        .join('') || '<p class="muted">Nenhum registro ainda.</p>'
    }</div><section class="card"><h3>Comparativo de exames, sono, dieta e medidas</h3><p class="muted">Registre valores e compare a evolução do mesmo indicador entre datas. Comparação numérica não equivale a diagnóstico.</p><form id="health-metric-form"><label>Categoria<select name="category"><option>Exames</option><option>Sono</option><option>Dieta</option><option>Medidas</option></select></label><label>Indicador<input name="name" placeholder="Ex.: LDL, horas dormidas, água, cintura" required></label><div class="fields"><label>Valor<input name="value" type="number" step="any" required></label><label>Unidade<input name="unit" placeholder="mg/dL, h, L, cm" required></label></div><label>Data<input name="date" type="date" value="${date()}" required></label><label>Observações<textarea name="notes" placeholder="Jejum, sono, alimentação, contexto..."></textarea></label><button class="button" type="submit">Salvar indicador</button></form></section><section class="card"><h3>Histórico comparativo</h3>${(state.healthMetrics||[]).slice().sort((a,b)=>b.date.localeCompare(a.date)).map(x=>{const older=(state.healthMetrics||[]).filter(y=>y.name.toLowerCase()===x.name.toLowerCase()&&y.unit===x.unit&&y.date<x.date).sort((a,b)=>b.date.localeCompare(a.date))[0];const delta=older?' · Diferença para '+esc(older.date)+': '+(Number(x.value)-Number(older.value)).toFixed(2)+' '+esc(x.unit):'';return '<div class="entry"><strong>'+esc(x.category)+' · '+esc(x.name)+': '+esc(x.value)+' '+esc(x.unit)+'</strong><p>'+esc(x.date)+delta+'</p><small>'+esc(x.notes)+'</small></div>'}).join('')||'<p class="muted">Nenhum indicador registrado.</p>'}</section><p class="notice">O aplicativo não substitui profissionais de saúde. Seus dados ficam apenas no navegador usado, sem sincronização ou criptografia clínica.</p>`;
  if (state.tab === 'perfil')
    v.innerHTML = `<h2>Meu perfil</h2><div class="card"><form id="profile-form"><label>Nome</label><input name="name" value="${esc(state.profile.name)}" required><div class="fields"><div><label>Idade</label><input name="age" type="number" min="18" max="110" value="${esc(state.profile.age)}"></div><div><label>Altura (cm) — opcional</label><input name="height" type="number" min="100" max="230" value="${esc(state.profile.height)}"></div></div><label>Objetivo</label><textarea name="goal">${esc(state.profile.goal)}</textarea><label>Quantos dias por semana pode se exercitar?</label><select name="days"><option value="">Ainda não definido</option>${[1, 2, 3, 4, 5, 6, 7].map(n => `<option value="${n}" ${String(state.profile.days) === String(n) ? 'selected' : ''}>${n} dia(s)</option>`).join('')}</select><label>Atividades atuais, limitações ou preferências</label><textarea name="routine">${esc(state.profile.routine || '')}</textarea><button class="button">Salvar perfil</button></form></div><div class="card"><h3>Meus dados</h3><button class="button ghost" id="export">Exportar backup JSON</button><label for="ana-import">Importar backup JSON</label><input id="ana-import" type="file" accept=".json,application/json"><p class="muted">A restauração substitui os dados atuais somente após confirmação. Uma cópia anterior fica neste navegador.</p><p class="muted">Para usar em outro aparelho, será necessário transferir o backup. Não há sincronização automática.</p></div>`;
}
document.addEventListener('change', e => { if (e.target.matches('[data-plan-check]')) { state.weekChecks[e.target.dataset.planCheck] = e.target.checked; save(); } });
document.addEventListener('click', e => {
  const t = e.target.closest('button');
  if (!t) return;
  if (t.dataset.defaultRest !== undefined) {
    state.settings ||= {};
    if (t.dataset.defaultRest === 'auto') delete state.settings.defaultRest; else state.settings.defaultRest = Number(t.dataset.defaultRest);
    save();
    render();
    return;
  }
  if (t.dataset.restDay !== undefined) {
    const week = weekKey();
    const currentRest = Number.isInteger(state.weekRestDays[week]) ? state.weekRestDays[week] : defaultRest();
    state.weekRestDays[week] = currentRest === Number(t.dataset.restDay) ? -1 : Number(t.dataset.restDay);
    save();
    render();
    return;
  }
  if (t.dataset.weekShift !== undefined) { weekIndex=Math.max(0,Math.min(weeks.length-1,weekIndex+Number(t.dataset.weekShift))); selectedPlanDay=0; render(); return; }
  if (t.dataset.planDay !== undefined) { selectedPlanDay = Number(t.dataset.planDay); render(); return; }
  if (t.id === 'ana-back') { state.tab=anaNavHistory.pop()||'plano'; save(); render(); return; }
  if (t.dataset.tab) {
    if(state.tab!==t.dataset.tab)anaNavHistory.push(state.tab);
    state.tab = t.dataset.tab;
    save();
    render();
  }
  if (t.dataset.delete) {
    const [k, i] = t.dataset.delete.split(':');
    if (confirm('Excluir este registro?')) {
      state[k].splice(Number(i), 1);
      save();
      render();
    }
  }
  if (t.id === 'export') {
    state.settings ||= {}; state.settings.lastExport = date(); save();
    const a = document.createElement('a');
    const blob = new Blob([JSON.stringify(state, null, 2)], {
      type: 'application/json',
    });
    const u = URL.createObjectURL(blob);
    a.href = u;
    a.download = 'fitness46-ana-backup.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(u), 1000);
  }
});
document.addEventListener('submit', e => {
  const form = e.target;
  if (form.id === 'health-metric-form') {e.preventDefault();const d=Object.fromEntries(new FormData(form).entries());(state.healthMetrics ||= []).push(d);save();render();return;}
  if (form.id === 'lipedema-form') { e.preventDefault(); const d=Object.fromEntries(new FormData(form).entries()); (state.lipedemaLogs ||= []).push(d);save();render();return; }
  if(form.matches('[data-progression]')){
    e.preventDefault();
    if(!form.reportValidity())return;
    const values=Object.fromEntries(new FormData(form).entries());
    values.dose=values.sets+' × '+values.reps;
    state.exerciseEdits[form.dataset.progression]=values;
    save();render();return;
  }
  if (form.matches('[data-exercise-edit]')) {
    e.preventDefault();
    state.exerciseEdits[form.dataset.exerciseEdit] = Object.fromEntries(new FormData(form).entries());
    save();
    render();
    return;
  }
  if (form.id === 'add-exercise-form') {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    if (!String(data.name).trim() || !String(data.dose).trim()) return;
    (state.extraExercises[extraKey(selectedPlanDay)] ||= []).push([String(data.name).trim(), String(data.dose).trim()]);
    save();
    render();
    return;
  }
  if (!form.id) return;
  const map = {
    'workout-form': 'workouts',
    'meal-form': 'meals',
    'measure-form': 'measurements',
    'health-form': 'notes',
    'profile-form': 'profile',
  };
  const key = map[e.target.id];
  if (!key) return;
  e.preventDefault();
  const d = Object.fromEntries(new FormData(e.target).entries());
  if (key === 'profile') state.profile = d;
  else state[key].push(d);
  save();
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

document.addEventListener('change', async e => {
  const input = e.target;
  if (input.id !== 'ana-import' || !input.files?.[0]) return;
  try {
    const file = input.files[0];
    if (file.size > 5000000) throw new Error('Arquivo muito grande.');
    const data = JSON.parse(await file.text());
    const obj = v => v !== null && typeof v === 'object' && !Array.isArray(v);
    const arrays = ['workouts','measurements','meals','notes','plan'];
    const maps = ['weekChecks','exerciseEdits','extraExercises','weekRestDays'];
    if (!obj(data) || !obj(data.profile) || typeof data.profile.name !== 'string' ||
        !arrays.every(k => Array.isArray(data[k])) || !obj(data.weekChecks) ||
        !maps.every(k => data[k] === undefined || obj(data[k])) ||
        !['healthMetrics','lipedemaLogs'].every(k => data[k] === undefined || Array.isArray(data[k])))
      throw new Error('Formato de backup AnaFitness inválido.');
    if (!confirm('Restaurar o backup de ' + data.profile.name + '? Os dados atuais serão substituídos, com uma cópia de segurança local.')) return;
    const restored = {...structuredClone(base), ...data, tab:'inicio', exerciseEdits:data.exerciseEdits || {}, extraExercises:data.extraExercises || {}, weekRestDays:data.weekRestDays || {}};
    localStorage.setItem(KEY + '-before-import-' + Date.now(), JSON.stringify(state));
    localStorage.setItem(KEY, JSON.stringify(restored));
    location.reload();
  } catch (err) {
    alert('Não foi possível importar: ' + (err instanceof Error ? err.message : 'arquivo inválido'));
  } finally { input.value = ''; }
});
render();
