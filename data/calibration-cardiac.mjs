// Verified cardiac sodium ion-channel observations (Ednie & Bennett 2013; Zhang & Wang 2024 supplement)
// and saved calibration estimates from public/research/data/calibration-estimates.csv.
// No re-estimation is performed in the browser; curves and derivatives are evaluated analytically
// from the four-state Markov generator A(theta) via scaling-and-squaring matrix exponential.

export const SODIUM_OBSERVATIONS = [
  { x: -1.714798428, y: 0.053818182 },
  { x: -1.021651248, y: 0.087818182 },
  { x: -0.579818495, y: 0.121090909 },
  { x: -0.198450939, y: 0.135636364 },
  { x: 0.09531018, y: 0.118363636 },
  { x: 0.350656872, y: 0.09 },
  { x: 0.598836501, y: 0.064909091 },
  { x: 0.824175443, y: 0.047090909 },
  { x: 1.036736885, y: 0.033818182 },
  { x: 1.235471471, y: 0.024363636 },
  { x: 1.430311247, y: 0.017454545 },
  { x: 1.621366483, y: 0.011818182 },
  { x: 1.805004696, y: 0.008909091 },
  { x: 1.985130862, y: 0.006 },
  { x: 2.163323026, y: 0.004545455 },
  { x: 2.337952237, y: 0.002727273 },
  { x: 2.509599262, y: 0.002363636 },
  { x: 2.679650727, y: 0.001818182 },
  { x: 2.849549763, y: 0.001272727 },
];

export const CALIBRATION_METHODS = [
  {
    id: "F-L2",
    shortLabel: "L²",
    color: "#1d5fa7",
    theta: [5.39470885883859, 4.499638138406336, 3.6535489317243774],
    rmse: 0.00581672957049002,
    sd: [0.21349688479325368, 0.36576978197971827, 0.09363399304881327],
    ciLower: [4.976262653832316, 3.7827425390930207, 3.4700296776200297],
    ciUpper: [5.813155063844865, 5.216533737719652, 3.837068185828725],
    hasGuarantee: true,
  },
  {
    id: "F-Sobolev",
    shortLabel: "Sobolev W¹",
    color: "#c25123",
    theta: [4.277084748529478, 2.666728045351971, 4.286684257590302],
    rmse: 0.00866282459750874,
    sd: [0.2129137418157682, 0.4011586211759383, 0.18898248784020139],
    ciLower: [3.8597814827569126, 1.880471595759385, 3.9162853877147286],
    ciUpper: [4.694388014302043, 3.452984494944557, 4.657083127465875],
    hasGuarantee: true,
  },
  {
    id: "F-RKHS",
    shortLabel: "RKHS",
    color: "#3d7a5a",
    theta: [4.122799324122749, 2.2617197702530594, 4.4689477534888855],
    rmse: 0.00940853801771148,
    sd: null,
    ciLower: null,
    ciUpper: null,
    hasGuarantee: false,
  },
];

function matMul4(A, B) {
  const C = [
    [0, 0, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 0],
  ];
  for (let i = 0; i < 4; i++) {
    for (let k = 0; k < 4; k++) {
      const aik = A[i][k];
      if (aik === 0) continue;
      C[i][0] += aik * B[k][0];
      C[i][1] += aik * B[k][1];
      C[i][2] += aik * B[k][2];
      C[i][3] += aik * B[k][3];
    }
  }
  return C;
}

function expm4(M) {
  let maxNorm = 0;
  for (let i = 0; i < 4; i++) {
    const rowSum =
      Math.abs(M[i][0]) + Math.abs(M[i][1]) + Math.abs(M[i][2]) + Math.abs(M[i][3]);
    if (rowSum > maxNorm) maxNorm = rowSum;
  }
  const s = Math.max(0, Math.ceil(Math.log2(Math.max(maxNorm, 1e-12))) + 3);
  const scale = 2 ** -s;
  const S = M.map((row) => row.map((v) => v * scale));
  let sum = [
    [1, 0, 0, 0],
    [0, 1, 0, 0],
    [0, 0, 1, 0],
    [0, 0, 0, 1],
  ];
  let term = sum;
  for (let k = 1; k <= 18; k++) {
    const prod = matMul4(term, S);
    term = prod.map((row) => row.map((v) => v / k));
    for (let i = 0; i < 4; i++) {
      for (let j = 0; j < 4; j++) sum[i][j] += term[i][j];
    }
  }
  for (let k = 0; k < s; k++) sum = matMul4(sum, sum);
  return sum;
}

export function evalCardiacMarkov(x, theta) {
  const [a, b, c] = theta;
  const A = [
    [-b - c, a, 0, 0],
    [b, -a - b, a, 0],
    [0, b, -a - b, a],
    [0, 0, b, -a],
  ];
  const t = Math.exp(x);
  const tA = A.map((row) => row.map((v) => v * t));
  const E = expm4(tA);
  const dE = matMul4(tA, E);
  return { y: E[0][3], dy: dE[0][3] };
}

export function buildCardiacGrid(steps = 180) {
  const xMin = SODIUM_OBSERVATIONS[0].x;
  const xMax = SODIUM_OBSERVATIONS[SODIUM_OBSERVATIONS.length - 1].x;
  const xs = Array.from(
    { length: steps },
    (_, i) => xMin + ((xMax - xMin) * i) / (steps - 1),
  );
  return CALIBRATION_METHODS.map((method) => ({
    ...method,
    curve: xs.map((x) => {
      const { y, dy } = evalCardiacMarkov(x, method.theta);
      return { x, y, dy };
    }),
  }));
}
