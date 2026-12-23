// Small maths shared by every part.
export const { PI, abs, cos, exp, hypot, max, min, sin, sqrt } = Math;
export const clamp = (x) => min(1, max(0, x));
export const at = (t, [a, b]) => clamp((t - a) / (b - a));
export const mix = (a, b, k) => a + (b - a) * k;
export const smooth = (x) => x * x * x * (x * (6 * x - 15) + 10);
export const soft = (x) => x * x * (3 - 2 * x);
export const cubic = (c, u) => [0, 1].map((i) => (1 - u) ** 3 * c[0][i] + 3 * (1 - u) ** 2 * u * c[1][i] + 3 * (1 - u) * u * u * c[2][i] + u ** 3 * c[3][i]);
export const bloom = (c, ...k) => k.reduce((p, u) => p.slice(1).map((q, i) => p[i].map((v, j) => mix(v, q[j], u))), c)[0];
export const cut = (c, a, b) => [bloom(c, a, a, a), bloom(c, a, a, b), bloom(c, a, b, b), bloom(c, b, b, b)];
export const line = (c, n) => Array.from({ length: n + 1 }, (_, i) => cubic(c, i / n));
export const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
export const neg = (c) => c.map(([x, y]) => [-x, -y]);
// Wind: a few slow waves whose lengths never line up, so it never looks looped.
export const wind = (t, s = 0) => 0.5 * sin(1.13 * t + s) + 0.3 * sin(2.07 * t + 1.7 * s + 1.1) + 0.2 * sin(3.71 * t + 2.9 * s + 2.3);
