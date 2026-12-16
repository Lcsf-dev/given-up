(() => {
  // Converte a posição do áudio em estado visual, sem depender da página.
  function getTimeline(seconds, track = globalThis.codePlayerTrack) {
    const { duration, cues, hold } = track;
    const time = Math.min(duration, Math.max(0, seconds));
    let line = 0;

    // Usa a última marcação cujo início já foi alcançado.
    for (let i = 1; i < cues.length && time >= cues[i][0]; i++) {
      line = i;
    }

    const [start, typingTime] = cues[line];
    // Uma duração de digitação igual a zero revela imediatamente a linha toda.
    const progress =
      typingTime === 0 ? 1 : Math.min(1, (time - start) / typingTime);
    const screaming = time >= hold.start && time < hold.end;
    // O cronômetro começa em zero e congela na duração total da janela.
    const held = Math.max(0, Math.min(time, hold.end) - hold.start);

    return { time, line, progress, screaming, held, done: time === duration };
  }

  function clock(seconds, hundredths = false) {
    // Compartilha a formatação entre o relógio do player e o cronômetro.
    const centiseconds = Math.max(0, Math.floor(seconds * 100 + 0.000001));
    const whole = Math.floor(centiseconds / 100);
    const pad = (value) => String(value).padStart(2, '0');
    const time = `${pad(Math.floor(whole / 60))}:${pad(whole % 60)}`;
    return hundredths ? `${time}.${pad(centiseconds % 100)}` : time;
  }

  globalThis.codePlayerTimeline = { getTimeline, clock };
})();
