export const coreCircuit = {
 rounds: '3 voltas; 4ª opcional, se confortável',
 interval: '45–60 s ao final de cada volta',
 exercises: [
  {name:'Abdominal supra (crunch)',dose:'15–20 repetições',technique:'Eleve a parte superior das costas; não puxe o pescoço.'},
  {name:'Abdominal infra (elevação de pernas)',dose:'12–15 repetições',technique:'Desça devagar, mantendo a lombar apoiada; dobre os joelhos ou reduza a amplitude se desconfortável.'},
  {name:'Abdominal bicicleta',dose:'20 repetições (10 por lado)',technique:'Alterne os lados de forma controlada, sem puxar o pescoço.'},
  {name:'Prancha isométrica',dose:'30–45 s',technique:'Corpo em linha, cotovelos abaixo dos ombros; respire normalmente.'}
 ],
} as const;
export const showCoreCircuit=(week:string,day:number)=>!(week==='2026-12-28'&&day===4);
