/* TS Demo: AST Tree Growth — abstract syntax tree grows from root */
;(() => {
  const { register, rand, randInt, pick, lerp, TAU } = DemoEngine;
  let nodes = [], edges = [], growT = 0;
  const LABELS = ['Program','Import','Export','Function','Class','Interface','Type','If','Return','Call','Arrow','Generic','Enum','Module'];
  const FONT_SM = '500 9px "SF Mono",monospace';

  function buildTree(depth, x, y, spread, d) {
    if (d > depth) return null;
    const id = nodes.length;
    nodes.push({ id, x, y, label: pick(LABELS), r: 0, tr: rand(16, 24), d });
    if (d < depth && Math.random() > .2) {
      const cnt = randInt(1, 3);
      for (let k = 0; k < cnt; k++) {
        const nx = x + spread * (k - (cnt - 1) / 2) * (1 / (d + 1));
        const ny = y + rand(50, 70);
        const cid = buildTree(depth, nx, ny, spread * .7, d + 1);
        if (cid !== null) edges.push([id, cid]);
      }
    }
    return id;
  }

  register('ast', {
    title: 'TypeScript — AST 树生长',
    desc: '抽象语法树从根节点逐步生长，展示代码结构层次',
    code: '<span class="c-ts">type</span> ASTNode = { <span class="c-ts">type</span>: string; <span class="c-ts">children</span>: ASTNode[] }',
    init(c, w, h) { nodes = []; edges = []; growT = 0; buildTree(5, w / 2, 40, w * .35, 0); },
    update(dt, c) {
      growT += dt * .8;
      for (let i = 0; i < edges.length; i++) {
        const [a, b] = edges[i];
        const na = nodes[a], nb = nodes[b];
        const tA = Math.min(growT / ((na.d + 1) * .6), 1), tB = Math.min(growT / ((nb.d + 1) * .6), 1);
        if (tA <= 0 || tB <= 0) continue;
        c.globalAlpha = Math.min(tA, tB) * .4; c.strokeStyle = '#3178c6'; c.lineWidth = 1;
        c.beginPath(); c.moveTo(na.x, na.y); c.lineTo(lerp(na.x, nb.x, tB), lerp(na.y, nb.y, tB)); c.stroke();
      }
      c.font = FONT_SM; c.textAlign = 'center'; c.textBaseline = 'middle';
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const t = Math.min(growT / ((n.d + 1) * .6), 1);
        if (t <= 0) continue;
        n.r = n.tr * t;
        const alpha = .08 + t * .12;
        c.globalAlpha = t;
        c.fillStyle = 'rgba(49,120,198,' + alpha + ')';
        c.strokeStyle = 'rgba(49,120,198,' + (.2 + t * .3) + ')';
        c.lineWidth = 1;
        c.beginPath(); c.arc(n.x, n.y, n.r, 0, TAU); c.fill(); c.stroke();
        if (t > .5) {
          c.globalAlpha = (t - .5) * 2;
          c.fillStyle = 'rgba(255,255,255,.7)';
          c.fillText(n.label, n.x, n.y);
        }
      }
      c.globalAlpha = 1; c.textAlign = 'start'; c.textBaseline = 'alphabetic';
    }
  });
})();
