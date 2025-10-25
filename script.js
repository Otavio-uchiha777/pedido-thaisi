function mostrarMensagem() {
  document.getElementById("entrada").style.display = "none";

  const msg = document.getElementById("mensagem");
  msg.classList.remove("escondido");
  msg.classList.add("fadeIn");

  const musica = document.getElementById("musica-fundo");
  if (musica) musica.play();

  gerarCoracoes();
}

function voltar() {
  document.getElementById("mensagem").classList.add("escondido");
  document.getElementById("entrada").style.display = "block";

  const musica = document.getElementById("musica-fundo");
  if (musica) musica.pause();
}

function gerarCoracoes() {
  const heartsContainer = document.getElementById("hearts");
  setInterval(() => {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.textContent = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = Math.random() * 20 + 10 + "px";
    heart.style.animationDuration = Math.random() * 3 + 3 + "s";
    heartsContainer.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 6000);
  }, 300);
}
