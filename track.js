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
    line: 10,
  },
  // Cada entrada é [instante de início, duração da digitação, texto exibido].
  // Mantenha as entradas em ordem pelo instante de início. A indentação dentro
  // das aspas é visível no editor e representa o recuo no código da apresentação.
  // Uma duração zero mostra a linha toda de uma vez. Texto vazio cria uma linha em branco.
  // A função exibida recebe em ctx as ações fictícias da cena. Os trechos
  // formam uma única função assíncrona, exibida pelo player como texto.
  cues: [
    [0.0, 0.0, '// LINKIN PARK · GIVEN UP'],
    [0.06, 0.18, 'async function givenUp(ctx) {'],
    // O recorte começa com a cauda da frase anterior.
    [0.25, 0.54, "  ctx.voice.release('misery');"],
    // As duas entradas são divididas para acompanhar a voz em grupos menores.
    [1.55, 0.46, '  ctx.requestRelief({'],
    [2.14, 0.58, '    from: ctx.misery });'],
    [4.4, 0.46, '  ctx.requestRelief({'],
    [5.03, 0.54, '    for:'],
    [5.85, 0.28, '      ctx.me,'],
    [6.27, 0.52, "    emphasis: 'fucking',"],
    [7.4, 0.62, '    from: ctx.misery });'],
    [8.56, 0.0, "  await ctx.voice.scream('misery');"],
    [25.76, 0.0, ''],
    // As entradas do refrão separam as partes cantadas de cada frase.
    [26.3, 0.95, '  ctx.me.giveUp();'],
    [30.83, 0.53, '  ctx.me.reject('],
    [31.62, 0.54, '    ctx.feeling);'],
    [32.92, 0.45, '  const reply ='],
    [33.44, 0.44, '    ctx.listener?.reply();'],
    [34.02, 0.75, '  if (!reply) ctx.wait();'],
    [35.9, 0.66, '  ctx.remove('],
    [37.28, 0.82, '    ctx.pain, { all: true });'],
    [40.35, 1.15, '  ctx.me.suffocate();'],
    [42.48, 0.6, '  ctx.listener.explain({'],
    // A pergunta também tem uma marcação própria para a palavra enfatizada.
    [43.48, 0.36, '    question: {'],
    [44.42, 0.52, "      emphasis: 'fuck',"],
    [45.82, 0.74, "      topic: 'problem',"],
    [46.9, 0.28, '      subject: ctx.me },'],
    // O fechamento acompanha a saída da última nota sustentada.
    [49.76, 0.0, '  });'],
    [49.9, 0.0, '}'],
  ],
};
