const btnAbrir = document.getElementById("btnAbrir");
const cartaContainer = document.getElementById("cartaContainer");
const carta = document.getElementById("carta");
const escena = document.getElementById("escenaSorpresa");

let paginaIndex = 0;
const paginas = ["pag1","pag2","pag3","pag4","pag5","pagFinal"];

btnAbrir.addEventListener("click", () => {
  document.getElementById("portada").classList.add("oculto");
  cartaContainer.classList.remove("oculto");
  carta.classList.add("abierta");
  paginaIndex = 0;
  mostrarPagina();
  crearCorazones();
});

function mostrarPagina() {
  document.querySelectorAll(".pagina").forEach(p => p.classList.remove("activo"));
  document.getElementById(paginas[paginaIndex]).classList.add("activo");
}

window.addEventListener("wheel", e => {
  if (escena.classList.contains("oculto")) {
    if (e.deltaY > 0 && paginaIndex < paginas.length - 1) {
      paginaIndex++;
      mostrarPagina();
      if (paginaIndex === paginas.length - 1) animarFinal();
    }
    if (e.deltaY < 0 && paginaIndex > 0) {
      paginaIndex--;
      mostrarPagina();
    }
  }
});

document.getElementById("btnSorpresa").addEventListener("click", () => {
  cartaContainer.classList.add("oculto");
  escena.classList.remove("oculto");
  lanzarFuegos();
  mostrarCheque();
});

document.getElementById("btnVolver").addEventListener("click", () => {
  escena.classList.add("oculto");
  cartaContainer.classList.remove("oculto");
});

function crearCorazones() {
  for (let i = 0; i < 26; i++) {
    const c = document.createElement("div");
    c.className = "corazon";
    c.innerHTML = "❤";
    c.style.left = Math.random()*100 + "vw";
    c.style.top = Math.random()*100 + "vh";
    c.style.animationDelay = Math.random()*4 + "s";
    document.body.appendChild(c);
  }
}

function lanzarFuegos() {
  document.querySelectorAll(".fuego").forEach(f => f.remove());
  for (let i = 0; i < 18; i++) {
    const f = document.createElement("div");
    f.className = "fuego";
    f.style.left = Math.random()*100 + "vw";
    f.style.top = Math.random()*100 + "vh";
    document.body.appendChild(f);
  }
}

function mostrarCheque() {
  const cheque = document.getElementById("chequeBox");
  if (cheque) cheque.classList.add("visible");
}

function animarFinal() {
  const spans = document.querySelectorAll("#pagFinal .fraseFinal span");
  spans.forEach((s,i) => {
    setTimeout(() => {
      s.style.opacity = 1;
      s.style.transform = "scale(1)";
    }, 1600 * (i+1));
  });
}
