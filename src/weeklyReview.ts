type Row={week:string;day:number;name:string;load:number|null;reps:number|null};
const category=(s:string)=>/leg press|gl[uú]teo|hip thrust|flexora|extensora|abdutora|panturrilha|agachamento/i.test(s)?'inferiores':/puxada|remada/i.test(s)?'costas':/chest press|supino/i.test(s)?'peitoral':/elevação|desenvolvimento/i.test(s)?'ombros':/rosca|tríceps|b[ií]ceps/i.test(s)?'braços':/abdominal|prancha|bird dog|dead bug/i.test(s)?'core':'outros';
export function reviewWeek(rows:Row[],week:string){
 const current=rows.filter(r=>r.week===week&&Number.isFinite(r.load)&&Number.isFinite(r.reps)&&(r.reps??0)>0);
 if(!current.length)return 'Ainda sem séries com carga e repetições registradas nesta semana; não é possível avaliar evolução.';
 const prevDate=new Date(week+'T12:00:00Z');prevDate.setUTCDate(prevDate.getUTCDate()-7);
 const prior=rows.filter(r=>r.week===prevDate.toISOString().slice(0,10)&&Number.isFinite(r.load)&&Number.isFinite(r.reps)&&(r.reps??0)>0);
 const groups:Record<string,number>={};for(const r of current){const group=category(r.name);groups[group]=(groups[group]??0)+1;}
 const compared=[...new Set(current.map(r=>r.name))].filter(n=>prior.some(r=>r.name===n));
 return new Set(current.map(r=>r.day)).size+' dias com séries válidas · '+current.length+' séries registradas ('+Object.entries(groups).map(([k,v])=>k+': '+v).join(' · ')+'). Semana anterior: '+prior.length+' séries válidas. '+compared.length+' exercícios registrados nas duas semanas; compare kg × repetições e reserva, sem inferir melhora automática.';
}
