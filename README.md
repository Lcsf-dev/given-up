# 🎧 Given Up · Code Player

Uma homenagem ao Linkin Park em HTML, CSS e JavaScript. O player sincroniza um trecho de **Given Up** com linhas de código animadas. Durante o grito de Chester Bennington, o painel acompanha a duração com precisão de centésimos de segundo.

[![Tela inicial do Given Up Code Player com os controles de reprodução](imagens/apresentacao.png)](https://lcsf-dev.github.io/given-up/)

## ▶️ Como abrir

1. Abra `index.html` no navegador. Se preferir, sirva a pasta com a extensão Live Server do VS Code.
2. Clique em **Play** para iniciar.
3. Use a barra de progresso para avançar ou voltar no trecho. Os demais controles reiniciam a apresentação, silenciam o áudio e abrem a tela cheia. No teclado, **Espaço** alterna entre reprodução e pausa quando o foco está fora dos controles.

## 🧩 Como funciona

| Arquivo                       | Responsabilidade                                                         |
| ----------------------------- | ------------------------------------------------------------------------ |
| `index.html`                  | Define a estrutura da página, do player e dos controles.                 |
| `style.css`                   | Estiliza a interface e adapta o layout ao tamanho da tela.               |
| `track.js`                    | Define o MP3, as marcações de tempo e as linhas de código exibidas.      |
| `timeline.js`                 | Calcula a linha ativa, o progresso da digitação e o tempo do cronômetro. |
| `app.js`                      | Lê a posição do áudio, atualiza a interface e responde aos controles.    |
| `audio/given-up-trecho.mp3`   | Trecho de 50,40 segundos usado na apresentação.                          |
| `imagens/favicon.png`         | Ícone exibido na aba do navegador.                                       |
| `imagens/apresentacao.png`    | Captura da tela inicial exibida neste README.                            |
| `imagens/previa-given-up.jpg` | Capa quadrada usada nas prévias de compartilhamento.                     |
| `imagens/compartilhar.jpg`    | Capa horizontal anterior, guardada como referência.                      |

O navegador carrega `track.js`, `timeline.js` e `app.js` nessa ordem. O tempo do MP3 orienta toda a animação. No recorte, a janela do grito vai de **8,56 s** a **25,76 s**, totalizando **17,20 s**.

## 🚀 GitHub Pages

O projeto é estático e funciona sem etapa de compilação. Em **Settings → Pages**, selecione **Deploy from a branch**, a branch **main** e a pasta **/(root)**.

## 👤 Créditos

Feito por [Lucas Fernandes](https://github.com/Lcsf-dev). A faixa **Given Up** é do Linkin Park. Este projeto é uma homenagem independente.
