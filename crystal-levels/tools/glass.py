"""The glass slides: a honeycomb scrambled into a random network, its energy levels, and
the proof that the gap survives. Writes ../data/glass.js.

1. Network. A honeycomb (three links per atom, periodic box) is scrambled by bond switches
   (Wooten, Winer & Weaire 1985): turn one link by 90 degrees, so its two ends swap a
   neighbour each, then relax lengths and angles. Every atom keeps exactly three links.
2. Levels. Weaire-Thorpe model: each atom carries three orbitals, one per link.
   H = beta (link pairs) - gamma (all three orbitals on one atom). Diagonalised in full at
   the start, middle and end, and compared with the formula in the network's own
   eigenvalues, which is what the page uses.
3. The bound on the slide: the gap is at least 2 beta - 3 gamma, for any such network.
4. The two boxes of atoms (glass_md.c) packed for the page, with the checks quoted in the notes:
     gcc -O3 -ffast-math -o md glass_md.c -lm
     ./md 400 .7 5 121 14 warm.bin 60000 ; ./md 400 .2 3 121 14 cold.bin 500000
     python3 glass.py warm.bin cold.bin
"""
import base64, json, os, sys
import numpy as np

BETA, GAMMA = 1.0, 0.3
HERE = os.path.dirname(os.path.abspath(__file__)); rng = np.random.default_rng(11)

# ---------- 1. the network ----------
NX, NY = 8, 5                       # rectangular cells of 4 atoms
a = 1.0; CW, CH = np.sqrt(3) * a, 3 * a
BOX = np.array([NX * CW, NY * CH])
P = []
for j in range(NY):
    for i in range(NX):
        for dx, dy in ((0, .5), (CW / 2, 1.0), (CW / 2, 2.0), (0, 2.5)):
            P.append((i * CW + dx + CW / 4, j * CH + dy * a))
P = np.array(P); N = len(P)
def wrap(d): return d - BOX * np.rint(d / BOX)
nb = [set(int(k) for k in np.where((lambda r: (r > .1) & (r < 1.1))(np.hypot(*wrap(P - P[i]).T)))[0]) for i in range(N)]
assert all(len(s) == 3 for s in nb)

def relax(P, nb, iters=400):
    """Springs on the links (length 1) and between second neighbours (sqrt 3)."""
    e1 = np.array([(i, j) for i in range(N) for j in nb[i] if i < j])
    e2 = np.array([(j, k) for i in range(N) for j in nb[i] for k in nb[i] if j < k])
    P = P.copy(); vel = np.zeros_like(P)
    for _ in range(iters):
        F = np.zeros_like(P)
        for e, r0, k in ((e1, 1.0, 1.0), (e2, np.sqrt(3), .22)):
            d = wrap(P[e[:, 0]] - P[e[:, 1]]); r = np.hypot(*d.T); f = (-k * (r - r0) / r)[:, None] * d
            np.add.at(F, e[:, 0], f); np.add.at(F, e[:, 1], -f)
        d = P[:, None] - P[None]; d = wrap(d); r = np.hypot(d[..., 0], d[..., 1]) + np.eye(N) * 9     # keep strangers apart
        push = np.where(r < 1.45, .5 * (1.45 - r) / r, 0)
        for i in range(N):
            for j in nb[i]: push[i, j] = 0
        F += (push[..., None] * d).sum(1)
        vel = .86 * vel + .25 * F; P = P + .5 * vel
    d = wrap(P[e1[:, 0]] - P[e1[:, 1]])
    return P, np.hypot(*d.T)

def crossing(P, nb):
    e = [(i, j) for i in range(N) for j in nb[i] if i < j]
    A = np.array([P[i] for i, j in e]); D = np.array([wrap(P[j] - P[i]) for i, j in e])
    for k in range(len(e)):
        o = wrap(A - A[k]); den = D[k, 0] * D[:, 1] - D[k, 1] * D[:, 0]
        with np.errstate(divide="ignore", invalid="ignore"):
            t = (o[:, 0] * D[:, 1] - o[:, 1] * D[:, 0]) / den; u = (o[:, 0] * D[k, 1] - o[:, 1] * D[k, 0]) / den
        hit = (t > .02) & (t < .98) & (u > .02) & (u < .98); hit[k] = False
        for m in np.where(hit)[0]:
            if not set(e[m]) & set(e[k]): return True
    return False

def switch(P, nb):
    """One Stone-Wales switch: turn link b-c; b gives neighbour a to c and takes d from c."""
    for _ in range(600):
        b = int(rng.integers(N)); c = int(rng.choice(sorted(nb[b])))
        ax = wrap(P[c] - P[b]); side = lambda q, o: ax[0] * wrap(P[q] - P[o])[1] - ax[1] * wrap(P[q] - P[o])[0]
        la = [q for q in nb[b] if q != c and side(q, b) > 0]; ld = [q for q in nb[c] if q != b and side(q, c) < 0]
        if not la or not ld: continue
        a_, d_ = la[0], ld[0]
        if a_ == d_ or a_ in nb[c] or d_ in nb[b]: continue
        n2 = [set(s) for s in nb]
        n2[b] -= {a_}; n2[a_] -= {b}; n2[c] -= {d_}; n2[d_] -= {c}; n2[b] |= {d_}; n2[d_] |= {b}; n2[c] |= {a_}; n2[a_] |= {c}
        if any(len(n2[p] & n2[q]) for p in range(N) for q in n2[p] if p < q): continue
        P2 = P.copy(); mid = P[b] + ax / 2; perp = np.array([-ax[1], ax[0]]) / 2      # turn the link itself
        s = 1 if (wrap(P[a_] - mid) @ perp) > 0 else -1
        P2[c] = mid + s * perp; P2[b] = mid - s * perp
        P2, r = relax(P2, n2, 160)
        if r.max() > 1.3 or r.min() < .75 or crossing(P2, n2): continue
        if not set(rings(P2, n2)) <= {5, 6, 7, 8}: continue
        return P2, n2
    return None

def rings(P, nb):
    """Sizes of the faces of the drawn network."""
    order = {i: sorted(nb[i], key=lambda j: np.arctan2(*wrap(P[j] - P[i])[::-1])) for i in range(N)}
    seen, out = set(), []
    for i in range(N):
        for j in nb[i]:
            if (i, j) in seen: continue
            p, q, n = i, j, 0
            while (p, q) not in seen:
                seen.add((p, q)); n += 1; o = order[q]; p, q = q, o[(o.index(p) + 1) % 3]
            out.append(n)
    return out

STEPS = 40; frames, links = [P.copy()], [nb]
while len(frames) <= STEPS:
    r = switch(frames[-1], links[-1])
    if r is None: break
    frames.append(r[0]); links.append(r[1])
S = len(frames) - 1
R = rings(frames[-1], links[-1]); assert len(R) == N // 2 and all(len(s) == 3 for s in links[-1])
print(f"network: {N} atoms, {S} switches, rings", {k: R.count(k) for k in sorted(set(R))})
r = relax(frames[-1], links[-1], 1)[1]; print(f"  link length {r.mean():.2f} +- {r.std():.2f}")

# ---------- 2, 3. levels, the formula and the bound ----------
def full(nb):
    ids = {(i, j): n for n, (i, j) in enumerate((i, j) for i in range(N) for j in sorted(nb[i]))}
    H = np.zeros((3 * N, 3 * N))
    for (i, j), n in ids.items():
        H[n, ids[j, i]] = BETA
        for k in nb[i]: H[n, ids[i, k]] -= GAMMA
    return np.linalg.eigvalsh(H)
def adj(nb):
    A = np.zeros((N, N))
    for i in range(N):
        for j in nb[i]: A[i, j] = 1
    return np.linalg.eigvalsh(A)
def formula(eps):
    s = np.sqrt((1.5 * GAMMA) ** 2 + BETA ** 2 - GAMMA * BETA * eps)
    return -1.5 * GAMMA - s, -1.5 * GAMMA + s
eps = [adj(n) for n in links]
for s in (0, S // 2, S):
    E = full(links[s]); lo, hi = formula(eps[s]); n = 3 * N // 2
    G = np.sort(np.r_[lo, hi])
    assert all(np.abs(E - g).min() < 1e-9 for g in G), "formula misses a level"
    rest = np.array([e for e in E if np.abs(G - e).min() > 1e-7]); assert np.allclose(np.abs(rest), BETA)
    assert E[n - 1] <= -BETA + 1e-9 and E[n] >= BETA - 3 * GAMMA - 1e-9 and E[0] >= -BETA - 3 * GAMMA - 1e-9 and E[-1] <= BETA + 1e-9
    print(f"  after {s:2d} switches: gap {E[n] - E[n-1]:.4f}, bound {2 * BETA - 3 * GAMMA:.4f}, network eigenvalues {eps[s][0]:.3f} to {eps[s][-1]:.3f}")

# ---------- 4. two boxes of atoms ----------
def box(path, n, F, L):
    raw = open(path, "rb").read(); ty = np.frombuffer(raw[:n], np.uint8); X = np.frombuffer(raw[n:], np.float32).reshape(F, n, 2).astype(float)
    X = X - (X.mean(1) - X.mean(1)[0])[:, None]; return ty, X - L * np.floor(X[0] / L)
def gofr(X, L, bins):
    h = np.zeros(len(bins) - 1)
    for x in X[::8]:
        d = x[:, None] - x[None]; d -= L * np.rint(d / L); h += np.histogram(np.hypot(d[..., 0], d[..., 1])[np.triu_indices(len(x), 1)], bins)[0]
    n = X.shape[1]; return h / len(X[::8]) / (n * (n - 1) / 2 / L ** 2 * np.pi * (bins[1:] ** 2 - bins[:-1] ** 2))
md = {}
if len(sys.argv) > 2:
    bins = np.arange(.6, 4.01, .05); L = np.sqrt(400 / 1.2)
    for k, path in (("warm", sys.argv[1]), ("cold", sys.argv[2])):
        ty, X = box(path, 400, 121, L); msd = ((X[-1] - X[0]) ** 2).sum(1); g = gofr(X, L, bins)
        d = X[60][:, None] - X[60][None]; d -= L * np.rint(d / L); nn = ((np.hypot(d[..., 0], d[..., 1]) < 1.45).sum() / 400 - 1)
        print(f"box {k}: moved {np.sqrt(np.median(msd)):.2f} (median) of an atom's width, neighbours within 1.45: {nn:.2f}, g(r) peak {g.max():.2f}")
        q = np.round((X / L) * 8192); assert np.abs(q).max() < 32767; q = q.astype(np.int16); md[k] = {"nn": round(float(nn), 2), "ty": "".join(map(str, ty)), "x": base64.b64encode(q.tobytes()).decode(), "g": [round(float(v), 3) for v in g]}
    md.update(F=121, N=400, L=round(float(L), 4), r=[round(float(b + .025), 3) for b in bins[:-1]])

# the link and the atom picked out on the proof slide: well inside the sheet, far apart
def near(fx, fy): return int(np.argmin(np.hypot(*(wrap(frames[-1] - BOX * [fx, fy]) / BOX).T)))
p = near(.66, .3); show = {"link": [p, sorted(links[-1][p])[0]], "atom": near(.36, .66)}
pack = lambda A: base64.b64encode(np.round(A).astype(np.int16).tobytes()).decode()
out = {"beta": BETA, "gamma": GAMMA, "N": N, "S": S, "box": [round(float(b), 4) for b in BOX],
       "pos": pack(np.array(frames) * 1000), "links": [[(i, j) for i in range(N) for j in sorted(n[i]) if i < j] for n in links],
       "eps": pack(np.array(eps) * 10000), "show": show, "rings": {str(k): R.count(k) for k in sorted(set(R))}, "md": md}
open(os.path.join(HERE, "../data/glass.js"), "w").write("/* Generated by tools/glass.py. Do not edit. */\nwindow.GLASS=" + json.dumps(out, separators=(",", ":")) + ";\n")
print("wrote data/glass.js", os.path.getsize(os.path.join(HERE, "../data/glass.js")) // 1024, "KB")
