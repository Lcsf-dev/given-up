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
    line: 6,
  },
  // Cada entrada é [instante de início, duração da digitação, texto exibido].
  // Mantenha as entradas em ordem pelo instante de início. A indentação dentro
  // das aspas é visível no editor e representa o recuo no código da apresentação.
  // Uma duração zero mostra a linha toda de uma vez. Texto vazio cria uma linha em branco.
  cues: [
    [0.0, 0.55, '// LINKIN PARK · GIVEN UP'],
    [0.55, 0.85, 'async function givenUp() {'],
    [1.68, 1.15, '  put(me).outOf(my.misery);'],
    [3.75, 1.25, '  put(me).outOf(my.misery)'],
    [5.05, 0.4, '    .again();'],
    [6.1, 1.55, '  put(me).outOf(my.misery);'],
    [8.56, 0.0, '  await voice.scream();'],
    [25.76, 0.0, ''],
    [26.1, 0.75, '  me.giveUp();'],
    [27.53, 1.05, '  me.sickOf(feeling);'],
    [29.75, 0.75, '  isThere(nothing)'],
    [30.55, 0.65, '    .youCanSay();'],
    [32.45, 1.25, '  take(thisPain).allAway();'],
    [34.85, 1.15, '  me.suffocate();'],
    [37.2, 0.6, '  tellMe('],
    [38.1, 1.05, '    whatsWrong.with(me)'],
    [39.4, 0.25, '  );'],
    [40.1, 0.0, '}'],
  ],
};
