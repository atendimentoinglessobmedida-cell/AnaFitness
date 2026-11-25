import { state } from '../state';
import { esc } from '../utils';
export function renderVideos(v: HTMLElement) {
 {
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
}
