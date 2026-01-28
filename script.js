let historicoLista

// ================= ELEMENTOS =================
const scoreAText = document.getElementById("scoreA")
const scoreBText = document.getElementById("scoreB")
const statusText = document.getElementById("status")

const btnTimeA = document.getElementById("btnTimeA")
const btnTimeB = document.getElementById("btnTimeB")
const btnReset = document.getElementById("reset")
const btnLimparHistorico = document.getElementById("limparHistorico")

const roundAtualText = document.getElementById("roundAtual")
const roundMaxText = document.getElementById("roundMax")


// ================= CONFIGURAÇÃO DO JOGO =================
let modoJogo = "MR12"
let roundsParaVencer = 13
let roundMaximo = 24

// ================= ESTADO DO JOGO =================
let scoreA = 0
let scoreB = 0
let jogoEncerrado = false

roundMaxText.textContent = roundMaximo

// ================= FUNÇÕES AUXILIARES =================
function obterDataHoraAtual() {
  const agora = new Date()

  const data = agora.toLocaleDateString("pt-BR")
  const hora = agora.toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit"
  })

  return `${data} ${hora}`
}

// ================= HISTÓRICO =================
function salvarPartida() {
  const historico = JSON.parse(localStorage.getItem("historicoPartidas")) || []

  historico.unshift({
    timeA: document.getElementById("teamA").textContent,
    timeB: document.getElementById("teamB").textContent,
    scoreA,
    scoreB,
    modo: modoJogo,
    dataHora: obterDataHoraAtual()
  })

  localStorage.setItem("historicoPartidas", JSON.stringify(historico))
  renderizarHistorico()
}
function renderizarHistorico() {
  if (!historicoLista) return

  const historico = JSON.parse(localStorage.getItem("historicoPartidas")) || []
  historicoLista.innerHTML = ""

  historico.forEach(partida => {
    const li = document.createElement("li")

    li.innerHTML = `
      <strong>${partida.timeA}</strong> ${partida.scoreA}
      x
      ${partida.scoreB} <strong>${partida.timeB}</strong><br>
      <small>${partida.modo} • ${partida.dataHora}</small>
    `

    historicoLista.appendChild(li)
  })
}


function limparHistorico() {
  localStorage.removeItem("historicoPartidas")
  renderizarHistorico()
}

// ================= LÓGICA DO JOGO =================
function atualizarRound() {
  roundAtualText.textContent = scoreA + scoreB
}

function atualizarStatus() {
  if (jogoEncerrado) return

  if (scoreA > scoreB) {
    statusText.textContent = "Time A está vencendo"
  } else if (scoreB > scoreA) {
    statusText.textContent = "Time B está vencendo"
  } else {
    statusText.textContent = "Empate"
  }
}

function iniciarOvertime() {
  modoJogo = "OT"
  roundsParaVencer = scoreA + 4
  roundMaximo += 6

  statusText.textContent = "🔥 OVERTIME INICIADO"
  roundMaxText.textContent = roundMaximo
}

function finalizarJogo(mensagem) {
  jogoEncerrado = true
  statusText.textContent = mensagem

  btnTimeA.disabled = true
  btnTimeB.disabled = true

  salvarPartida()
}

function verificarVitoria() {
  if (scoreA >= roundsParaVencer && scoreA - scoreB >= 2) {
    finalizarJogo("🏆 Time A venceu a partida!")
  }

  if (scoreB >= roundsParaVencer && scoreB - scoreA >= 2) {
    finalizarJogo("🏆 Time B venceu a partida!")
  }

  if (modoJogo === "MR12" && scoreA === 12 && scoreB === 12) {
    iniciarOvertime()
  }
}

// ================= EVENTOS =================
btnTimeA.addEventListener("click", () => {
  if (jogoEncerrado) return

  scoreA++
  scoreAText.textContent = scoreA

  atualizarRound()
  atualizarStatus()
  verificarVitoria()
})

btnTimeB.addEventListener("click", () => {
  if (jogoEncerrado) return

  scoreB++
  scoreBText.textContent = scoreB

  atualizarRound()
  atualizarStatus()
  verificarVitoria()
})

btnReset.addEventListener("click", () => {
  scoreA = 0
  scoreB = 0
  jogoEncerrado = false

  modoJogo = "MR12"
  roundsParaVencer = 13
  roundMaximo = 24

  scoreAText.textContent = 0
  scoreBText.textContent = 0
  roundAtualText.textContent = 0
  roundMaxText.textContent = roundMaximo
  statusText.textContent = "Empate"

  btnTimeA.disabled = false
  btnTimeB.disabled = false
})

if (btnLimparHistorico) {
  btnLimparHistorico.addEventListener("click", () => {
    if (confirm("Tem certeza que deseja apagar o histórico?")) {
      limparHistorico()
    }
  })
}



document.addEventListener("DOMContentLoaded", () => {
  historicoLista = document.getElementById("historico")
  renderizarHistorico()
})
