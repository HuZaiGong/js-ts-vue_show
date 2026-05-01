/* TS Demo: Type Matrix Rain — falling TS tokens with syntax highlighting */
;(() => {
  const { register, rand, randInt, pick, swapRemove } = DemoEngine;
  const cols = [];
  let cw, ch;
  const TOKENS = Object.freeze([
    { t: 'interface', c: '#3178c6' }, { t: 'type', c: '#3178c6' }, { t: 'extends', c: '#3178c6' },
    { t: 'implements', c: '#3178c6' }, { t: 'readonly', c: '#3178c6' }, { t: 'enum', c: '#3178c6' },
    { t: 'export', c: '#3178c6' }, { t: 'abstract', c: '#3178c6' },
    { t: 'Promise', c: '#4ec9b0' }, { t: 'Array', c: '#4ec9b0' }, { t: 'Record', c: '#4ec9b0' },
    { t: 'Partial', c: '#4ec9b0' }, { t: 'Pick', c: '#4ec9b0' }, { t: 'Omit', c: '#4ec9b0' },
    { t: 'string', c: '#4ec9b0' }, { t: 'number', c: '#4ec9b0' }, { t: 'boolean', c: '#4ec9b0' },
    { t: 'void', c: '#4ec9b0' }, { t: 'never', c: '#4ec9b0' }, { t: 'unknown', c: '#4ec9b0' },
    { t: '{ }', c: '#d4d4d4' }, { t: '< >', c: '#d4d4d4' }, { t: '[ ]', c: '#d4d4d4' },
    { t: '"value"', c: '#ce9178' }, { t: "'data'", c: '#ce9178' },
    { t: '=>', c: '#666' }, { t: ':', c: '#666' }, { t: '|', c: '#666' }, { t: '&', c: '#666' },
    { t: 'T', c: '#c586c0' }, { t: 'U', c: '#c586c0' }, { t: 'K', c: '#c586c0' },
  ]);
  const FONT = '600 13px "SF Mono","Fira Code","Consolas",monospace';

  class Col {
    constructor(w, h) {
      this.x = rand(0, w); this.spd = rand(40, 100); this.toks = [];
      const n = randInt(6, 14); let y = rand(-h, 0);
      for (let i = 0; i < n; i++) {
        const tk = pick(TOKENS);
        this.toks.push({ t: tk.t, c: tk.c, y, a: rand(.2, .9) });
        y += 20;
      }
    }
    update(dt, h) {
      for (const t of this.toks) t.y += this.spd * dt;
      return !(this.toks.length && this.toks[this.toks.length - 1].y > h + 20);
    }
  }

  let spawnT = 0;
  register('matrix', {
    title: 'TypeScript — 类型矩阵雨',
    desc: 'TS 类型标识符持续下落，关键词语法高亮',
    code: '<span class="c-ts">interface</span> Stream&lt;<span class="c-ts">T</span>&gt; { <span class="c-ts">data</span>: T[] }',
    init(c, w, h) { cw = w; ch = h; cols.length = 0; for (let i = 0; i < 14; i++) cols.push(new Col(w, h)); spawnT = 0; },
    update(dt, c) {
      spawnT += dt;
      if (spawnT > .35) { spawnT = 0; cols.push(new Col(cw, ch)); }
      c.font = FONT;
      for (let i = cols.length - 1; i >= 0; i--) {
        const col = cols[i];
        if (!col.update(dt, ch)) { swapRemove(cols, i); continue; }
        for (const t of col.toks) {
          if (t.y < -20) continue;
          c.globalAlpha = t.a; c.fillStyle = t.c;
          c.fillText(t.t, col.x, t.y);
        }
      }
      c.globalAlpha = 1;
    }
  });
})();
