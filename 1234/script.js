const perguntas = [
    {
        pergunta: "Quantos jogadores titulares compõem uma equipe de voleibol em quadra?",
        opcoes: ["5 jogadores", "6 jogadores", "7 jogadores", "8 jogadores"],
        resposta: 1
    },
    {
        pergunta: "Qual é o número máximo de toques que uma equipe pode dar na bola antes de enviá-la para o campo adversário?",
        opcoes: ["2 toques", "3 toques", "4 toques", "Não há limite"],
        resposta: 1
    },
    {
        pergunta: "Como se chama o jogador especialista em defesa que veste uma camisa de cor diferente?",
        opcoes: ["Levantador", "Oposto", "Líbero", "Central"],
        resposta: 2
    },
    {
        pergunta: "Quantos pontos são necessários para vencer um set normal (do 1º ao 4º set) no voleibol?",
        opcoes: ["15 pontos", "21 pontos", "25 pontos", "30 pontos"],
        resposta: 2
    },
    {
        pergunta: "O toque em que o jogador usa os antebraços unidos para recepcionar a bola é chamado de:",
        opcoes: ["Manchete", "Toque", "Saque", "Bloqueio"],
        resposta: 0
    },
    {
        pergunta: "É permitido tocar na rede durante o jogo de voleibol?",
        opcoes: ["Sim, a qualquer momento", "Não, é falta tocar na rede durante a ação de jogo", "Apenas o líbero pode tocar", "Depende do juiz"],
        resposta: 1
    },
    {
        pergunta: "Em quantos sets vencedores (melhor de 5) termina uma partida de voleibol oficial?",
        opcoes: ["2 sets", "3 sets", "4 sets", "5 sets"],
        resposta: 1
    }
];

let perguntaAtual = 0;
let pontuacao = 0;

const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const nextBtn = document.getElementById("next-btn");
const quizBox = document.getElementById("quiz-box");
const resultContainer = document.getElementById("result-container");
const scoreText = document.getElementById("score-text");

function carregarPergunta() {
    nextBtn.style.display = "none";
    const atual = perguntas[perguntaAtual];
    questionText.innerText = `${perguntaAtual + 1}. ${atual.pergunta}`;
    optionsContainer.innerHTML = "";

    atual.opcoes.forEach((opcao, index) => {
        const btn = document.createElement("button");
        btn.classList.add("option-btn");
        btn.innerText = opcao;
        btn.addEventListener("click", () => selecionarResposta(index, btn));
        optionsContainer.appendChild(btn);
    });
}

function selecionarResposta(indiceSelecionado, botaoSelecionado) {
    const atual = perguntas[perguntaAtual];
    const botoes = optionsContainer.children;

    // Desativa todos os botões após a escolha
    for (let b of botoes) {
        b.disabled = true;
    }

    if (indiceSelecionado === atual.resposta) {
        botaoSelecionado.classList.add("correct");
        pontuacao++;
    } else {
        botaoSelecionado.classList.add("wrong");
        botoes[atual.resposta].classList.add("correct");
    }

    // Mostra o botão de próxima ou finaliza
    if (perguntaAtual < perguntas.length - 1) {
        nextBtn.style.display = "block";
    } else {
        setTimeout(mostrarResultado, 1000);
    }
}

nextBtn.addEventListener("click", () => {
    perguntaAtual++;
    carregarPergunta();
});

function mostrarResultado() {
    quizBox.style.display = "none";
    resultContainer.style.display = "block";
    scoreText.innerText = `Você acertou ${pontuacao} de ${perguntas.length} perguntas!`;
}

function reiniciarQuiz() {
    perguntaAtual = 0;
    pontuacao = 0;
    quizBox.style.display = "block";
    resultContainer.style.display = "none";
    carregarPergunta();
}

// Iniciar o quiz pela primeira vez
carregarPergunta();