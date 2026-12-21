/** Composições editoriais Gallup: fotografia P&B com geometria em verde esmeralda. */
export const editorialPhotos = {
  aiHuman: {
    src: "/editorial/editorial-ai-human.jpg",
    alt: "Dois executivos em preto e branco analisam um laptop enquanto uma mão robótica aponta para a tela, com círculos em verde esmeralda",
    width: 1280,
    height: 720,
  },
  riskGauge: {
    src: "/editorial/editorial-risk-gauge.jpg",
    alt: "Duas executivas em preto e branco colaboram em um laptop sob um arco de maturidade em tons de verde",
    width: 1280,
    height: 720,
  },
  monitoringTrend: {
    src: "/editorial/editorial-monitoring-trend.jpg",
    alt: "Um executivo e uma executiva em preto e branco revisam um laptop diante de um círculo esmeralda e uma linha de tendência ascendente",
    width: 1280,
    height: 720,
  },
  governanceBars: {
    src: "/editorial/editorial-governance-bars.jpg",
    alt: "Uma analista e um comitê de liderança em preto e branco revisam um laptop, com barras horizontais em azul-marinho e verde esmeralda",
    width: 1280,
    height: 720,
  },
  collab: {
    src: "/editorial/hero-collab.jpg",
    alt: "Dois profissionais revisando um laptop em uma mesa de trabalho",
    width: 1280,
    height: 720,
  },
} as const;

export type EditorialPhotoKey = keyof typeof editorialPhotos;
