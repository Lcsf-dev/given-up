// Este arquivo liga a interface ao MP3. A função externa mantém as variáveis
// do player isoladas. Os outros scripts compartilham apenas dados e cálculos.
(() => {
  // index.html carrega track.js e timeline.js antes deste arquivo.
  const track = globalThis.codePlayerTrack;
  const { getTimeline, clock } = globalThis.codePlayerTimeline;

  // Os nomes passados a $ correspondem aos atributos id em index.html.
  const $ = (id) => document.getElementById(id);
  const audio = $('audio');
  const seek = $('seek');
  const player = $('player');
  const playButton = $('play');
  const playSymbol = $('play-symbol');
  const playLabel = $('play-label');
  const muteButton = $('mute');
  const overlay = $('start-overlay');
  const status = $('status');

  const holdDuration = track.hold.end - track.hold.start;
  const holdLabel = Number(holdDuration.toFixed(2));
  // Cada marcação contém dois tempos e um texto. Aqui extraímos só o texto
  // para criar as linhas que vão aparecer no editor.
  const lines = track.cues.map(([, , text]) => text);
  const indents = lines.map((text) => text.length - text.trimStart().length);

  // frame guarda o pedido de atualização pendente. hasStarted controla a
  // abertura e reachedEnd também cobre o fim definido na configuração do trecho.
  let frame = 0;
  let hasStarted = false;
  let reachedEnd = false;

  // O MP3 e o controle de posição usam os mesmos limites definidos em track.js.
  audio.src = track.audio;
  seek.max = track.duration;
  $('hold-tick').textContent = `${holdLabel} s`;

  function highlight(text) {
    // Escapa o texto exibido antes de inserir as marcações de destaque no HTML.
    const escaped = text
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;');
    if (escaped.trim().startsWith('//')) {
      return `<span class="token-comment">${escaped}</span>`;
    }

    // Cada grupo da expressão identifica palavras que recebem uma cor em
    // style.css. O conteúdo exibido continua sendo texto, mesmo quando incompleto.
    const tokens =
      /\b(async|function|await)\b|\b(me|my|voice|feeling|nothing|thisPain|what)\b|\b(misery|scream|giveUp|suffocate|fucking|fuck)\b|\b(givenUp|release|put|outOf|emphasize|sickOf|isThere|youCanSay|take|allAway|tellMe|isWrongWith)\b/g;
    return escaped.replace(tokens, (word, keyword, object, property) => {
      const kind = keyword
        ? 'key'
        : object
          ? 'object'
          : property
            ? 'property'
            : 'method';
      return `<span class="token-${kind}">${word}</span>`;
    });
  }

  // Cria as linhas uma vez. A reprodução altera apenas o conteúdo visível.
  const codeNodes = lines.map((_, index) => {
    const row = document.createElement('div');
    row.className = 'code-line';
    row.innerHTML = `<span class="line-number">${index + 1}</span><span class="line-content"></span>`;
    $('code').append(row);
    return { row, visible: '' };
  });

  // As alturas decorativas formam um desenho fixo. A cor das barras avança
  // com o tempo decorrido no cronômetro do grito.
  const bars = Array.from({ length: 64 }, (_, index) => {
    const bar = document.createElement('i');
    bar.className = 'bar';
    bar.style.height = `${8 + Math.abs(Math.sin(index * 7.1)) * 23}px`;
    $('bars').append(bar);
    return bar;
  });

  // Inclui apenas marcas anteriores ao fim do grito e acrescenta a duração
  // total como último marco. Assim, as marcas se adaptam ao trecho configurado.
  const milestones = [
    ...[5, 10, 15].filter((mark) => mark < holdLabel),
    holdLabel,
  ].map((mark) => {
    const label = document.createElement('span');
    label.className = 'milestone';
    $('milestones').append(label);
    return { label, mark };
  });

  // Atualiza a página a partir de um único estado. A mesma função serve para
  // reprodução, pausa e navegação manual pela barra de progresso.
  function render() {
    // O relógio do áudio sincroniza a digitação, o cronômetro e os controles.
    const state = getTimeline(reachedEnd ? track.duration : audio.currentTime);
    const playing = !audio.paused && !audio.ended && !reachedEnd;

    // Linhas anteriores ficam completas, a linha atual aparece aos poucos e
    // as próximas ficam vazias. O texto em cache evita reescrever linhas iguais.
    codeNodes.forEach((node, index) => {
      const { row } = node;
      row.classList.toggle('active', index === state.line && !state.done);
      // O recuo aparece junto da letra inicial para que a frase comece
      // visivelmente no instante marcado, mesmo quando a linha é indentada.
      const indent = indents[index];
      const characters =
        indent +
        Math.max(1, Math.ceil((lines[index].length - indent) * state.progress));
      const visible =
        index < state.line
          ? lines[index]
          : index === state.line
            ? lines[index].slice(0, characters)
            : '';
      if (node.visible !== visible) {
        node.visible = visible;
        row.lastElementChild.innerHTML = highlight(visible);
      }
    });

    // Desloca o bloco de código para manter a linha ativa visível. Durante
    // o grito, ela fica mais perto do topo para dar espaço ao painel.
    const activeTop = codeNodes[state.line].row.offsetTop;
    const shift = state.screaming
      ? Math.max(0, activeTop - 45)
      : Math.max(0, activeTop - 220);
    $('code').style.transform = `translateY(-${shift}px)`;

    // Atualiza os centésimos, as barras e os marcos usando o tempo decorrido
    // dentro da janela do grito, contado a partir do início dessa janela.
    $('performance').hidden = !state.screaming;
    const [whole, fraction] = clock(state.held, true).split('.');
    $('timer').innerHTML = `${whole}<span>.${fraction}</span><small>s</small>`;
    bars.forEach((bar, index) => {
      bar.classList.toggle(
        'filled',
        (index + 1) / bars.length <= state.held / holdDuration,
      );
    });
    milestones.forEach(({ label, mark }) => {
      const passed = state.held + 0.000001 >= mark;
      label.classList.toggle('passed', passed);
      label.textContent = `${passed ? '✓' : '○'} ${mark}s`;
    });

    // O caminho no topo do editor acompanha a fase da apresentação.
    let phase = 'ready';
    if (hasStarted) {
      phase = 'givenUp()';
      if (state.screaming) phase = 'await voice.scream()';
      else if (state.time >= track.hold.end) phase = 'resolved';
    }
    $('phase').textContent = phase;

    // A barra e o relógio usam a mesma posição. aria-valuetext apresenta
    // a posição em minutos e segundos para leitores de tela.
    seek.value = state.time;
    seek.setAttribute(
      'aria-valuetext',
      `${clock(state.time)} de ${clock(track.duration)}`,
    );
    $('timecode').textContent =
      `${clock(state.time)} / ${clock(track.duration)}`;
    // Mantém o conteúdo do botão estável entre o toque e o clique.
    const label = playing ? 'Pausar' : state.done ? 'Repetir' : 'Play';
    if (playLabel.textContent !== label) {
      playLabel.textContent = label;
      playSymbol.textContent = playing ? 'Ⅱ' : state.done ? '↺' : '▶';
      playButton.setAttribute(
        'aria-label',
        playing
          ? 'Pausar apresentação'
          : state.done
            ? 'Repetir apresentação'
            : 'Reproduzir apresentação',
      );
    }
    overlay.hidden = hasStarted;
    $('terminal-state').textContent = state.done
      ? 'CONCLUÍDO'
      : playing
        ? 'EXECUTANDO'
        : hasStarted
          ? 'PAUSADO'
          : 'PRONTO';

    // O terminal é uma simulação visual. O comando mostrado faz parte da
    // apresentação e a saída só aparece quando o trecho termina.
    const command = '<span class="prompt">›</span> node sustain.js';
    const result = `<br><span style="color:var(--mint)">Screams: 1 · Held: ${holdDuration.toFixed(2)} s</span><br>Chester Bennington <span style="color:var(--pink)">♥</span>`;
    $('terminal-output').innerHTML = state.done
      ? command + result
      : command + '<span class="terminal-cursor">▌</span>';
  }

  // Tanto o fim do MP3 como a chegada ao limite configurado passam aqui.
  function finish() {
    reachedEnd = true;
    audio.pause();
    status.textContent = 'Apresentação concluída.';
    render();
  }

  function tick() {
    if (audio.currentTime >= track.duration) {
      finish();
      return;
    }

    // Atualiza a animação a cada quadro enquanto o áudio estiver tocando.
    render();
    if (!audio.paused) frame = requestAnimationFrame(tick);
  }

  async function togglePlayback() {
    // O navegador já permite pausar enquanto ainda carrega o áudio.
    if (!audio.paused && !audio.ended) {
      audio.pause();
      status.textContent = 'Apresentação pausada.';
      return;
    }

    // Depois do fim, o próximo Play volta ao início. Durante uma pausa no
    // meio do trecho, o áudio mantém a posição atual para poder continuar.
    if (reachedEnd || audio.ended || audio.currentTime >= track.duration) {
      reachedEnd = false;
      audio.currentTime = 0;
    }

    try {
      await audio.play();
      if (!audio.paused) status.textContent = 'Reproduzindo Given Up.';
    } catch (error) {
      // Pausar ou reiniciar antes do carregamento cancela a tentativa de Play.
      if (error.name === 'AbortError') return;
      status.textContent =
        'Não foi possível tocar o trecho de Given Up. Verifique se o MP3 está na pasta audio.';
    }
  }

  // O botão da abertura e o da barra inferior usam a mesma ação de reprodução.
  playButton.addEventListener('click', togglePlayback);
  $('hero-play').addEventListener('click', togglePlayback);

  // O evento play inicia o ciclo. Cancelar o quadro anterior garante que
  // apenas um ciclo continue ativo ao retomar a reprodução.
  audio.addEventListener('play', () => {
    if (audio.paused) return;
    hasStarted = true;
    cancelAnimationFrame(frame);
    tick();
  });

  // Na pausa, paramos o ciclo e atualizamos a interface uma última vez.
  audio.addEventListener('pause', () => {
    cancelAnimationFrame(frame);
    render();
  });

  audio.addEventListener('ended', finish);
  // O navegador envia seeked quando termina de mudar a posição do áudio.
  audio.addEventListener('seeked', render);
  audio.addEventListener('error', () => {
    cancelAnimationFrame(frame);
    status.textContent = 'O trecho de Given Up está indisponível.';
  });

  // Reiniciar volta ao ponto zero e mostra de novo a abertura.
  $('restart').addEventListener('click', () => {
    audio.pause();
    audio.currentTime = 0;
    reachedEnd = false;
    hasStarted = false;
    status.textContent = 'Apresentação reiniciada.';
    render();
  });

  seek.addEventListener('input', () => {
    // Mover o controle reposiciona o áudio e, com ele, toda a apresentação.
    const target = Number(seek.value);
    hasStarted = true;
    audio.currentTime = target;
    if (target >= track.duration) {
      finish();
      return;
    }
    reachedEnd = false;
    render();
  });

  // O clique altera o áudio. O evento volumechange sincroniza o ícone e a
  // descrição acessível com o estado real, sem interferir na reprodução.
  muteButton.addEventListener('click', () => {
    audio.muted = !audio.muted;
  });

  audio.addEventListener('volumechange', () => {
    muteButton.setAttribute('aria-pressed', String(audio.muted));
    muteButton.title = audio.muted ? 'Reativar áudio' : 'Silenciar áudio';
  });

  // Usa a tela cheia do navegador quando disponível. Em caso de falha,
  // aplica o modo foco, que é controlado pela classe .focus no CSS.
  $('fullscreen').addEventListener('click', async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await player.requestFullscreen();
    } catch {
      player.classList.toggle('focus');
    }
    render();
  });

  $('focus').addEventListener('click', () => {
    const enabled = player.classList.toggle('focus');
    $('focus').textContent = enabled ? 'Sair do foco' : 'Foco';
    render();
  });

  // O atalho de Espaço funciona fora dos controles interativos. Quando um
  // botão ou campo tem foco, deixamos o navegador tratar a tecla normalmente.
  document.addEventListener('keydown', (event) => {
    if (
      event.repeat ||
      /^(INPUT|BUTTON|TEXTAREA|SELECT|A)$/.test(event.target.tagName)
    )
      return;
    if (event.code === 'Space') {
      event.preventDefault();
      togglePlayback();
    }
  });

  // Aplica o estado inicial antes da primeira interação.
  render();
})();
