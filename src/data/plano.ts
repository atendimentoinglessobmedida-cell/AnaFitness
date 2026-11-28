export type PlanDay = [string, string, string[][], string];
const weeklyPlan: PlanDay[] = [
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
const anaCustom: [string,string[][]][] = [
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
const adrianOptions: [number,string,string][] = [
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
// Variações para o próximo bloco, com IDs próprios para o histórico.
export const strengthOptionsStart = '2026-11-30';
export const strengthOptions: Record<string, string[][]> = {
 'Pernas A': [
  ['Agachamento búlgaro com apoio','2 × 8 por perna · comece sem peso · alternativa ao leg press','forca-bulgaro'],
  ['Step-up em caixa baixa','2 × 8 por perna · use apoio firme · alternativa ao agachamento','forca-step-up'],
 ],
 'Pernas B + esteira': [
  ['Agachamento goblet com peso','2 × 8–10 · halter junto ao peito · alternativa ao leg press','forca-goblet'],
  ['Swing com kettlebell','2 × 8–10 · opcional se já domina a técnica · use o quadril e mantenha a carga leve','forca-swing'],
  ['Levantamento terra romeno com halteres','2 × 8–10 · opção ao swing · leve o quadril para trás e controle a descida','forca-terra-romeno'],
 ],
 'Superiores + bike': [
  ['Remada unilateral com halter e apoio','2 × 10 por lado · apoie uma mão no banco · alternativa à remada articulada','forca-remada-unilateral'],
  ['Rosca martelo com halteres','2 × 10–12 · cotovelos junto ao tronco · alternativa à rosca bíceps','forca-rosca-martelo'],
 ],
 'Superiores + funcional adaptado': [
  ['Tríceps coice com halter e apoio','2 × 10 por braço · mantenha o cotovelo estável · alternativa ao tríceps na corda','forca-triceps-coice'],
 ],
};

const weeks=['2026-11-16','2026-11-23','2026-11-30','2026-12-07','2026-12-14','2026-12-21','2026-12-28','2027-01-04','2027-01-11','2027-01-18','2027-01-25','2027-02-01','2027-02-08','2027-02-15','2027-02-22'];
const phases=['Histórico','Retomada','Adaptação','Progressão gradual','Fortalecimento','Manutenção','Recuperação ativa','Retomada de janeiro','Progressão','Consolidação','Fortalecimento','Recuperação (deload)','Retomada de fevereiro','Progressão','Avaliação'];
// Metas por semana: [séries nos principais, repetições, fator sobre a carga-base, orientação]
type WeekGoal = [sets:number, reps:string, factor:number, note:string];
const weekGoals: (WeekGoal|null)[] = [null,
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
const loadAt=(base:number,factor:number)=>{if(factor===1)return base;const step=base>=12?2.5:1;return Math.max(step,Math.round(base*factor/step)*step);};

const referenceLoads: Record<string,[number,string]> = {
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


export { weeklyPlan, novemberPlan, originalAnaPlan, weeks, phases, referenceLoads, weekGoals, loadAt };
