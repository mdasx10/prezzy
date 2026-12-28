"""Shaded pictures of the five d orbitals (surface r = |Y|), ray-marched with numpy,
for scenes/split.py."""
import numpy as np
from PIL import Image
N = 420; yaw, pitch = .62, .34
A, B = np.array([0x6C, 0xC5, 0xEE]) / 255, np.array([0x2F, 0x6F, 0xB5]) / 255      # the two signs of the wave
OX = np.array([0xB8, 0xA5, 0xFF]) / 255
Y = {'z2': lambda x, y, z: (3 * z * z - 1) / 2, 'x2y2': lambda x, y, z: (x * x - y * y) * .866,
     'xy': lambda x, y, z: x * y * 1.732, 'xz': lambda x, y, z: x * z * 1.732, 'yz': lambda x, y, z: y * z * 1.732}
cy, sy, cp, sp = np.cos(yaw), np.sin(yaw), np.cos(pitch), np.sin(pitch)
right = np.array([cy, -sy, 0]); fwd = np.array([sy * cp, cy * cp, -sp]); up = np.cross(right, fwd)
Lg = -fwd * .55 + up * .65 - right * .5; Lg /= np.linalg.norm(Lg)
def sample(f, P):
    r = np.linalg.norm(P, axis=-1) + 1e-9; u = P / r[..., None]; v = f(u[..., 0], u[..., 1], u[..., 2]); return np.abs(v) - r, v
def render(f, oxygens):
    S = 2; n = N * S; g = (np.arange(n) + .5) / n * 2 - 1; ext = 1.62
    X, Yy = np.meshgrid(g * ext, -g * ext); O = X[..., None] * right + Yy[..., None] * up
    depth = np.full((n, n), np.inf); rgb = np.zeros((n, n, 3))
    ts = np.linspace(-1.1, 1.1, 260); prev = np.full((n, n), -1.0)
    for t in ts:
        s, _ = sample(f, O + t * fwd); hit = (s > 0) & (prev <= 0) & np.isinf(depth); 
        if hit.any():
            a, b = np.full(hit.sum(), t - (ts[1] - ts[0])), np.full(hit.sum(), t)
            for _ in range(12):
                m = (a + b) / 2; sm, _v = sample(f, O[hit] + m[:, None] * fwd); b = np.where(sm > 0, m, b); a = np.where(sm > 0, a, m)
            depth[hit] = b; P = O[hit] + b[:, None] * fwd; e = 1e-3
            G = -np.stack([(sample(f, P + e * d)[0] - sample(f, P - e * d)[0]) for d in np.eye(3)], -1); G /= np.linalg.norm(G, axis=-1, keepdims=True) + 1e-9
            c = np.where((sample(f, P)[1] > 0)[:, None], A, B); dif = np.clip(G @ Lg, 0, 1); h = Lg - fwd; h /= np.linalg.norm(h)
            rgb[hit] = c * (.30 + .75 * dif)[:, None] + .35 * np.clip(G @ h, 0, 1)[:, None] ** 40
        prev = s
    if oxygens:
        R = .15
        for c0 in 1.28 * np.array([[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1.]]):
            q = O - c0; b = q @ fwd; disc = b * b - ((q * q).sum(-1) - R * R); ok = disc > 0; t = np.where(ok, -b - np.sqrt(np.where(ok, disc, 0)), np.inf)
            hit = ok & (t < depth); depth[hit] = t[hit]; nrm = (O[hit] + t[hit][:, None] * fwd - c0) / R
            rgb[hit] = OX * (.32 + .75 * np.clip(nrm @ Lg, 0, 1))[:, None]
    a = np.isfinite(depth).astype(float); im = np.dstack([np.clip(rgb, 0, 1) * a[..., None], a])
    im = im.reshape(N, S, N, S, 4).mean((1, 3)); im[..., :3] /= np.maximum(im[..., 3:], 1e-6)
    return Image.fromarray((np.clip(im, 0, 1) * 255).astype('uint8'))
for k, f in Y.items():
    render(f, False).save(f'../scenes/img/{k}.png'); render(f, True).save(f'../scenes/img/{k}_ox.png')
