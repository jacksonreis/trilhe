/** Sons curtos gerados no navegador, sem arquivos de áudio. */
export function tocar(acertou: boolean) {
  try {
    const ctx = new AudioContext();
    const notas = acertou ? [660, 880] : [220, 165];
    notas.forEach((frequencia, i) => {
      const osc = ctx.createOscillator();
      const ganho = ctx.createGain();
      const inicio = ctx.currentTime + i * 0.11;
      osc.frequency.value = frequencia;
      ganho.gain.setValueAtTime(0.15, inicio);
      ganho.gain.exponentialRampToValueAtTime(0.001, inicio + 0.18);
      osc.connect(ganho).connect(ctx.destination);
      osc.start(inicio);
      osc.stop(inicio + 0.2);
    });
    setTimeout(() => ctx.close(), 600);
  } catch {
    // sem áudio, sem problema
  }
}
