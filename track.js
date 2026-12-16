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
    line: 4,
  },
  // Cada entrada é [instante de início, duração da digitação, texto exibido].
  // Mantenha as entradas em ordem pelo instante de início. A indentação dentro
  // das aspas é visível no editor e representa o recuo no código da apresentação.
  // Uma duração zero mostra a linha toda de uma vez. Texto vazio cria uma linha em branco.
  cues: [
    [0.0, 0.55, '// LINKIN PARK · GIVEN UP'],
    [0.55, 0.85, 'async function givenUp() {'],
    // As duas entradas curtas precedem a palavra sustentada no grito.
    [1.55, 1.15, '  put(me).outOf(my);'],
    [4.4, 1.25, '  put(me).outOf(my);'],
    [8.56, 0.0, '  await voice.scream(my.misery);'],
    [25.76, 0.0, ''],
    // As entradas do refrão seguem cada frase vocal, inclusive as pausas.
    [26.3, 0.95, '  me.giveUp();'],
    [30.83, 1.05, '  me.sickOf(feeling);'],
    [32.92, 0.85, '  isThere(nothing)'],
    [34.02, 0.75, '    .youCanSay();'],
    [35.9, 1.25, '  take(thisPain).allAway();'],
    [40.35, 1.15, '  me.suffocate();'],
    [42.48, 0.6, '  tellMe('],
    [43.48, 1.15, '    whatsWrong.with(me)'],
    // O fechamento acompanha a saída da última nota sustentada.
    [49.76, 0.0, '  );'],
    [49.9, 0.0, '}'],
  ],
};
