let musicas = [];
let musicaAtual = null;
let tomAtual = 0;

const notas = ['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];

fetch('musicas.json')
  .then(res => res.json())
  .then(data => {
    musicas = data;
    listarMusicas(data);
  });

function listarMusicas(lista) {
  const div = document.getElementById('lista');
  div.innerHTML = '';
  lista.forEach((m, i) => {
    const btn = document.createElement('button');
    btn.textContent = m.titulo;
    btn.onclick = () => abrirMusica(i);
    div.appendChild(btn);
  });
}

function abrirMusica(i) {
  musicaAtual = musicas[i];
  tomAtual = 0;
  document.getElementById('titulo').textContent = musicaAtual.titulo;
  document.getElementById('artista').textContent = musicaAtual.artista;
  renderizarCifra();
}

function transpor(passo) {
  tomAtual += passo;
  renderizarCifra();
}

function renderizarCifra() {
  let texto = musicaAtual.letra.replace(/\[(.*?)\]/g, (match, acorde) => {
    let idx = notas.indexOf(acorde);
    if (idx === -1) return acorde;
    let novo = notas[(idx + tomAtual + 12) % 12];
    return `<span class="chord">${novo}</span>`;
  });
  document.getElementById('cifra').innerHTML = texto;
}

document.getElementById('busca').addEventListener('input', e => {
  const termo = e.target.value.toLowerCase();
  listarMusicas(musicas.filter(m => m.titulo.toLowerCase().includes(termo)));
});
