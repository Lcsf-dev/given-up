(() => {
  // Os scripts anteriores fornecem os dados do trecho e as funções de tempo.
  const track = globalThis.codePlayerTrack;
  const { getTimeline, clock } = globalThis.codePlayerTimeline;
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
  const lines = track.cues.map(([, , text]) => text);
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

    const tokens =
      /\b(async|function|await)\b|\b(me|my|voice|feeling|thisPain|nothing)\b|\b(misery|scream|giveUp|suffocate)\b|\b(givenUp|put|outOf|again|sickOf|isThere|youCanSay|take|allAway|tellMe|whatsWrong|with)\b/g;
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

  const bars = Array.from({ length: 64 }, (_, index) => {
    const bar = document.createElement('i');
    bar.className = 'bar';
    bar.style.height = `${8 + Math.abs(Math.sin(index * 7.1)) * 23}px`;
    $('bars').append(bar);
    return bar;
  });

  const milestones = [
    ...[5, 10, 15].filter((mark) => mark < holdLabel),
    holdLabel,
  ].map((mark) => {
    const label = document.createElement('span');
    label.className = 'milestone';
    $('milestones').append(label);
    return { label, mark };
  });

  function render() {
    // O relógio do áudio sincroniza a digitação, o cronômetro e os controles.
    const state = getTimeline(reachedEnd ? track.duration : audio.currentTime);
    const playing = !audio.paused && !audio.ended && !reachedEnd;

    codeNodes.forEach((node, index) => {
      const { row } = node;
      row.classList.toggle('active', index === state.line && !state.done);
      const characters = Math.ceil(lines[index].length * state.progress);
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

    // Mantém a linha ativa visível e abre o painel durante a janela do grito.
    const activeTop = codeNodes[state.line].row.offsetTop;
    const shift = state.screaming
      ? Math.max(0, activeTop - 45)
      : Math.max(0, activeTop - 220);
    $('code').style.transform = `translateY(-${shift}px)`;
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

    let phase = 'ready';
    if (hasStarted) {
      phase = 'givenUp()';
      if (state.screaming) phase = 'await voice.scream()';
      else if (state.time >= track.hold.end) phase = 'resolved';
    }
    $('phase').textContent = phase;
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

    const command = '<span class="prompt">›</span> node sustain.js';
    const result = `<br><span style="color:var(--mint)">Screams: 1 · Held: ${holdDuration.toFixed(2)} s</span><br>Chester Bennington <span style="color:var(--pink)">♥</span>`;
    $('terminal-output').innerHTML = state.done
      ? command + result
      : command + '<span class="terminal-cursor">▌</span>';
  }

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

  playButton.addEventListener('click', togglePlayback);
  $('hero-play').addEventListener('click', togglePlayback);

  // Os eventos do áudio comandam o ciclo de renderização.
  audio.addEventListener('play', () => {
    if (audio.paused) return;
    hasStarted = true;
    cancelAnimationFrame(frame);
    tick();
  });

  audio.addEventListener('pause', () => {
    cancelAnimationFrame(frame);
    render();
  });

  audio.addEventListener('ended', finish);
  audio.addEventListener('seeked', render);
  audio.addEventListener('error', () => {
    cancelAnimationFrame(frame);
    status.textContent = 'O trecho de Given Up está indisponível.';
  });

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

  muteButton.addEventListener('click', () => {
    audio.muted = !audio.muted;
  });

  audio.addEventListener('volumechange', () => {
    muteButton.setAttribute('aria-pressed', String(audio.muted));
    muteButton.title = audio.muted ? 'Reativar áudio' : 'Silenciar áudio';
  });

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

  render();
})();
