// Menu: ganha fundo escuro quando a página rola
const menu = document.querySelector('.menu');

window.addEventListener('scroll', function () {
  if (window.scrollY > 50) {
    menu.classList.add('rolou');
  } else {
    menu.classList.remove('rolou');
  }
});

// Janela (modal) com o texto e os créditos de cada cidade
const modal = document.getElementById('modal');
const modalFoto = modal.querySelector('.modal-foto');
const modalTitulo = modal.querySelector('.modal-titulo');
const modalTexto = modal.querySelector('.modal-texto');
const botaoFechar = modal.querySelector('.modal-fechar');

// Transforma cada @usuario em um link para o Instagram
function linkarInstagram(html) {
  return html.replace(
    /@([\w.]+)/g,
    '<a href="https://www.instagram.com/$1/" target="_blank" rel="noopener">@$1</a>'
  );
}

function abrirModal(foto) {
  const capitulo = foto.closest('.capitulo');
  const info = capitulo.querySelector('.capitulo-info');

  modalFoto.src = foto.src;
  modalFoto.alt = foto.alt;
  modalTitulo.textContent = capitulo.querySelector('.capitulo-titulo').textContent;
  modalTexto.innerHTML = linkarInstagram(info.innerHTML);

  modal.classList.add('aberto');
  document.body.classList.add('travado');
}

function fecharModal() {
  modal.classList.remove('aberto');
  document.body.classList.remove('travado');
}

// Clicar numa foto da galeria abre a janela
const fotos = document.querySelectorAll('.galeria img');
for (let i = 0; i < fotos.length; i++) {
  fotos[i].addEventListener('click', function () {
    abrirModal(fotos[i]);
  });
}

// Fechar: botão X, clique no fundo escuro ou tecla Esc
botaoFechar.addEventListener('click', fecharModal);

modal.addEventListener('click', function (evento) {
  if (evento.target === modal) {
    fecharModal();
  }
});

document.addEventListener('keydown', function (evento) {
  if (evento.key === 'Escape') {
    fecharModal();
  }
});
// Territórios: botão "Saiba mais" que mostra e esconde o texto
const botaoTerritorios = document.querySelector('.saiba-mais');
const textoTerritorios = document.querySelector('.territorios-info');

botaoTerritorios.addEventListener('click', function () {
  const estavaEscondido = textoTerritorios.hidden;

  textoTerritorios.hidden = !estavaEscondido;
  botaoTerritorios.textContent = estavaEscondido ? 'Mostrar menos' : 'Saiba mais';
  botaoTerritorios.setAttribute('aria-expanded', estavaEscondido);
});