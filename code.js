const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const pista = new Image();
pista.src = "./assets/pista.png";

const carro = new Image();
carro.src = "./assets/carro.png";

let x = 400;
let y = 200;
let angulo = 0;
let velocidade = 0;
let escala = 1;

const teclas = {};

document.addEventListener("keydown", (e) => {
  teclas[e.key] = true;
});

document.addEventListener("keyup", (e) => {
  teclas[e.key] = false;
});

function controle() {
  if (teclas["ArrowUp"] || teclas["w"]) {
    velocidade += 0.05;
  }

  if (teclas["ArrowDown"] || teclas["s"]) {
    velocidade -= 0.05;
  }

  if (teclas["ArrowLeft"] || teclas["a"]) {
    angulo -= 0.05;
  }

  if (teclas["ArrowRight"] || teclas["d"]) {
    angulo += 0.05;
  }

  velocidade *= 0.98;

  x += Math.cos(angulo) * velocidade * 5;
  y += Math.sin(angulo) * velocidade * 5;

  if (teclas["+"] || teclas["="]) escala += 0.02;
  if (teclas["-"]) escala -= 0.02;
}

function animar() {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.drawImage(pista, 0, 0, canvas.width, canvas.height);

  controle();

  ctx.save();

  ctx.translate(x, y);
  ctx.rotate(angulo);
  ctx.scale(escala, escala);
  ctx.translate(-carro.width / 2, -carro.height / 2);

  ctx.drawImage(carro, 0, 0);

  ctx.restore();

  requestAnimationFrame(animar);
}

let carregadas = 0;

function iniciou() {
  carregadas++;
  if (carregadas === 2) {
    animar();
  }
}

carro.onload = iniciou;
pista.onload = iniciou;
