// =========================
// BOTÃO DE ENTRADA
// =========================

const entrar = document.getElementById("entrar");

entrar.addEventListener("click", () => {

    document.getElementById("abertura").style.display = "none";
    document.getElementById("principal").style.display = "block";

    // TOCAR MÚSICA

    const musica = document.getElementById("musica");

    musica.play().catch((erro) => {
        console.log("Erro ao tocar áudio:", erro);
    });

    // INICIAR CARROSSEL

    iniciarCarrossel();

});


// =========================
// CORAÇÕES CAINDO
// =========================

function criarCoracao() {

    const coracao = document.createElement("div");

    coracao.classList.add("coracao");

    coracao.innerHTML = "💓";

    coracao.style.left =
        Math.random() * window.innerWidth + "px";

    coracao.style.animationDuration =
        (Math.random() * 4 + 3) + "s";

    document
        .getElementById("coracoes")
        .appendChild(coracao);

    setTimeout(() => {
        coracao.remove();
    }, 7000);
}

setInterval(criarCoracao, 150);


// =========================
// CARROSSEL
// =========================

let carrosselIniciado = false;

function iniciarCarrossel() {

    if (carrosselIniciado) return;

    carrosselIniciado = true;

    const slides = document.querySelectorAll(".slide");

    let slideAtual = 0;

    setInterval(() => {

        slides[slideAtual].classList.remove("ativo");

        slideAtual = (slideAtual + 1) % slides.length;

        slides[slideAtual].classList.add("ativo");

    }, 2000);

}