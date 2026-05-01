/* TS Demo: Sorting Visualizer — merge sort step-by-step */
;(() => {
  const { register, rand } = DemoEngine;
  let arr = [], states = [], stepQueue = [], stepIdx = 0;
  const SIZE = 50;

  function genArray() {
    arr = []; states = [];
    for (let i = 0; i < SIZE; i++) { arr.push(rand(20, 100)); states.push(0); }
    stepQueue = []; stepIdx = 0;
    const a = arr.slice();
    mergeSort(a, 0, a.length - 1);
    stepQueue.push({ type: 'done' });
  }

  function mergeSort(a, l, r) {
    if (l >= r) return;
    const m = (l + r) >> 1;
    mergeSort(a, l, m); mergeSort(a, m + 1, r);
    const tmp = []; let i = l, j = m + 1;
    while (i <= m && j <= r) {
      stepQueue.push({ type: 'cmp', i, j });
      if (a[i] <= a[j]) { tmp.push(a[i]); stepQueue.push({ type: 'set', idx: tmp.length - 1 + l, val: a[i] }); i++; }
      else { tmp.push(a[j]); stepQueue.push({ type: 'set', idx: tmp.length - 1 + l, val: a[j] }); j++; }
    }
    while (i <= m) { tmp.push(a[i]); stepQueue.push({ type: 'set', idx: tmp.length - 1 + l, val: a[i] }); i++; }
    while (j <= r) { tmp.push(a[j]); stepQueue.push({ type: 'set', idx: tmp.length - 1 + l, val: a[j] }); j++; }
    for (let k = 0; k < tmp.length; k++) { a[l + k] = tmp[k]; stepQueue.push({ type: 'write', idx: l + k, val: tmp[k] }); }
  }

  register('sort', {
    title: 'TypeScript — 排序可视化',
    desc: '归并排序逐步执行，比较与写入操作实时高亮',
    code: '<span class="c-ts">function</span> mergeSort&lt;<span class="c-ts">T</span>&gt;(arr: T[]): <span class="c-ts">void</span>',
    init() { genArray(); },
    update(dt, c, w, h) {
      for (let s = 0; s < 3; s++) {
        if (stepIdx >= stepQueue.length) break;
        const step = stepQueue[stepIdx++];
        if (step.type === 'cmp') { states[step.i] = 1; states[step.j] = 2; }
        else if (step.type === 'write') { arr[step.idx] = step.val; states[step.idx] = 3; }
        else if (step.type === 'set') { arr[step.idx] = step.val; }
        else if (step.type === 'done') { for (let i = 0; i < states.length; i++) states[i] = 4; }
      }
      const barW = (w - 40) / SIZE, maxH = h - 40;
      for (let i = 0; i < arr.length; i++) {
        const bh = arr[i] / 100 * maxH, x = 20 + i * barW, y = h - 20 - bh;
        const st = states[i];
        c.fillStyle = st === 1 ? '#3178c6' : st === 2 ? '#ce9178' : st === 3 ? '#4ec9b0' : st === 4 ? '#42b883' : 'rgba(255,255,255,.25)';
        c.fillRect(x, y, barW - 1, bh);
      }
      for (let i = 0; i < states.length; i++) { if (states[i] === 1 || states[i] === 2) states[i] = 0; }
    }
  });
})();
