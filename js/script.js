// SELETORES E CONSTANTES DOM --------------------
// Seletores para elementos da interface
const inputNumero = document.querySelector('#numero-input');
const btnChutar = document.querySelector('#btn-chutar');
const btnFacil = document.querySelector('#btn-facil');
const btnMedio = document.querySelector('#btn-medio');
const btnDificil = document.querySelector('#btn-dificil');
const btnAbrirTutorial = document.querySelector('#btn-abrir-tutorial');
const btnFecharTutorial = document.querySelector('#btn-fechar-tutorial');
const btnReset = document.querySelector('.btn-reset');
const btnIniciar = document.querySelector('#btn-iniciar');
const btnDificuldades = document.querySelectorAll('.botao-dificuldade button');
const tutorialDialog = document.querySelector('#tutorial-modal');
const mobileLayout = window.matchMedia('(max-width: 768px)');
const cloverImg = document.querySelector('#clover-img');
const mensagemClover = document.querySelector('#mensagem-clover');
const tentativasSpan = document.querySelector('#tentativas');
const pontuacaoSpan = document.querySelector('#pontuacao');
const modalResultado = document.querySelector('#modal-resultado');
const modalResultadoTitulo = document.querySelector('#modal-resultado-titulo');
const modalResultadoMensagem = document.querySelector('#modal-resultado-mensagem');
const btnModalOk = document.querySelector('#btn-modal-ok');

// VARIÁVEIS GLOBAIS DO JOGO --------------------
let numeroSecreto = 0;        // Número que o jogador deve adivinhar
let maxNumero = 0;            // Limite máximo baseado na dificuldade
const maxTentativas = 5;      // Número máximo de tentativas
let tentativasRestantes = maxTentativas;
let historico = [];           // Array com os chutes do jogador
let jogoAtivo = false;        // Flag para controlar se o jogo está rodando
let pontuacao = 100;          // Pontuação do jogador (também representa a felicidade do Clover)
let animacaoDificuldadesAtiva = false;
let resultadoPendente = null;
let idAnimacaoClover = 0;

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

// Deixa dar submit em um chute por meio do Enter
inputNumero.addEventListener('keydown', (evento) => {
  if (evento.key === 'Enter' && !btnChutar.disabled) {
    evento.preventDefault();
    btnChutar.click();
  }
});

// Retorna o estado emocional do Clover baseado na pontuação (para ajudar na troca de imagens e nas mensagens)
function getEstadoClover() {
  if (pontuacao >= 80) return 'feliz';
  if (pontuacao >= 40) return 'serio';
  return 'triste';
}

// Faz o elemento pular várias vezes e ignora animações canceladas por uma nova partida
function puloMultiplo(elemento, vezes, callback, idAnimacao = idAnimacaoClover) {
  if (idAnimacao !== idAnimacaoClover) return;

  if (vezes <= 0) {
    if (callback) callback();
    return;
  }

  elemento.classList.add('clover-pulo');
  setTimeout(() => {
    if (idAnimacao !== idAnimacaoClover) return;

    elemento.classList.remove('clover-pulo');
    if (vezes === 1) {
      if (callback) callback();
      return;
    }

    setTimeout(() => {
      puloMultiplo(elemento, vezes - 1, callback, idAnimacao);
    }, 100);
  }, 300);
}

function cancelarAnimacaoClover() {
  idAnimacaoClover += 1;
  cloverImg.classList.remove('clover-pulo');
}

function iniciarMicrointeracao(resultado) {
  const idAnimacao = ++idAnimacaoClover;

  setTimeout(() => {
    if (idAnimacao !== idAnimacaoClover) return;

    if (resultado === 'acertou') {
      puloMultiplo(cloverImg, 3, () => {
        const limites = cloverImg.getBoundingClientRect();
        const origem = {
          x: (limites.left + limites.width / 2) / window.innerWidth,
          y: (limites.top + limites.height / 2) / window.innerHeight
        };
        const movimentoReduzido = window.matchMedia(
          '(prefers-reduced-motion: reduce)'
        ).matches;

        if (typeof window.confetti !== 'function') {
          throw new Error('A biblioteca canvas-confetti não foi carregada.');
        }

        window.confetti({
          particleCount: movimentoReduzido ? 48 : 120,
          spread: movimentoReduzido ? 60 : 75,
          startVelocity: movimentoReduzido ? 24 : 35,
          ticks: movimentoReduzido ? 120 : 200,
          origin: origem,
        });
      }, idAnimacao);
      return;
    }

    puloMultiplo(cloverImg, 2, () => {
      if (idAnimacao !== idAnimacaoClover) return;

      cloverImg.src = './img/Clover-feliz.png';
      cloverImg.alt = 'Clover feliz';
    }, idAnimacao);
  }, 1500);
}

function abrirModalResultado(resultado) {
  resultadoPendente = resultado;

  if (resultado === 'acertou') {
    modalResultadoTitulo.textContent = 'Parabéns! Você conseguiu! 🎉';
    modalResultadoMensagem.textContent =
      'Clover sabia que poderia contar com você 💚 Que tal tentar uma dificuldade mais alta?';
  } else {
    modalResultadoTitulo.textContent = 'Fim de jogo';
    modalResultadoMensagem.textContent =
      'Não desanime! Escolha uma dificuldade e tente novamente para deixar Clover feliz 🍀';
  }

  modalResultado.showModal();
  btnModalOk.focus();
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
    cloverImg.alt = 'Clover feliz';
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
    cloverImg.alt = `Clover ${estado}`;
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

// Anima cada dificuldade em sequência quando o jogador pede para começar
async function animarDificuldades() {
  if (animacaoDificuldadesAtiva) return;

  animacaoDificuldadesAtiva = true;
  btnIniciar.disabled = true;

  for (const botao of btnDificuldades) {
    botao.classList.add('dificuldade-pulo');
    await new Promise((resolve) => setTimeout(resolve, 500));
    botao.classList.remove('dificuldade-pulo');
  }

  animacaoDificuldadesAtiva = false;
  btnIniciar.disabled = jogoAtivo;
}

function sincronizarTutorial() {
  if (mobileLayout.matches) {
    if (tutorialDialog.open && !tutorialDialog.matches(':modal')) {
      tutorialDialog.close();
    }
    return;
  }

  if (tutorialDialog.matches(':modal')) tutorialDialog.close();
  if (!tutorialDialog.open) tutorialDialog.show();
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

  cancelarAnimacaoClover();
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
  btnReset.disabled = false;
  btnIniciar.disabled = true;
  inputNumero.focus();
}

// Termina o jogo (acerto ou erro)
function terminarJogo(resultado) {
  jogoAtivo = false;
  inputNumero.disabled = true;
  btnChutar.disabled = true;
  btnReset.disabled = true;

  if (resultado === 'acertou') {
    cloverImg.src = './img/Clover-feliz.png';
    cloverImg.alt = 'Clover feliz';
    const msg = mensagensAcerto[Math.floor(Math.random() * mensagensAcerto.length)];
    mensagemClover.textContent = msg.replace('${numeroSecreto}', numeroSecreto).replace('${historico.length}', historico.length);
  } else if (resultado === 'perdeu') {
    cloverImg.src = './img/Clover-triste.png';
    cloverImg.alt = 'Clover triste';
    const msg = mensagensPerda[Math.floor(Math.random() * mensagensPerda.length)];
    mensagemClover.textContent = msg.replace('${numeroSecreto}', numeroSecreto);
  }

  habilitarDificuldades();
  btnIniciar.disabled = animacaoDificuldadesAtiva;
  abrirModalResultado(resultado);
}

// Processa o chute do jogador
function verificarChute() {
  if (!jogoAtivo) {
    mensagemClover.textContent = 'Sei que está ansioso para Clover jogar com você, mas Clover precisa que você escolha uma dificuldade antes de iniciar o jogo 😅';
    return;
  }

  const chute = Number(inputNumero.value);
  if (!chute || chute < 1 || chute > maxNumero) {
    mensagemClover.textContent = `Digite um número inteiro entre 1 e ${maxNumero} para Clover brincar com você. Abaixo ou acima disso não vale!`;
    return;
  }

  if (historico.includes(chute)) {
    mensagemClover.textContent = `Você já tentou o número ${chute}. Escolha outro para não desperdiçar uma chance 😉`;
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
  cancelarAnimacaoClover();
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
  btnReset.disabled = true;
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
btnIniciar.addEventListener('click', () => {
  if (tutorialDialog.matches(':modal')) tutorialDialog.close();
  animarDificuldades();
  if (maxNumero === 0) iniciarJogo();
});
btnAbrirTutorial.addEventListener('click', () => {
  if (mobileLayout.matches && !tutorialDialog.open) {
    tutorialDialog.showModal();
  }
});
btnFecharTutorial.addEventListener('click', () => tutorialDialog.close());
tutorialDialog.addEventListener('close', () => {
  if (mobileLayout.matches) btnAbrirTutorial.focus();
});
mobileLayout.addEventListener('change', sincronizarTutorial);
btnModalOk.addEventListener('click', () => modalResultado.close());
modalResultado.addEventListener('cancel', (evento) => evento.preventDefault());
modalResultado.addEventListener('close', () => {
  const resultado = resultadoPendente;
  resultadoPendente = null;

  if (!resultado) return;

  btnFacil.focus();
  iniciarMicrointeracao(resultado);
});

// INICIALIZAÇÃO --------------------
window.addEventListener('load', () => {
  inputNumero.disabled = true;
  btnChutar.disabled = true;
  btnReset.disabled = true;
  atualizarHistorico();
  atualizarPontuacao();
  mensagemClover.textContent = 'Quer jogar com Clover? Escolha um modo de dificuldade para Clover e você se divertirem 🤗';
});

sincronizarTutorial();
