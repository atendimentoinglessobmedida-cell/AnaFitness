import { esc } from '../utils';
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
export const spotify46HTML=()=>'<h2>Spotify Fitness · aulas opcionais</h2><div class="notice">Playlists específicas enviadas por você, com links diretos. Escolha conforme sua preferência e intensidade do treino. Em caso de piora de dor ou inchaço, interrompa e consulte profissional.</div>'+spotify46.filter(x=>x.url.includes('/playlist/')).map(x=>'<div class="card"><h3>'+esc(x.name)+'</h3><p><strong>'+esc(x.when)+'</strong></p><p>'+esc(x.note)+'</p><p><a class="button" href="'+x.url+'" target="_blank" rel="noopener noreferrer">Abrir playlist no Spotify ↗</a></p></div>').join('');
