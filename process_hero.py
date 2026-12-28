"""Convierte las láminas del personaje (art_raw/hero0..8.png, 4x3 poses sobre fondo liso) en www/img/hero*.webp y anota dónde pisa cada pose.
Uso: python process_hero.py"""
import os, json
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image
R = os.path.dirname(os.path.abspath(__file__)); CW, CH = 240, 214; UP = 16  # tamaño final de cada casilla
def key(im):
    a = np.asarray(im.convert('RGB')).astype(np.float32); r, g, b = a[..., 0], a[..., 1], a[..., 2]; c = np.median(a[:12, :12].reshape(-1, 3), 0)
    if c[1] > 180 and c[0] < 90:  # fondo verde
        m = g - np.maximum(r, b); al = np.clip(1 - (m - 25) / 110, 0, 1); g = np.where(m > 8, np.maximum(r, b) + 4, g)
    else:  # fondo magenta
        m = np.minimum(r, b) - g; al = np.clip(1 - (m - 25) / 110, 0, 1); k = m > 8; r = np.where(k, np.minimum(r, g + 4), r); b = np.where(k, np.minimum(b, g + 4), b)
    if c[1] > 180: g = np.where(al < .97, np.minimum(g, np.maximum(r * .8, b)), g)  # sin halo verde en los bordes
    return np.dstack([r, g, b, al * 255]).clip(0, 255).astype(np.uint8)
def label(m):
    """Figuras conexas de una máscara (tramos por fila unidos entre filas): etiquetas, cuántas, caja y área de cada una."""
    up, prev, runs = [], [], []
    def root(k):
        while up[k] != k: up[k] = up[up[k]]; k = up[k]
        return k
    for y, row in enumerate(m):
        e = np.flatnonzero(np.diff(np.concatenate(([0], row.view(np.uint8), [0])).astype(np.int8))); cur = []
        for x0, x1 in zip(e[::2].tolist(), e[1::2].tolist()):
            k = len(up); up.append(k); cur.append((x0, x1, k)); runs.append((y, x0, x1, k))
            for p0, p1, q in prev:
                if p0 <= x1 and p1 >= x0: up[root(q)] = root(k)
        prev = cur
    ids, lab, box, area = {}, np.zeros(m.shape, int), [], []
    for y, x0, x1, k in runs:
        r = root(k)
        if r not in ids: ids[r] = len(ids) + 1; box.append([y, y, x0, x1]); area.append(0)
        n = ids[r]; lab[y, x0:x1] = n; b = box[n - 1]; b[1] = y + 1; b[2] = min(b[2], x0); b[3] = max(b[3], x1); area[n - 1] += x1 - x0
    return lab, len(ids), [(slice(b[0], b[1]), slice(b[2], b[3])) for b in box], area
def one(i):
    f = f'{R}/art_raw/hero{i}.png'
    if not os.path.exists(f): return i, None
    im = Image.open(f).convert('RGB')
    if im.size != (1536, 1024): im = im.resize((1536, 1024), Image.LANCZOS)
    a = key(im); lab, n, obj, area = label(a[..., 3] > 30)
    # cada chispa suelta se queda con la figura más cercana, aunque asome por la casilla vecina
    mid = lambda o: ((o[1].start + o[1].stop) / 2, (o[0].start + o[0].stop) / 2); cell = lambda p: int(p[0] // 384) + 4 * int(p[1] // 341.34); own = np.zeros(n + 1, int) - 1; big = [k for k in range(n) if area[k] > 9000]
    gap = lambda p, q: max(p[1].start - q[1].stop, q[1].start - p[1].stop, 0) + max(p[0].start - q[0].stop, q[0].start - p[0].stop, 0)
    for k in range(n): own[k + 1] = cell(mid(obj[k if k in big else min(big, key=lambda b: gap(obj[k], obj[b]))]))
    own = own[lab]; a = np.pad(a, ((UP, UP), (0, 0), (0, 0))); own = np.pad(own, UP, constant_values=-1)[:, UP:-UP]; assert len(big) == 12, (i, len(big))
    out = Image.new('RGBA', (CW * 4, CH * 3)); an = []
    for k in range(12):
        x0, y0 = k % 4 * 384, round(k // 4 * 341.33); c = a[y0:y0 + 341, x0:x0 + 384].copy(); c[own[y0:y0 + 341, x0:x0 + 384] != k] = 0  # la ventana sube UP píxeles
        al = c[..., 3]
        ys, xs = np.where(al > 90); an.append([int(xs.min()), int(ys.min()), int(xs.max()), int(ys.max())])
        p = c.astype(np.float32); p[..., :3] *= p[..., 3:] / 255  # reducir con alfa premultiplicado: bordes limpios
        q = np.dstack([np.asarray(Image.fromarray(p[..., n]).resize((CW, CH), Image.LANCZOS)) for n in range(4)]).clip(0, 255); q[..., :3] = (q[..., :3] * 255 / np.maximum(q[..., 3:], 1)).clip(0, 255)
        out.paste(Image.fromarray(q.astype(np.uint8), 'RGBA'), (k % 4 * CW, k // 4 * CH))
    out.save(f'{R}/www/img/hero{i}.webp', quality=88, method=6); return i, an
if __name__ == '__main__':
    with ThreadPoolExecutor(5) as ex:
        for i, an in ex.map(one, range(9)): print(i, an and [f'{b[0]}-{b[2]}/{b[1]}-{b[3]}' for b in an])
