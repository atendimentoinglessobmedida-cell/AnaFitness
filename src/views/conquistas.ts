import { state } from '../state';
import { esc } from '../utils';
export function rewards46(){
 const checks=Object.entries({...state.legacyHistoryV1?.unresolvedChecks,...state.weekChecks}).filter(([k,v])=>v);const weeks:Record<string,Set<string>>={};checks.forEach(([k])=>{const w=k.split(':')[0];(weeks[w]||=new Set()).add(k.split(':')[1]);});
 const completedDays=Object.values(weeks).reduce((n,s)=>n+s.size,0);
 const weekly=Object.values(weeks).filter(s=>s.size>=6).length;
 const xp=completedDays*50+weekly*100;
 const level=Math.floor(xp/250)+1;
 const achievements=[completedDays>=1?'Primeiro treino':'',completedDays>=10?'10 dias ativos':'',weekly>=1?'Semana consistente':''].filter(Boolean);
 return '<h2>🏆 Minhas conquistas · TreinoFlow Rewards</h2><div class="card"><h3>Nível '+level+' · '+xp+' XP · ⭐ '+achievements.length+' conquistas</h3><p>Treino com atividade marcada: +50 XP · semana com 6 dias ativos: +100 XP.</p><p>Próximo nível: '+(level*250)+' XP</p><p>Conquistas: '+(achievements.length?achievements.map(esc).join(' · '):'Comece registrando atividades')+'</p><p>O descanso é parte do plano. Não há penalidade por repouso, aula cancelada ou sintomas; sem rankings competitivos obrigatórios.</p></div>';
}
