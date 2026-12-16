(() => {
  // Recebe o tempo em segundos e devolve o estado que app.js usa para desenhar.
  // Como o cálculo não depende do HTML, a mesma posição sempre gera o mesmo
  // resultado, seja durante a reprodução, seja após mover a barra manualmente.
  function getTimeline(seconds, track = globalThis.codePlayerTrack) {
    const { duration, cues, hold } = track;

    // Limita o cálculo ao intervalo entre o início e o fim do trecho.
    const time = Math.min(duration, Math.max(0, seconds));
    let line = 0;

    // As marcações de track.js estão em ordem crescente. A última cujo tempo
    // já foi alcançado define o índice da linha atual.
    for (let i = 1; i < cues.length && time >= cues[i][0]; i++) {
      line = i;
    }

    const [start, typingTime] = cues[line];
    // O progresso vai de 0 a 1. Por exemplo, 0,5 revela metade da linha.
    // Uma duração igual a zero revela o texto imediatamente.
    const progress =
      typingTime === 0 ? 1 : Math.min(1, (time - start) / typingTime);
    // A janela inclui o início. No instante final, o painel já é ocultado.
    const screaming = time >= hold.start && time < hold.end;

    // O cronômetro fica em zero antes do grito e para de avançar no fim dele.
    const held = Math.max(0, Math.min(time, hold.end) - hold.start);

    return { time, line, progress, screaming, held, done: time === duration };
  }

  function clock(seconds, hundredths = false) {
    // Usa centésimos inteiros para montar MM:SS e, quando solicitado, .CC.
    // A margem pequena evita perder um centésimo por arredondamento binário.
    const centiseconds = Math.max(0, Math.floor(seconds * 100 + 0.000001));
    const whole = Math.floor(centiseconds / 100);
    const pad = (value) => String(value).padStart(2, '0');
    const time = `${pad(Math.floor(whole / 60))}:${pad(whole % 60)}`;
    return hundredths ? `${time}.${pad(centiseconds % 100)}` : time;
  }

  // Os scripts clássicos de index.html compartilham estas funções por globalThis.
  globalThis.codePlayerTimeline = { getTimeline, clock };
})();
