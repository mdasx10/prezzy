/* Two boxes of the same atoms, one flowing and one stuck: molecular dynamics of the
 * two-dimensional 65:35 Kob-Andersen mixture (a standard model glass former).
 * Usage: glass_md N T seed frames gap out.bin   (units: LJ, mass 1, dt 0.005)
 * Cools from T = 1.5 to T, settles, then writes N species bytes and frames x N x 2 floats
 * (unwrapped positions) with the time between frames equal to gap. */
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#define MAX 2000
static int N, ty[MAX]; static double L, x[MAX][2], v[MAX][2], f[MAX][2], u[MAX][2];
static const double EPS[2][2] = {{1, 1.5}, {1.5, .5}}, SIG[2][2] = {{1, .8}, {.8, .88}};
static double rnd(void) { return (rand() + .5) / (RAND_MAX + 1.0); }
static double gauss(void) { return sqrt(-2 * log(rnd())) * cos(2 * M_PI * rnd()); }
static int nl[MAX * 60][2], nn; static double x0[MAX][2];
static void lists(void) {
  nn = 0; for (int i = 0; i < N; i++) for (int j = i + 1; j < N; j++) {
    double a = x[i][0] - x[j][0], b = x[i][1] - x[j][1]; a -= L * rint(a / L); b -= L * rint(b / L);
    if (a * a + b * b < 2.9 * 2.9) { nl[nn][0] = i; nl[nn++][1] = j; } }
  memcpy(x0, x, sizeof x);
}
static void forces(void) {
  double m = 0; for (int i = 0; i < N; i++) { double a = x[i][0] - x0[i][0], b = x[i][1] - x0[i][1]; if (a * a + b * b > m) m = a * a + b * b; }
  if (m > .04) lists();
  memset(f, 0, sizeof f);
  for (int k = 0; k < nn; k++) {
    int i = nl[k][0], j = nl[k][1]; double a = x[i][0] - x[j][0], b = x[i][1] - x[j][1]; a -= L * rint(a / L); b -= L * rint(b / L);
    double s = SIG[ty[i]][ty[j]], r2 = (a * a + b * b) / (s * s); if (r2 > 6.25) continue;
    double i6 = 1 / (r2 * r2 * r2), F = 24 * EPS[ty[i]][ty[j]] * (2 * i6 * i6 - i6) / (r2 * s * s); if (F > 1e4) F = 1e4;
    f[i][0] += F * a; f[i][1] += F * b; f[j][0] -= F * a; f[j][1] -= F * b; }
}
static void step(double dt, double T, double g) {   /* velocity Verlet, Langevin bath when g > 0 */
  for (int i = 0; i < N; i++) for (int d = 0; d < 2; d++) { v[i][d] += .5 * dt * f[i][d]; x[i][d] += dt * v[i][d]; }
  forces(); double c = exp(-g * dt), s = sqrt(T * (1 - c * c));
  for (int i = 0; i < N; i++) for (int d = 0; d < 2; d++) { v[i][d] += .5 * dt * f[i][d]; if (g > 0) v[i][d] = c * v[i][d] + s * gauss(); }
}
int main(int n, char **a) {
  N = atoi(a[1]); double T = atof(a[2]); srand(atoi(a[3])); int F = atoi(a[4]); double gap = atof(a[5]); L = sqrt(N / 1.2);
  int q = ceil(sqrt(N)); for (int i = 0; i < N; i++) { ty[i] = i >= N * 65 / 100; x[i][0] = (i % q + .5) * L / q; x[i][1] = (i / q + .5) * L / q; }
  for (int i = N - 1; i > 0; i--) { int j = rand() % (i + 1), t = ty[i]; ty[i] = ty[j]; ty[j] = t; }
  lists(); forces(); double dt = .005; long steps = atol(a[7]);
  for (int i = 0; i < 4000; i++) step(i < 2000 ? .001 : dt, 1.5, 2);
  for (long i = 0; i < steps; i++) step(dt, 1.5 + (T - 1.5) * fmin(1, 1.25 * i / steps), .5);
  FILE *o = fopen(a[6], "wb"); for (int i = 0; i < N; i++) fputc(ty[i], o); int per = rint(gap / dt); double ke = 0;
  for (int k = 0; k < F; k++) { float p[MAX][2]; for (int i = 0; i < N; i++) { p[i][0] = x[i][0]; p[i][1] = x[i][1]; ke += .5 * (v[i][0] * v[i][0] + v[i][1] * v[i][1]); } fwrite(p, sizeof(float), 2 * N, o); for (int s = 0; s < per; s++) step(dt, T, .02); }
  fclose(o); printf("N %d L %.4f T set %.2f measured %.3f\n", N, L, T, ke / F / N); return 0;
}
