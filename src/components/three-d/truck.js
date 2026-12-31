/**
 * Truck: a food truck side-on to the market. The pointer lifts the awning over
 * its hatch, and the plates on the counter rise to meet whoever is asking.
 * `value` is how far the awning opens, in degrees.
 */
import HL from "./hairline-kernel";

const {
  Cam, clamp, facing, fillet, fit, hull, open, poly, prism, proj, rad, ringAt, rings, rrect, run, seg,
  spring, stepS, disposer, mk, pointer, put, register, solid,
} = HL;

const L = 96, D = 44, Z0 = 9, Z1 = 62;          // the body
const HX0 = 16, HX1 = 72, HZ0 = 29, HZ1 = 52;    // the hatch, cut in the near side
const REST = 62, SHELF = 9;

export function mountTruck({ stage, svg, read }, value) {
  const bag = disposer();
  let far = value;
  const C = Cam(45, 0.5, 1.86);
  fit(C, [[-2, 0, 0], [L + 26, 0, 0], [L + 26, D, 0], [0, D + 22, 6], [0, 0, Z1 + 8], [L, 0, Z1 + 8]], 200, 160);
  const P = proj(C), front = facing(C), g = mk("g", {}, svg);
  const side = (pts, y) => poly(pts.map(([x, z]) => P(x, y, z)));
  const plate = (x0, z0, x1, z1, r, y) => side(rrect(x0, z0, x1, z1, r, 5).map((q) => [q.u, q.v]), y);
  const path = (d, cls, parent = g) => mk("path", { d, class: cls }, parent);

  const [ring, inner] = rings(0, 0, L, D, 5, 1.6);
  const [cabRing] = rings(L - 4, 2, L + 25, D - 2, 5, 1.4);

  // The cab: a full-width foot, and a shorter top so the windscreen slopes.
  const top = rrect(L - 4, 4, L + 13, D - 4, 4, 5), topIn = rrect(L - 2.6, 5.4, L + 11.6, D - 5.4, 3, 5);
  put(solid(g), prism(P, front, ring, inner, Z0, Z1));
  const cab = solid(g);
  put(cab, {
    sil: poly(hull(ringAt(P, cabRing, Z0).concat(ringAt(P, cabRing, 29), ringAt(P, top, 50)))),
    crease: open(ringAt(P, run(topIn, front), 50)),
  });
  path(open(ringAt(P, run(cabRing, front), 28)), "nf lo");
  path(poly(fillet([P(L + 24.4, 7, 31), P(L + 24.4, D - 7, 31), P(L + 14.6, D - 8, 47), P(L + 14.6, 8, 47)], [3, 3, 3, 3])), "nf");
  path(side(fillet([[L + 2, 31], [L + 19, 31], [L + 10.5, 46], [L + 2, 46]], [2, 2, 2, 2]), D - 2.4), "nf");

  // A roof vent, standing on the body.
  const [vr, vi] = rings(20, 13, 42, 31, 3, 1.4);
  put(solid(g), prism(P, front, vr, vi, Z1, Z1 + 7));

  // Wheels on the near side: arch, tyre, hub.
  for (const x of [20, L + 8]) {
    const y = x > L ? D - 2 : D, wheel = (r) => side(Array.from({ length: 28 }, (_, i) => [x + r * Math.cos((i * Math.PI) / 14), 9 + r * Math.sin((i * Math.PI) / 14)]), y + 1);
    path(wheel(9), "sil"); path(wheel(5), ""); path(wheel(1.4), "lo");
  }

  // The hatch, its back shelf, then the counter in front of it.
  path(plate(HX0, HZ0, HX1, HZ1, 2.5, D), "");
  path(seg(P(HX0 + 4, D, 45), P(HX1 - 4, D, 45)), "nf lo");
  const [cr, ci] = rings(HX0 - 2, D, HX1 + 2, D + SHELF, 2, 1);
  put(solid(g), prism(P, front, cr, ci, HZ0 - 2.4, HZ0));

  // Three plates on the counter: a leaf plate each, with a mound of food.
  const xs = [28, 44, 60];
  const plates = xs.map((x) => {
    const grp = mk("g", {}, g);
    return { x, lift: spring(0), rim: mk("path", { class: "sil" }, grp), food: mk("path", { class: "" }, grp) };
  });
  const back = path("", "lo"), awn = path("", "sil"), ribs = path("", "nf lo");
  const ang = spring(REST);

  function draw() {
    for (const p of plates) {
      const cy = D + SHELF / 2, z = HZ0 + 1 + p.lift.x, disc = (r, h) => ringAt(P, rrect(p.x - r, cy - r, p.x + r, cy + r, r, 7), z + h);
      p.rim.setAttribute("d", poly(hull(disc(3.4, 0).concat(disc(5.2, 1.8)))));
      p.food.setAttribute("d", poly(hull(disc(3.6, 2).concat(disc(1.2, 5)))));
    }
    const a = rad(ang.x), len = 23, tip = (x, t, k) => P(x, D + 0.6 + t * Math.sin(a) + k * Math.cos(a), HZ1 + 1 - t * Math.cos(a) + k * Math.sin(a));
    const sheet = (k) => poly(fillet([tip(HX0 - 3, 0, k), tip(HX1 + 3, 0, k), tip(HX1 + 3, len, k), tip(HX0 - 3, len, k)], [1.5, 1.5, 5, 5]));
    back.setAttribute("d", sheet(0));
    awn.setAttribute("d", sheet(1.6));
    ribs.setAttribute("d", [0.2, 0.4, 0.6, 0.8].map((f) => { const x = HX0 - 3 + f * (HX1 - HX0 + 6); return seg(tip(x, 1.5, 1.6), tip(x, len - 1.5, 1.6)); }).join(""));
  }

  const loop = register(stage, (dt) => {
    let moving = stepS(ang, dt);
    for (const p of plates) moving = stepS(p.lift, dt) || moving;
    draw();
    return moving;
  });
  bag.add(loop.unregister);

  function aim(pt) {
    const x = pt ? clamp(unprojX(pt), HX0, HX1) : null;
    let near = -1;
    if (pt) near = xs.reduce((b, v, i) => (Math.abs(v - x) < Math.abs(xs[b] - x) ? i : b), 0);
    ang.t = pt ? far : REST;
    plates.forEach((p, i) => {
      p.lift.t = pt ? 7 * [1, 0.35, 0.1][Math.abs(i - near)] : 0;
      p.rim.classList.toggle("hi", i === near);
    });
    awn.classList.toggle("hi", !pt);
    read.textContent = pt ? "plate " + (near + 1) : "rest";
    loop.wake();
  }
  // The counter's resting line never moves, so the choice cannot flicker.
  const a0 = P(xs[0], D, HZ0), a1 = P(xs[2], D, HZ0);
  const unprojX = ([sx]) => xs[0] + ((sx - a0[0]) / (a1[0] - a0[0])) * (xs[2] - xs[0]);

  aim(null);
  bag.add(pointer(stage, { move: aim, leave: () => aim(null) }));
  bag.add(() => svg.replaceChildren());
  return { set: (v) => { far = v; }, destroy: bag.dispose };
}
