// Builds the landmarks of a group as one: every plan whose `by` names the host, all measured from the host. Glossy parts turn matt, so that everything melts into two meshes; in light quality small parts without a picture are left out.
// builds: id -> build function. fit: size of the pictures, for all of them to go on one sheet.
export const kinOf = (host, sites) => [host, ...sites.filter(s => s.by === host.id)];
export async function together(kit, host, sites, builds, fit = 1) {
  const root = new kit.THREE.Group(), spare = [];
  for (const plan of kinOf(host, sites)) {
    const x = plan.at[0] - host.at[0], z = plan.at[1] - host.at[1], y = kit.land(x, z), own = Object.create(kit, {
      site: { value: plan }, post: { value: (a, b, r) => kit.post(a + x, b + z, r) }, wall: { value: ring => kit.wall(ring.map((v, i) => v + (i & 1 ? z : x))) }, land: { value: (a, b) => kit.land(a + x, b + z) - y },
      lamp: { value: (a, b, c, ...o) => kit.lamp(a + x, b + y, c + z, ...o) }, roads: { value: kit.roads.map(([c, w, p]) => [c, w, p.map((v, i) => v - (i & 1 ? z : x))]) },
      paint: { value: (w, h, draw) => kit.paint(Math.ceil(w * fit), Math.ceil(h * fit), g => { g.scale(fit, fit); draw(g, w, h); }) }, sign: { value: (text, { w = 512, h = 96, ...o } = {}) => kit.sign(text, { ...o, w: Math.ceil(w * fit), h: Math.ceil(h * fit) }) },
      mesh: { value: (g, c, o = {}) => { const m = kit.mesh(g, c, { ...o, kind: o.kind === 'cut' ? 'cut' : 'matt', fine: false }); if (kit.small && o.fine && !o.cell) spare.push(m); return m; } },
    });
    const part = await builds[plan.id](own); part.position.x += x; part.position.z += z; part.position.y += y; root.add(part);
  }
  for (const m of spare) m.removeFromParent();
  return root;
}
