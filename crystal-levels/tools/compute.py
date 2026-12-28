"""Every computed number in the talk, checked, written to ../data/crystal.js.

1. d3 multiplets of Cr3+ in an octahedral field: exact diagonalisation of the
   120 three-electron states (Racah B, C for repulsion, 10Dq for the field).
2. The one-dimensional "atom": V = -U sech^2(x/w), whose levels are known exactly.
   The page solves the same Schroedinger equation live; the values here test it.
3. Published numbers used on the slides, with their sources.
4. The formulas on the slides, tested: the two-atom matrix, the cosine band against
   20 atoms, and 10Dq from six point charges (matrix elements and size).
"""
import itertools, json, math, os
import numpy as np
from scipy.linalg import eigh_tridiagonal
from scipy.optimize import fsolve
from sympy.physics.wigner import gaunt

# ---------- 1. d3 in an octahedral field ----------
L = 2
def ck(k, m1, m2):
    """Condon-Shortley c^k(2 m1, 2 m2)."""
    q = m1 - m2
    if abs(q) > k: return 0.0
    return float((-1) ** m1 * math.sqrt(4 * math.pi / (2 * k + 1)) * gaunt(L, k, L, -m1, q, m2))
C = {(k, a, b): ck(k, a, b) for k in (0, 2, 4) for a in range(-2, 3) for b in range(-2, 3)}
orb = [(m, s) for s in (0, 1) for m in range(-2, 3)]

def two_body(Fk):
    g = np.zeros((10,) * 4)
    for i, (a, sa) in enumerate(orb):
        for j, (b, sb) in enumerate(orb):
            for k_, (c, sc) in enumerate(orb):
                for l, (d, sd) in enumerate(orb):
                    if sa == sc and sb == sd and a + b == c + d:
                        g[i, j, k_, l] = sum(F * C[k, a, c] * C[k, d, b] for k, F in Fk.items())
    return g

def one_body(dq):
    """Octahedral field in the |m> basis: e_g at +6Dq, t_2g at -4Dq."""
    h = np.zeros((5, 5)); m = {v: i for i, v in enumerate(range(-2, 3))}
    h[m[0], m[0]] = 6; h[m[1], m[1]] = h[m[-1], m[-1]] = -4
    h[m[2], m[2]] = h[m[-2], m[-2]] = 1; h[m[2], m[-2]] = h[m[-2], m[2]] = 5
    return np.kron(np.eye(2), h * dq)

dets = list(itertools.combinations(range(10), 3)); idx = {d: i for i, d in enumerate(dets)}
def many(h, g):
    H = np.zeros((120, 120))
    def ann(st, i):
        if i not in st: return None, 0
        p = st.index(i); return st[:p] + st[p + 1:], (-1) ** p
    def cre(st, i):
        if i in st: return None, 0
        p = sum(x < i for x in st); return tuple(sorted(st + (i,))), (-1) ** p
    for J, st in enumerate(dets):
        for k in st:
            s1, f1 = ann(st, k)
            for i in range(10):
                if h is not None and h[i, k]:
                    s, f = cre(s1, i)
                    if s: H[idx[s], J] += f1 * f * h[i, k]
            if g is None: continue
            for l in s1:
                s2, f2 = ann(s1, l)
                for i, j in itertools.product(range(10), repeat=2):
                    v = g[i, j, k, l]
                    if v:
                        s3, f3 = cre(s2, j)
                        if not s3: continue
                        s4, f4 = cre(s3, i)
                        if s4: H[idx[s4], J] += .5 * v * f1 * f2 * f3 * f4
    return H
# F2 = 49B + 7C, F4 = 12.6C  ->  H = B*HB + C*HC + Dq*HD
HB = many(None, two_body({2: 49.0})); HC = many(None, two_body({2: 7.0, 4: 12.6})); HD = many(one_body(1.0), None)
# S^2 for labelling the spin
Sp = np.zeros((120, 120))
for J, st in enumerate(dets):
    for k in st:
        if k < 5 and k + 5 not in st:           # flip up(0) -> down(1)
            p = st.index(k); r = st[:p] + st[p + 1:]; q = sum(x < k + 5 for x in r)
            Sp[idx[tuple(sorted(r + (k + 5,)))], J] += (-1) ** (p + q)
Sz = np.diag([sum(.5 if x < 5 else -.5 for x in d) for d in dets])
S2 = (Sp @ Sp.T + Sp.T @ Sp) / 2 + Sz @ Sz

def levels(dq, B, Cc):
    w, v = np.linalg.eigh(B * HB + Cc * HC + dq * HD + 1e-3 * S2)
    s2 = np.einsum('ij,ik,kj->j', v, S2, v)
    w = w - w[0]
    quart = [e for e, s in zip(w, s2) if s > 3]; doub = [e for e, s in zip(w, s2) if s < 1.5]
    def uniq(x):
        o = []
        for e in x:
            if not o or e - o[-1] > 1: o.append(float(e))
        return o
    return uniq(quart), uniq(doub)

# checks: free ion 4P - 4F = 15B; 4T2 = 10Dq exactly; 4T1 closed form
q, _ = levels(0, 650, 3000); assert abs(q[1] - 15 * 650) < .5, q
def T1(d, B): return .5 * (15 * B + 3 * d) - .5 * math.sqrt((15 * B - d) ** 2 + 12 * B * d)
q, _ = levels(1807, 650, 3000); assert abs(q[1] - 18070) < .5 and abs(q[2] - T1(18070, 650)) < .5, q

RUBY = dict(dq10=18070, t1=24400, R=694.3, d=1.965)      # d in angstrom
EMER = dict(dq10=16130, t1=23300, R=683.0, d=1.975)
def fit(g):
    def f(p):
        q, d = levels(g['dq10'] / 10, p[0] * 100, p[1] * 1000); return [q[2] - g['t1'], d[0] - 1e7 / g['R']]
    s = fsolve(f, [6.5, 3.1]); return s[0] * 100, s[1] * 1000
RUBY['B'], RUBY['C'] = fit(RUBY); EMER['B'], EMER['C'] = fit(EMER)
Bm, Cm = RUBY['B'], RUBY['C']
xs = np.arange(0, 24001, 500); ts = {'x': xs.tolist(), 'T2': [], 'T1': [], 'E': []}
for x in xs:
    q, d = levels(x / 10, Bm, Cm)
    ts['T2'].append(float(x)); ts['T1'].append(T1(x, Bm)); ts['E'].append(d[0])
i = {x: k for k, x in enumerate(xs)}
print('fit ruby  B=%.0f C=%.0f' % (Bm, Cm), ' emerald B=%.0f C=%.0f' % (EMER['B'], EMER['C']))
print('2E with ruby B,C: at 16000 %.0f, at 18000 %.0f' % (ts['E'][i[16000]], ts['E'][i[18000]]))
# lowest doublet is only a level above a quartet ground state below the spin crossover; hide where it is < 0
ts['E'] = [round(e) for e in ts['E']]; ts['T1'] = [round(e) for e in ts['T1']]

# ---------- 2. the 1D atom ----------
K = 3.80998                       # hbar^2/2m, eV A^2
w = 1.5; lam = 2; U = lam * (lam + 1) * K / w ** 2
exact = [-K / w ** 2 * (lam - n) ** 2 for n in range(2)]
def chain(N, a, dx=.02, pad=11):
    c = (np.arange(N) - (N - 1) / 2) * a; X = np.arange(c[0] - pad, c[-1] + pad, dx)
    V = -U * sum(1 / np.cosh((X - x0) / w) ** 2 for x0 in c)
    e = eigh_tridiagonal(V + 2 * K / dx ** 2, -K / dx ** 2 * np.ones(len(X) - 1), select='i', select_range=(0, 2 * N - 1))[0]
    return e
e1 = chain(1, 5); assert np.allclose(e1, exact, atol=2e-3), (e1, exact)
print('one atom', e1, 'U=%.2f' % U)
for a in (12, 8, 6, 5, 4.5): print('two atoms a=%s' % a, chain(2, a).round(3))
for N in (1, 2, 3, 5, 10, 20, 40):
    e = chain(N, 5.0); print(N, 'lower %.3f..%.3f  upper %.3f..%.3f  gap %.2f' % (e[0], e[N - 1], e[N], e[-1], e[N] - e[N - 1]))

# ---------- 3. ruby pressure scale (Mao et al. 1986) ----------
A_, B_, l0 = 1904.0, 7.665, 694.24
mao = lambda P: l0 * (1 + P * B_ / A_) ** (1 / B_)
print('ruby line: 10 GPa %.2f nm, 80 GPa %.2f nm' % (mao(10), mao(80)))
print('distance alone (R^-4.5): %.0f cm-1 of %d' % (EMER['dq10'] * ((EMER['d'] / RUBY['d']) ** 4.5 - 1), RUBY['dq10'] - EMER['dq10']))

# ---------- 4. the formulas on the slides ----------
# one atom: E_n = -(K/w^2)(s+1-n)^2 with s(s+1) = U w^2/K
s_ = (-1 + math.sqrt(1 + 4 * U * w * w / K)) / 2; assert abs(s_ - 2) < 1e-9 and np.allclose([-K / w ** 2 * (s_ + 1 - n) ** 2 for n in (1, 2)], exact)
# two atoms: E = alpha +- beta defines alpha and beta (orthogonalised orbitals)
p2 = chain(2, 5); print('upper pair at 5 A: alpha %.3f beta %.3f' % ((p2[2] + p2[3]) / 2, (p2[3] - p2[2]) / 2))
# many atoms: E = alpha + 2 beta cos ka, k = j pi/((N+1)a), least-squares fit to 20 atoms
e20 = chain(20, 5.0); ka = np.arange(1, 21) * math.pi / 21
def cosfit(E, m):
    A = np.array([np.cos(q * ka) for q in range(m + 1)]).T; c = np.linalg.lstsq(A, E, rcond=None)[0]
    return c.tolist(), float(abs(A @ c - E).max())
lo1, rl = cosfit(e20[:20], 1); hi1, rh = cosfit(e20[20:][::-1], 1); hi4, r4 = cosfit(e20[20:][::-1], 4)
print('cosine fits: lower off by at most %.4f eV, upper %.2f eV, upper with 4 neighbours %.3f eV' % (rl, rh, r4)); print(' upper alpha %.2f beta %.2f' % (hi1[0], hi1[1] / 2))
# six point charges: matrix elements of V between d orbitals at radius r (units of the metal-oxygen distance), brute force
ct, wt = np.polynomial.legendre.leggauss(200); ph = np.arange(400) * math.pi / 200
CT, PH = np.meshgrid(ct, ph, indexing='ij'); Wt = wt[:, None] * np.ones_like(PH); ST = np.sqrt(1 - CT * CT)
for r in (.2, .5):
    V6 = sum(1 / np.sqrt((r * ST * np.cos(PH) - a) ** 2 + (r * ST * np.sin(PH) - b) ** 2 + (r * CT - c) ** 2)
             for a, b, c in ((1, 0, 0), (-1, 0, 0), (0, 1, 0), (0, -1, 0), (0, 0, 1), (0, 0, -1)))
    n2 = (ST ** 4 * Wt).sum(); diag = (ST ** 4 * V6 * Wt).sum() / n2 - 6; off = (ST ** 4 * np.cos(4 * PH) * V6 * Wt).sum() / n2
    dq = r ** 4 / 6                    # 10Dq = (5/3) r^4/a^5
    assert abs(diag / dq - 1) < 1e-6 and abs(off / dq - 5) < 1e-6, (diag / dq, off / dq)
# and their size for real chromium: <r^4> from tools/radial.py (Hartree-Fock, Cr3+)
R4, BOHR, HART = 4.23, .529177, 27.2114
pc = lambda a: 5 / 3 * 2 * R4 / (a / BOHR) ** 5 * HART
print('10Dq from six -2e charges at 1.965 A: %.2f eV, measured %.2f eV, ratio %.2f' % (pc(1.965), RUBY['dq10'] / 8065.54, pc(1.965) / (RUBY['dq10'] / 8065.54)))
print('distance alone x%.3f, measured x%.3f' % ((EMER['d'] / RUBY['d']) ** 4.5, RUBY['dq10'] / EMER['dq10']))
print('2E without the crystal, 9B+3C = %.0f, measured %.0f cm-1' % (9 * Bm + 3 * Cm, 1e7 / RUBY['R']))

out = dict(ruby=RUBY, emerald=EMER, ts=ts, atom=dict(K=K, w=w, U=U, exact=exact),
           theory=dict(emerald=[16188, 15739, 16130], ruby=[16043, 18179, 18070]), mao=dict(A=A_, B=B_, l0=l0),
           fit=dict(lo=lo1, hi=hi1, hi4=hi4), point=dict(ruby=pc(1.965), r4=R4),
           test=dict(two5=chain(2, 5).tolist(), twenty5=[float(chain(20, 5)[j]) for j in (0, 19, 20, 39)]))
p = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'crystal.js')
open(p, 'w').write('window.CRYSTAL = ' + json.dumps(out) + ';\n')
