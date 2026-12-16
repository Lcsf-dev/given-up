// Dados da apresentação, consultados por timeline.js e app.js.
// Todos os segundos são contados a partir do início do MP3 de 50,40 s.
// Esse recorte começa em 02:17,92 na faixa original.
globalThis.codePlayerTrack = {
  audio: 'audio/given-up-trecho.mp3',
  duration: 50.4,
  // Janela em que o painel acompanha o grito, medida em segundos no recorte.
  hold: {
    start: 8.56,
    end: 25.76,
    // Índice em cues, contando a primeira linha como zero.
    line: 13,
  },
  // Cada entrada é [instante de início, duração da digitação, texto exibido].
  // Mantenha as entradas em ordem pelo instante de início. A indentação dentro
  // das aspas é visível no editor e representa o recuo no código da apresentação.
  // Uma duração zero mostra a linha toda de uma vez. Texto vazio cria uma linha em branco.
  // As chamadas representam a cena em uma função assíncrona fictícia.
  // As duas palavras enfatizadas aparecem inteiras nos seus pontos de entrada.
  cues: [
    [0.0, 0.0, '// LINKIN PARK · GIVEN UP'],
    [0.06, 0.18, 'async function givenUp() {'],
    // O recorte começa com a cauda da frase anterior.
    [0.25, 0.54, '  voice.release(my.misery);'],
    [1.35, 0.0, ''],
    [1.55, 1.05, '  put(me).outOf(my);'],
    [3.95, 0.0, ''],
    // A repetição abre a chamada, passa pela ênfase e termina antes do grito.
    [4.4, 0.74, '  put(me).outOf('],
    [5.4, 0.43, '    emphasize('],
    [6.14, 0.0, "      'fucking',"],
    [7.4, 0.55, '      my.misery'],
    [8.12, 0.0, '    )'],
    [8.28, 0.0, '  );'],
    [8.43, 0.0, ''],
    [8.56, 0.0, '  await voice.scream(my.misery);'],
    [25.76, 0.0, ''],
    // As entradas do refrão separam as partes cantadas de cada frase.
    [26.3, 0.95, '  me.giveUp();'],
    [30.83, 1.05, '  me.sickOf(feeling);'],
    [32.74, 0.0, ''],
    [32.92, 0.85, '  isThere(nothing)'],
    [34.02, 0.75, '    .youCanSay();'],
    [35.75, 0.0, ''],
    [35.9, 0.66, '  take(thisPain)'],
    [37.28, 0.82, '    .allAway();'],
    [40.18, 0.0, ''],
    [40.35, 1.15, '  me.suffocate();'],
    [42.22, 0.0, ''],
    [42.48, 0.6, '  tellMe('],
    [43.48, 0.28, '    what'],
    [44.46, 0.0, "      .emphasize('fuck')"],
    [45.82, 1.12, '      .isWrongWith(me)'],
    // O fechamento acompanha a saída da última nota sustentada.
    [49.76, 0.0, '  );'],
    [49.9, 0.0, '}'],
  ],
};
