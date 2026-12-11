![Banner do Lucky Number](./asset/lucky-number-banner.png)

# **Lucky Number**
## **Jogo interativo de adivinhação**

> Um trabalho escolar transformado em uma experiência lúdica no navegador que transforma a clássica lógica de adivinhação numérica em um jogo narrativo, guiado pelas reações em tempo real do mascote **Clover**.

🔗 **[Jogar agora no navegador](https://maluzuzita.github.io/lucky-number-jogo-adivinhacao/)**

---

### **01. Contexto e desafio**

Como atividade no segundo termo do curso de DS no Senai, meu professor de Front End pediu para que a sala fizesse um jogo de adivinhação para entrega. Em vez de focar apenas na lógica pura (entradas e saídas frias no navegador), tentei fazer com que o **Lucky Number** fosse além do código funcional pedido enquanto aplicava conceitos de **UI/UX e gamificação**, tendo em mente a conexão com os jogadores.
Seguindo os requisitos mínimos para concluir a atividade com nota máxima, tentei adicionar vida ao projeto e criar um mini universo para que tudo tivesse um motivo para existir no jogo.
Depois de ter entregado a atividade, revisitei o projeto. Melhorei a interface, corrigi bugs e adicionei mais medidas protetivas contra edge cases.

* **Problema inicial:** Jogo simples de "adivinhe o número" costuma ser visualmente monótono e pouco envolvente.
* **Solução:** Criação do **Clover**, um mascote com um medidor de felicidade dinâmico que reage a cada palpite, combinando níveis de dificuldade ajustáveis e dicas visuais claras para manter o jogador engajado até a vitória.

---

### 02. **Demonstração da Interface: Antes de depois**

* **INTERFACES ANTIGAS:**

**- Tela para computadores:** <br>
![Tela antiga para computadores](./asset/antiga-tela-pc.png)

**- Tela para tablets:** <br>
![Tela antiga para tablets](./asset/antiga-tela-tablet.png)

**- Tela para mobile:** <br>
![Tela antiga para mobile](./asset/antiga-tela-mobile.png)

* **INTERFACES ATUAIS:**

**- Tela para computadores:** <br>
![Tela atual para computadores](./asset/tela-computador.png)

**- Tela para tablets:** <br>
![Tela atual para tablets](./asset/tela-tablet.png)

**- Tela para mobile:** <br>
![Tela atual para mobile](./asset/tela-mobile.png)

---

### 03. **Direção de arte e decisões de UX**

#### **Sistema visual e atmosfera**
A identidade visual foi projetada para transmitir leveza, curiosidade e recompensa imediata, fugindo de interfaces escuras ou genéricas. A grande maioria das funcionalidades adicionadas vieram dos requerimentos exigidos na atividade da sala, como:

| Elemento | Papel na Interface |
| :--- | :--- |
| **Histórico de tentativas** | Mantém a memória curta do jogador livre, exibindo os números já testados para evitar repetições frustrantes. |
| **Hierarquia de dificuldade** | Botões claros (*Fácil, Médio, Difícil*) que adaptam o escopo do desafio antes mesmo do primeiro palpite. |
| **Controle de estado (RESET)** | Opção acessível para reiniciar a partida a qualquer momento sem precisar recarregar a página manualmente. |
| **Feedback orientado à ação** | A cada erro, o sistema informa imediatamente se o número secreto é maior ou menor, transformando o erro em pista. |

#### Escolhas de usabilidade (UX)
* **Mascote Clover (Estados dinâmicos):** Atua como indicador visual de progresso e tensão, mudando sua expressão e falas conforme o jogador se aproxima ou se afasta do número secreto para contribuir com a gamificação.
* **Animações de vitória e derrota:** A fim de jogo, com uma vitória ou não, Clover entrega um feedback e faz animações específicas; para derrotas, apenas reage com 2 pulos; para vitórias, Clover solta confetes e pula 3 vezes em reação.

**- Animação de vitória:** <br>
![Gif exibindo a animação de vitória](./asset/animacao-vitoria.gif)

**- Animação de derrota:** <br>
![Gif exibindo a animação de derrota](./asset/animacao-perda.gif)

* **Animações extras:** Além das animações do Clover, a sobreposição do mouse sobre diferentes elementos no jogo realizam microinterações que dão a sensação de um site mais vivo. Alguns exemplos disso são os hovers em botões e a interação do jogador com os botões de dificuldade/tutorial.

**- Animação do botão de tutorial:** <br>
![Gif exibindo a animação dos botões de dificuldade](./asset/animacao-dificuldade.gif)

* **Responsividade:** Não foi exatamente requerido que o jogo fosse responsivo, mas tentei utilizar @media, clamp() e outras medidas responsivas para treinar a minha capacidade de adaptação à diferentes tipos de tela.

---

### 04. **Arquitetura Front End**

Esse projeto surgiu com foco em treinar o domínio em JavaScript puro para trabalhar a manipulação DOM, controle de estados do jogo, responsividade e HTML semântico:

* **Stack:** `HTML5 Semântico` · `CSS3 (Flexbox & Responsividade)` · `JavaScript (ES6+)`
* **Lógica implementada:**
  * Geração dinâmica de números pseudoaleatórios baseada no nível de dificuldade selecionado.
  * Controle de fluxo de tentativas e atualização condicional dos estados visuais do mascote.
  * Validação de entradas e gerenciamento do histórico em tempo real.

* **Estrutura de pastas do projeto:**

  ```text
  ├── img/                # Ilustrações do mascote Clover e ativos visuais
  ├── css/                # Folhas de estilo e regras de responsividade
  ├── js/                 # Lógica do sorteio, validação e estados do jogo
  ├── Asset/              # Imagens do site utilizadas no readme
  └── index.html          # Estrutura principal da aplicação
  ```

---

### 05. **Rodando o projeto localmente**

```bash
# 1. Clone este repositório
git clone https://github.com/nome-do-repositorio

# 2. Acesse a pasta do projeto
cd lucky-number-jogo-adivinhacao

# 3. Abra o arquivo index.html no navegador ou utilize a extensão Live Server

# 4. Jogue.
```

---

Projetado e desenvolvido por Maria Luiza · <a href="https://github.com/maluzuzita">GitHub</a>



