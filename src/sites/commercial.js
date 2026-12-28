// ---- small tools: solids, a floor laid over the ground, trees
const { cos, sin, hypot, min, max, floor, sqrt } = Math;
export const tools = kit => {
  const { THREE: T, mesh, land } = kit,
    V = (...a) => new T.Vector3(...a),
    up = V(0, 1, 0),
    R = kit.random;
  const grp = (p, x = 0, y = 0, z = 0, t = 0) => {
    const g = new T.Group();
    g.position.set(x, y, z);
    g.rotation.y = t;
    p?.add(g);
    return g;
  };
  const box = (p, w, h, d, x, y, z, c, o, t = 0) => {
    const m = mesh(new T.BoxGeometry(w, h, d), c, o);
    m.position.set(x, y + h / 2, z);
    m.rotation.y = t;
    p.add(m);
    return m;
  }; // y: underside
  const cyl = (p, r0, r1, h, x, y, z, c, o, n = 12) => {
    const m = mesh(new T.CylinderGeometry(r1, r0, h, n, 1, false), c, o);
    m.position.set(x, y + h / 2, z);
    p.add(m);
    return m;
  };
  const bar = (p, a, b, r, c, o, n = 5) => {
    const A = V(...a),
      B = V(...b),
      m = mesh(new T.CylinderGeometry(r, r, A.distanceTo(B), n, 1, true), c, o);
    m.position.copy(A).lerp(B, 0.5);
    m.quaternion.setFromUnitVectors(up, B.sub(A).normalize());
    p.add(m);
    return m;
  };
  const geo = (P, I, U) => {
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(P.flat(), 3));
    if (U) g.setAttribute('uv', new T.Float32BufferAttribute(U.flat(), 2));
    g.setIndex(I);
    const f = g.toNonIndexed();
    f.computeVertexNormals();
    return f;
  };
  // Repeat the three-storey texture across bays. The outward normal is (dz, -dx).
  const wall = (p, x0, z0, x1, z1, y, h, nx, ny, cell, o = {}, off = 0) => {
    const P = [],
      U = [],
      I = [],
      l = hypot(x1 - x0, z1 - z0),
      a = ((z1 - z0) / l) * off,
      b = (-(x1 - x0) / l) * off,
      pick = o.pick ?? 1;
    for (let i = 0; i < nx; i++)
      for (let j = 0; j < ny; j++) {
        if (pick < 1 && R() > pick) continue;
        const n = P.length,
          u = i / nx,
          v = (i + 1) / nx;
        for (const [k, e] of [
          [u, 0],
          [u, 1],
          [v, 1],
          [v, 0],
        ]) {
          P.push([x0 + (x1 - x0) * k + a, y + (h * (j + e)) / ny, z0 + (z1 - z0) * k + b]);
          U.push([k === u ? 1 : 0, e]);
        }
        I.push(n, n + 1, n + 2, n, n + 2, n + 3);
      }
    if (P.length) p.add(mesh(geo(P, I, U), o.color ?? '#ffffff', { cell, ...o.material }));
  };
  const face = (p, w, h, x, y, z, t, c, o) => {
    const m = mesh(new T.PlaneGeometry(w, h), c, o);
    m.position.set(x, y, z);
    m.rotation.y = t;
    p.add(m);
    return m;
  }; // y: middle
  const pairs = f => Array.from({ length: f.length / 2 }, (_, i) => [f[i * 2], f[i * 2 + 1]]);
  // ring [[x, z]..] cut into squares of s metres, each carrying the picture `cell`, `dy` above the ground (or level at height dy)
  function floorOf(p, ring, dy, s, c, o, level) {
    let [a, b, q, w] = [1e9, -1e9, 1e9, -1e9];
    for (const [x, z] of ring) {
      a = min(a, x);
      b = max(b, x);
      q = min(q, z);
      w = max(w, z);
    }
    const ox = -((kit.site.at[0] + 3839.777) % 10),
      oz = -((kit.site.at[1] + 9730.906) % 10),
      P = [],
      U = [],
      I = [];
    const cut = (l, k, v, g) => {
      const out = [];
      l.forEach((e, i) => {
        const n = l[(i + 1) % l.length],
          x = g * (e[k] - v) >= 0,
          y = g * (n[k] - v) >= 0;
        if (x) out.push(e);
        if (x !== y) {
          const t = (v - e[k]) / (n[k] - e[k]);
          out.push([e[0] + (n[0] - e[0]) * t, e[1] + (n[1] - e[1]) * t]);
        }
      });
      return out;
    };
    for (let i = floor((a - ox) / s); i * s + ox < b; i++)
      for (let j = floor((q - oz) / s); j * s + oz < w; j++) {
        const x = i * s + ox,
          z = j * s + oz;
        let l = ring;
        for (const [k, v, g] of [
          [0, x, 1],
          [0, x + s, -1],
          [1, z, 1],
          [1, z + s, -1],
        ]) {
          l = cut(l, k, v, g);
          if (l.length < 3) break;
        }
        if (l.length < 3) continue;
        const v = l.map(e => new T.Vector2(e[0], e[1])),
          n = P.length;
        for (const e of l) {
          P.push([e[0], (level ? 0 : land(...e)) + dy, e[1]]);
          U.push([(e[0] - x) / s, (e[1] - z) / s]);
        }
        for (const [d, e, f] of T.ShapeUtils.triangulateShape(v, [])) {
          const s2 = (v[e].x - v[d].x) * (v[f].y - v[d].y) - (v[f].x - v[d].x) * (v[e].y - v[d].y);
          if (s2 > 0) I.push(n + d, n + f, n + e);
          else I.push(n + d, n + e, n + f);
        }
      }
    const m = mesh(geo(P, I, U), c, o);
    p.add(m);
    return m;
  }
  // foliage: pictures of leaves on cards round a few clumps, lit as a ball
  const leafCell = (cols, n = 380, s = 10, N = 200) =>
    kit.paint(N, N, g => {
      for (let i = 0; i < n; i++) {
        const a = R() * 7,
          q = sqrt(R()) * N * 0.43 * (0.72 + 0.28 * sin(a * 5 + 1)),
          x = N / 2 + cos(a) * q,
          y = N / 2 + sin(a) * q,
          l = s * (0.7 + R() * 0.6);
        g.save();
        g.translate(x, y);
        g.rotate(R() * 7);
        g.fillStyle = cols[min(floor((i / n) * cols.length * 0.75 + R() * cols.length * 0.4), cols.length - 1)];
        g.beginPath();
        g.ellipse(0, 0, l, l * 0.45, 0, 0, 7);
        g.fill();
        g.restore();
      }
    });
  function tree(p, x, z, h, o = {}) {
    const { cell, w = h * 0.5, low = 0.38, cards = 58, bark = '#6d6153', tint = '#ffffff', y = land(x, z), stop = true, lean = 0.04 } = o,
      P = [],
      N = [],
      U = [],
      C = [],
      I = [],
      cy = y + (h * (1 + low)) / 2,
      ry = (h * (1 - low)) / 2,
      dx = (R() - 0.5) * h * lean,
      dz = (R() - 0.5) * h * lean;
    const r = h * 0.016 + 0.05;
    {
      const m = mesh(new T.CylinderGeometry(r * 0.55, r * 1.25, h * (low + 0.3), 6, 1, true), bark);
      m.position.set(x + dx / 2, y + (h * (low + 0.3)) / 2 - 0.1, z + dz / 2);
      m.rotation.set((dz / h) * 1.4, 0, (-dx / h) * 1.4);
      p.add(m);
    }
    for (let i = 0; i < 4; i++) {
      const a = i * 1.57 + R();
      bar(
        p,
        [x + dx * 0.7, y + h * (low - 0.04 + R() * 0.12), z + dz * 0.7],
        [x + dx + cos(a) * w * 0.5, y + h * (low + 0.22 + R() * 0.16), z + dz + sin(a) * w * 0.5],
        r * 0.38,
        bark,
        {},
        4
      );
    }
    const c = new T.Color(),
      m4 = new T.Matrix4(),
      q = new T.Quaternion(),
      a = V(),
      n = V();
    for (let i = 0; i < cards; i++) {
      const f = (i + 0.5) / cards,
        v = 1 - 2 * f,
        s = sqrt(1 - v * v),
        t = i * 2.4 + R() * 0.5,
        k = 0.5 + R() * 0.42,
        px = cos(t) * s * k * w,
        py = v * k * ry,
        pz = sin(t) * s * k * w,
        size = w * (0.44 + R() * 0.22);
      n.set(px / w, py / ry + 0.35, pz / w).normalize();
      a.set(cos(t) * s + (R() - 0.5), v * 0.8 + 0.3 + (R() - 0.5), sin(t) * s + (R() - 0.5)).normalize();
      q.setFromUnitVectors(V(0, 0, 1), a).multiply(new T.Quaternion().setFromAxisAngle(V(0, 0, 1), R() * 6));
      m4.makeRotationFromQuaternion(q);
      const b = P.length;
      c.setScalar(0.62 + 0.38 * (v * 0.5 + 0.5) + (R() - 0.5) * 0.16);
      for (const [e, g] of [
        [-1, -1],
        [1, -1],
        [1, 1],
        [-1, 1],
      ]) {
        a.set((e * size) / 2, (g * size) / 2, 0).applyMatrix4(m4);
        P.push([x + dx + px + a.x, cy + py + a.y * 0.85, z + dz + pz + a.z]);
        N.push([n.x, n.y, n.z]);
        U.push([(e + 1) / 2, (g + 1) / 2]);
        C.push([c.r, c.g, c.b]);
      }
      I.push(b, b + 1, b + 2, b, b + 2, b + 3);
    }
    const g = new T.BufferGeometry();
    for (const [k, d, s] of [
      ['position', P, 3],
      ['normal', N, 3],
      ['uv', U, 2],
      ['color', C, 3],
    ])
      g.setAttribute(k, new T.Float32BufferAttribute(d.flat(), s));
    g.setIndex(I);
    p.add(mesh(g, tint, { kind: 'cut', cell }));
    if (stop) kit.post(x, z, r + 0.25);
  }
  return { T, R, grp, box, cyl, face, pairs, floorOf, leafCell, tree, wall };
};
