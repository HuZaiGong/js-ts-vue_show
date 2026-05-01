/* Vue Demo: Virtual DOM Diff — old vs new vnode tree comparison */
;(() => {
  const { register, pick } = DemoEngine;
  let oldTree = [], newTree = [], diffResult = [], animPhase = 0;
  const TAGS = ['div','span','p','ul','li','button','input','img','a','section','header','footer','nav','article'];
  const FONT_HEAD = '600 11px "SF Mono",monospace';
  const FONT_BODY = '500 11px "SF Mono",monospace';
  const FONT_DIFF = '600 9px "SF Mono",monospace';

  function genTrees() {
    const old = [], nw = [];
    for (let i = 0; i < 8; i++) old.push({ tag: pick(TAGS), key: i, text: 'node-' + i });
    for (let i = 0; i < 8; i++) {
      const r = Math.random();
      if (r < .2) { /* removed */ }
      else if (r < .35) nw.push({ tag: pick(TAGS), key: i, text: 'node-' + i + '!' });
      else if (r < .5) nw.push({ tag: pick(TAGS), key: 100 + i, text: 'new-' + i });
      else nw.push(old[i]);
    }
    oldTree = old; newTree = nw.filter(Boolean);
    diffResult = [];
    const max = Math.max(oldTree.length, newTree.length);
    for (let i = 0; i < max; i++) {
      const o = oldTree[i], n = newTree[i];
      if (!o) diffResult.push('add');
      else if (!n) diffResult.push('remove');
      else if (o.tag !== n.tag || o.text !== n.text) diffResult.push('change');
      else diffResult.push('same');
    }
  }

  register('vdom', {
    title: 'Vue — 虚拟 DOM Diff',
    desc: '新旧虚拟节点树对比，差异节点高亮标记',
    code: '<span class="c-vue">patch</span>(oldVNode, <span class="c-vue">newVNode</span>) // 最小化 DOM 更新',
    init() { genTrees(); animPhase = 0; },
    update(dt, c, w, h) {
      animPhase += dt;
      const diffIdx = Math.min((animPhase * 3) | 0, diffResult.length);
      const colW = w / 2 - 20, rowH = 32, startY = 20, r6 = 6;

      c.globalAlpha = .6; c.fillStyle = 'rgba(255,255,255,.06)';
      c.fillRect(10, startY - 10, colW, oldTree.length * rowH + 20);
      c.globalAlpha = .5; c.fillStyle = 'rgba(255,255,255,.5)'; c.font = FONT_HEAD;
      c.fillText('Old VNode', 16, startY);
      for (let i = 0; i < oldTree.length; i++) {
        const y = startY + 20 + i * rowH, diff = i < diffIdx && diffResult[i] !== 'same';
        c.globalAlpha = diff ? .3 : .7;
        c.fillStyle = diff ? 'rgba(255,100,100,.15)' : 'rgba(255,255,255,.04)';
        c.beginPath(); c.roundRect(16, y, colW - 12, rowH - 4, r6); c.fill();
        c.globalAlpha = diff ? .4 : .8;
        c.fillStyle = diff ? '#ff6b6b' : 'rgba(255,255,255,.7)';
        c.font = FONT_BODY;
        c.fillText('<' + oldTree[i].tag + '> ' + oldTree[i].text, 26, y + 14);
      }

      const nx = w / 2 + 10;
      c.globalAlpha = .6; c.fillStyle = 'rgba(255,255,255,.06)';
      c.fillRect(nx, startY - 10, colW, newTree.length * rowH + 20);
      c.globalAlpha = .5; c.fillStyle = 'rgba(255,255,255,.5)'; c.font = FONT_HEAD;
      c.fillText('New VNode', nx + 6, startY);
      for (let i = 0; i < newTree.length; i++) {
        const y = startY + 20 + i * rowH, diff = i < diffIdx && diffResult[i] !== 'same';
        const action = diffResult[i];
        c.globalAlpha = diff ? .3 : .7;
        c.fillStyle = action === 'add' ? 'rgba(66,184,131,.15)' : action === 'change' ? 'rgba(240,219,79,.15)' : 'rgba(255,255,255,.04)';
        c.beginPath(); c.roundRect(nx + 6, y, colW - 12, rowH - 4, r6); c.fill();
        c.globalAlpha = diff ? .4 : .8;
        c.fillStyle = action === 'add' ? '#42b883' : action === 'change' ? '#f0db4f' : 'rgba(255,255,255,.7)';
        c.font = FONT_BODY;
        c.fillText('<' + newTree[i].tag + '> ' + newTree[i].text, nx + 16, y + 14);
      }

      c.textAlign = 'center'; c.font = FONT_DIFF;
      for (let i = 0; i < diffIdx; i++) {
        if (diffResult[i] === 'same') continue;
        c.globalAlpha = .6;
        c.fillStyle = diffResult[i] === 'add' ? '#42b883' : diffResult[i] === 'remove' ? '#ff6b6b' : '#f0db4f';
        c.fillText(diffResult[i].toUpperCase(), w / 2, startY + 20 + i * rowH + 14);
      }
      c.textAlign = 'start'; c.globalAlpha = 1;
    }
  });
})();
