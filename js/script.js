// SELETORES E CONSTANTES DOM --------------------
// Seletores para elementos da interface
const inputNumero = document.querySelector('#numero-input');
const btnChutar = document.querySelector('#btn-chutar');
const btnFacil = document.querySelector('#btn-facil');
const btnMedio = document.querySelector('#btn-medio');
const btnDificil = document.querySelector('#btn-dificil');
const btnReset = document.querySelector('.btn-reset');
const btnIniciar = document.querySelector('#btn-iniciar');
const btnDificuldades = document.querySelectorAll('.botao-dificuldade button');
const cloverImg = document.querySelector('#clover-img');
const mensagemClover = document.querySelector('#mensagem-clover');
const tentativasSpan = document.querySelector('#tentativas');
const pontuacaoSpan = document.querySelector('#pontuacao');

// VARIÁVEIS GLOBAIS DO JOGO --------------------
let numeroSecreto = 0;        // Número que o jogador deve adivinhar
let maxNumero = 0;            // Limite máximo baseado na dificuldade
const maxTentativas = 5;      // Número máximo de tentativas
let tentativasRestantes = maxTentativas;
let historico = [];           // Array com os chutes do jogador
let jogoAtivo = false;        // Flag para controlar se o jogo está rodando
let pontuacao = 100;          // Pontuação do jogador (também representa a felicidade do Clover)

// MENSAGENS PERSONALIZADAS --------------------
// Mensagens de erro baseadas no estado emocional do Clover e tipo de erro
const mensagensErro = {
  feliz: {
    maior: [ // Quando o número chutado for maior:
      "Que tal um número um pouco maior? Você consegue!! 😆😆",
      "Vamos lá, um pouquinho mais alto! Clover acredita em você! 🌟",
      "Ei, tente um número maior! Clover está torcendo por você! 💪"
    ],
    menor: [ // Quando o número chutado for menor:
      "Eita! Não acha que o chute foi grande demais? 🥲",
      "Ops, talvez um número menor? Você é muito inteligente! 🧠",
      "Número menor, talvez? Clover confia no seu instinto! 😊"
    ]
  },
  serio: {
    maior: [ // Quando o número chutado for maior:
      "Hmm, talvez um número maior? Fique calmo, você vai conseguir 🙂",
      "Tente um pouco mais alto 🤔 Não desista agora!",
      "Número maior, talvez? Vamos pensar juntos 🧠"
    ],
    menor: [ // Quando o número chutado for menor:
      "Talvez um número menor? Mantenha a calma 😐",
      "Número menor, eu acho. Pense bem! 😅",
      "Hmm, menor? Vamos resolver isso. 🧐"
    ]
  },
  triste: {
    maior: [ // Quando o número chutado for maior:
      "Oh não, um número maior? Clover está ficando preocupado... 😢",
      "Por favor, tente um número maior. Só mais uma chance! 😟",
      "Número maior, rápido! Clover não aguenta mais essa tensão! 😭"
    ],
    menor: [ // Quando o número chutado for menor:
      "Ai não, número menor? Clover está quase chorando... 😢",
      "Por favor, um número menor. Depressa! 😟",
      "Menor, por favor! Clover precisa de um milagre! 😭"
    ]
  }
};

// Mensagens de acerto (vitória)
const mensagensAcerto = [
  "Yay!!! 😆😆 Você acertou o número ${numeroSecreto} em ${historico.length} tentativa(s)! Clover está muito orgulhoso de você 😊",
  "Incrível! 🎉 Você descobriu o número ${numeroSecreto} em apenas ${historico.length} tentativa(s)! Clover está pulando de alegria! 🥳",
  "Parabéns! 🌟 Você é demais! Acertou o número ${numeroSecreto} em ${historico.length} tentativa(s). Clover te ama! ❤️"
];

// Mensagens de perda (derrota)
const mensagensPerda = [
  "... 😢 O número secreto era ${numeroSecreto}. Mas tudo bem, vamos tentar de novo?",
  "Ah não... 😭 Era ${numeroSecreto}. Clover está triste, mas até que passou perto...",
  "Que pena... 😞 O número era ${numeroSecreto}. Não desanime, Clover ainda gosta de você! 🤗"
];

// FUNÇÕES UTILITÁRIAS --------------------
// Gera um número aleatório entre 1 e max
function gerarNumeroAleatorio(max) {
  return Math.floor(Math.random() * max) + 1;
}

// Retorna o estado emocional do Clover baseado na pontuação (para ajudar na troca de imagens e nas mensagens)
function getEstadoClover() {
  if (pontuacao >= 80) return 'feliz';
  if (pontuacao >= 40) return 'serio';
  return 'triste';
}

// Faz o elemento pular duas vezes com animação (Apenas quando você ganha o jogo)
function puloMultiplo(elemento, vezes, callback) {
  if (vezes <= 0) {
    if (callback) callback();
    return;
  }
  elemento.classList.add('clover-pulo');
  setTimeout(() => {
    elemento.classList.remove('clover-pulo');
    setTimeout(() => puloMultiplo(elemento, vezes - 1, callback), 100); // 100ms delay entre pulos
  }, 300);
}

// FUNÇÕES DE ATUALIZAÇÃO DA INTERFACE --------------------
// Atualiza o histórico de tentativas na tela
function atualizarHistorico() {
  tentativasSpan.textContent = historico.length > 0 ? historico.join(', ') : 'Nenhuma tentativa ainda.';
}

// Atualiza a pontuação (felicidade do Clover) na tela
function atualizarPontuacao() {
  pontuacaoSpan.textContent = pontuacao;
}

// Atualiza o estado emocional do Clover (imagem) baseado na pontuação
function atualizarEstadoClover() {
  if (!jogoAtivo) {
    cloverImg.src = './img/Clover-feliz.png';
    return;
  }

  const estado = getEstadoClover();
  let novaImagem = '';
  if (estado === 'feliz') {
    novaImagem = './img/Clover-feliz.png';
  } else if (estado === 'serio') {
    novaImagem = './img/Clover-serio.png';
  } else {
    novaImagem = './img/Clover-triste.png';
  }

  if (cloverImg.src !== novaImagem) {
    cloverImg.src = novaImagem;
    cloverImg.classList.add('clover-pulo');
    setTimeout(() => cloverImg.classList.remove('clover-pulo'), 300);
  }
}

// FUNÇÕES DE CONTROLE DE DIFICULDADE --------------------
// Marca visualmente o botão de dificuldade selecionado e desabilita os outros
function marcarDificuldadeAtiva(botaoSelecionado) {
  btnDificuldades.forEach((botao) => {
    const isSelected = botao === botaoSelecionado;
    botao.classList.toggle('btn-dificuldade-ativa', isSelected);
    botao.disabled = !isSelected;
  });
}

// Habilita todos os botões de dificuldade e remove marcação ativa
function habilitarDificuldades() {
  btnDificuldades.forEach((botao) => {
    botao.disabled = false;
    botao.classList.remove('btn-dificuldade-ativa');
  });
}

// FUNÇÕES PRINCIPAIS DO JOGO --------------------
// Define a dificuldade e inicia o jogo
function definirDificuldade(max) {
  maxNumero = max;
  iniciarJogo();
}

// Inicia uma nova partida
function iniciarJogo() {
  if (maxNumero === 0) {
    mensagemClover.textContent = 'Escolha uma dificuldade para iniciar a partida 😉';
    return;
  }

  numeroSecreto = gerarNumeroAleatorio(maxNumero);
  tentativasRestantes = maxTentativas;
  pontuacao = 100;
  historico = [];
  jogoAtivo = true;
  atualizarHistorico();
  atualizarPontuacao();
  atualizarEstadoClover();
  mensagemClover.textContent = `Vamos lá! Adivinhe um número entre 1 e ${maxNumero}. Você tem ${maxTentativas} tentativas 😊`;
  inputNumero.value = '';
  inputNumero.disabled = false;
  btnChutar.disabled = false;
  btnIniciar.disabled = true;
  inputNumero.focus();
}

// Termina o jogo (acerto ou erro)
function terminarJogo(resultado) {
  jogoAtivo = false;
  inputNumero.disabled = true;
  btnChutar.disabled = true;

  if (resultado === 'acertou') {
    cloverImg.src = './img/Clover-feliz.png';
    puloMultiplo(cloverImg, 3);
    const msg = mensagensAcerto[Math.floor(Math.random() * mensagensAcerto.length)];
    mensagemClover.textContent = msg.replace('${numeroSecreto}', numeroSecreto).replace('${historico.length}', historico.length);
    
    alert("Parabéns! Clover sabia que poderia contar com você 💚 Que tal elevar o nível da brincadeira? Brinque novamente com Clover selecionando uma dificuldade mais alta 🍀🍀");
  } else if (resultado === 'perdeu') {
    cloverImg.src = './img/Clover-triste.png';
    cloverImg.classList.add('clover-pulo');
    setTimeout(() => cloverImg.classList.remove('clover-pulo'), 300);
    const msg = mensagensPerda[Math.floor(Math.random() * mensagensPerda.length)];
    mensagemClover.textContent = msg.replace('${numeroSecreto}', numeroSecreto);
    
    alert("Fim de jogo! Sinto muito pela perda (e a tristeza de Clover...); Você pode deixá-lo feliz brincando novamente! Selecione uma dificuldade e deixe Clover feliz 🍀🍀");
  }

  habilitarDificuldades();
  btnIniciar.disabled = false;
}

// Processa o chute do jogador
function verificarChute() {
  if (!jogoAtivo) {
    mensagemClover.textContent = 'Sei que está ansioso para Clover jogar com você, mas Clover precisa que você escolha uma dificuldade antes de iniciar o jogo 😅';
    return;
  }

  const chute = Number(inputNumero.value);
  if (!chute || chute < 1 || chute > maxNumero) {
    mensagemClover.textContent = `Que comecem os jogos! Digite um número inteiro entre 1 e ${maxNumero} para Clover brincar com você 😄`;
    return;
  }

  if (tentativasRestantes <= 0) {
    mensagemClover.textContent = 'Pensei que você iria conseguir... Mas tudo bem, clique em algum modo ou reinicie para jogar novamente com Clover 😞';
    return;
  }

  historico.push(chute);
  tentativasRestantes -= 1;

  if (chute === numeroSecreto) {
    atualizarHistorico();
    atualizarPontuacao();
    terminarJogo('acertou');
    return;
  }

  pontuacao -= 20;
  atualizarEstadoClover();
  const estado = getEstadoClover();
  const tipo = chute < numeroSecreto ? 'maior' : 'menor';
  const msgs = mensagensErro[estado][tipo];
  mensagemClover.textContent = msgs[Math.floor(Math.random() * msgs.length)];

  atualizarHistorico();
  atualizarPontuacao();

  if (tentativasRestantes === 0) {
    pontuacao = 0;
    atualizarPontuacao();
    terminarJogo('perdeu');
  }
}

// Reseta o jogo para o estado inicial
function resetarJogo() {
  numeroSecreto = 0;
  maxNumero = 0;
  tentativasRestantes = maxTentativas;
  pontuacao = 100;
  historico = [];
  jogoAtivo = false;

  atualizarHistorico();
  atualizarPontuacao();
  atualizarEstadoClover();

  inputNumero.value = '';
  inputNumero.disabled = true;
  btnChutar.disabled = true;
  btnIniciar.disabled = false;

  habilitarDificuldades();

  mensagemClover.textContent = 'Quer jogar com Clover? Escolha um modo de dificuldade para Clover e você se divertirem 🤗';
}

// EVENT LISTENERS --------------------
// Botões de dificuldade
btnFacil.addEventListener('click', () => {
  marcarDificuldadeAtiva(btnFacil);
  definirDificuldade(100);
});
btnMedio.addEventListener('click', () => {
  marcarDificuldadeAtiva(btnMedio);
  definirDificuldade(200);
});
btnDificil.addEventListener('click', () => {
  marcarDificuldadeAtiva(btnDificil);
  definirDificuldade(500);
});

// Botões de controle do jogo
btnChutar.addEventListener('click', verificarChute);
btnReset.addEventListener('click', resetarJogo);
btnIniciar.addEventListener('click', () => iniciarJogo());

// INICIALIZAÇÃO --------------------
window.addEventListener('load', () => {
  inputNumero.disabled = true;
  btnChutar.disabled = true;
  atualizarHistorico();
  atualizarPontuacao();
  mensagemClover.textContent = 'Quer jogar com Clover? Escolha um modo de dificuldade para Clover e você se divertirem 🤗';
});
