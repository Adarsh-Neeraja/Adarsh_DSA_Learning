/* shared stepper engine. A note page gets a widget with one line:
   <div data-viz="take-skip" data-nums="1,2,3"></div>
   To add a pattern later, add one entry to VIZ below — the chrome is already here. */
const VIZ = {};

VIZ['take-skip'] = {
  sub: c => `nums = [${c.nums.join(', ')}]`,
  legend: [['take', 'var(--take)'], ['skip', 'var(--skip)']],
  panels: ['cur — the live list', 'res — recorded subsets'],
  code: [
    [1, '<span class="kw">static void</span> <span class="fn">helper</span>(int[] nums, int i, List&lt;Integer&gt; cur, List&lt;List&lt;Integer&gt;&gt; res) {'],
    [2, '    <span class="kw">if</span> (i == nums.length) {'],
    [3, '        res.add(<span class="kw">new</span> ArrayList&lt;&gt;(cur));   <span class="c">// COPY, not the live list</span>'],
    [4, '        <span class="kw">return</span>;'], [5, '    }'],
    [6, '    cur.add(nums[i]);                    <span class="c">// take</span>'],
    [7, '    <span class="fn">helper</span>(nums, i + 1, cur, res);'],
    [8, '    cur.remove(cur.size() - 1);          <span class="c">// UNDO</span>'],
    [9, '    <span class="fn">helper</span>(nums, i + 1, cur, res);       <span class="c">// skip</span>'], [10, '}']
  ],
  init(c) {
    const nums = c.nums, N = nums.length, steps = [], res = [], cur = [];
    (function h(i, p) {
      steps.push({ p, cur: [...cur], res: res.map(r => [...r]), a: 'enter', i });
      if (i === N) { res.push([...cur]); steps.push({ p, cur: [...cur], res: res.map(r => [...r]), a: 'record', i }); return; }
      cur.push(nums[i]); h(i + 1, p + 'T'); cur.pop();
      steps.push({ p, cur: [...cur], res: res.map(r => [...r]), a: 'undo', i });
      h(i + 1, p + 'S');
    })(0, '');

    const W = 900, H = 60 + N * 82, nodes = {};
    for (let d = 0; d <= N; d++) { const cnt = 1 << d, gap = W / cnt;
      for (let k = 0; k < cnt; k++) { let p = '';
        for (let b = d - 1; b >= 0; b--) p += ((k >> b) & 1) ? 'S' : 'T';
        const t = []; for (let b = 0; b < d; b++) if (p[b] === 'T') t.push(nums[b]);
        nodes[p] = { x: gap * (k + .5), y: 34 + d * 82, d, take: t }; } }

    let svg = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="recursion tree">`;
    for (const p in nodes) { if (nodes[p].d === N) continue; const a = nodes[p];
      for (const ch of ['T', 'S']) { const b = nodes[p + ch];
        svg += `<path id="E${p + ch}" d="M${a.x} ${a.y} L${b.x} ${b.y}" stroke="${ch === 'T' ? 'var(--take)' : 'var(--skip)'}" stroke-width="1.5" fill="none" opacity=".3"${ch === 'S' ? ' stroke-dasharray="3 3"' : ''}/>`; } }
    for (const p in nodes) { const n = nodes[p], lab = n.take.length ? n.take.join(',') : '∅';
      svg += n.d === N
        ? `<g class="nd" id="N${p}"><rect x="${n.x - 27}" y="${n.y - 12}" width="54" height="24" rx="6" fill="var(--surf2)" stroke="var(--line)"/><text class="nlbl" x="${n.x}" y="${n.y}">${lab}</text></g>`
        : `<g class="nd" id="N${p}"><circle cx="${n.x}" cy="${n.y}" r="15" fill="var(--surf2)" stroke="var(--line)"/><text class="nlbl" x="${n.x}" y="${n.y}">${lab}</text></g>`; }
    svg += '</svg>';

    const leafKey = sub => { for (const p in nodes) { if (nodes[p].d !== N) continue; const t = nodes[p].take;
      if (t.length === sub.length && t.every((v, i) => v === sub[i])) return p; } return null; };

    return { steps, svg, reset(a) { for (const p in nodes) a.g(p).style.opacity = '.35'; },
      paint(s, a) {
        for (const p in nodes) { const g = a.g(p), sh = g.firstElementChild;
          g.style.opacity = '.35'; sh.setAttribute('stroke', 'var(--line)'); sh.setAttribute('stroke-width', '1'); sh.setAttribute('fill', 'var(--surf2)');
          if (nodes[p].d === N) g.lastElementChild.setAttribute('fill', 'var(--tx2)'); }
        s.res.forEach(r => { const k = leafKey(r); if (k === null) return; const g = a.g(k);
          g.firstElementChild.setAttribute('fill', 'rgba(74,222,128,.16)'); g.firstElementChild.setAttribute('stroke', 'var(--take)');
          g.lastElementChild.setAttribute('fill', 'var(--take)'); g.style.opacity = '1'; });
        for (let i = 0; i <= s.p.length; i++) { a.g(s.p.slice(0, i)).style.opacity = '1';
          if (i) { const e = a.e(s.p.slice(0, i)); e.setAttribute('opacity', '.95'); e.setAttribute('stroke-width', '2.5'); } }
        const g = a.g(s.p); g.style.opacity = '1';
        g.firstElementChild.setAttribute('stroke', 'var(--acc)'); g.firstElementChild.setAttribute('stroke-width', '2.5');
        a.panel(0, s.cur.length ? s.cur.map(v => `<span class="pill">${v}</span>`).join('') : '<span class="empty">[ ] empty</span>');
        a.panel(1, s.res.length ? s.res.map(r => `<span class="pill g">${r.length ? r.join(',') : '∅'}</span>`).join('') : '<span class="empty">nothing recorded yet</span>');
        a.lines(s.a === 'record' ? [3] : s.a === 'undo' ? [8] : s.p === '' ? [1] : s.p.slice(-1) === 'T' ? [6, 7] : [9]);
        a.act(s.a === 'record' ? 'record a copy → res' : s.a === 'undo' ? 'undo the take' : 'i = ' + s.i,
              s.a === 'record' ? 'var(--take)' : s.a === 'undo' ? 'var(--warn)' : 'var(--tx2)');
      } };
  }
};

function mount(el) {
  const name = el.dataset.viz, v = VIZ[name]; if (!v) return;
  const cfg = { nums: (el.dataset.nums || '').split(',').filter(x => x !== '').map(Number) };
  const inst = v.init(cfg);
  el.className = 'explorer';
  el.innerHTML =
    `<div class="ex-head"><h3>${el.dataset.title || 'Step through it'}</h3><span class="sub">${v.sub(cfg)}</span>
     <div class="legend">${v.legend.map(([t, c]) => `<span><i style="background:${c}"></i>${t}</span>`).join('')}</div></div>
     <div class="treebox">${inst.svg}</div>
     <div class="state">${v.panels.map((p, i) => `<div class="cell"><div class="k">${p}</div><div class="listv" data-p="${i}"></div></div>`).join('')}</div>
     <div class="codep">${v.code.map(([n, t]) => `<span class="cl" data-n="${n}">${t}</span>`).join('')}</div>
     <div class="ctr"><button data-b="back">←</button><button data-b="fwd" class="pri">Step →</button>
     <button data-b="play">Play</button><button data-b="reset">Reset</button>
     <span class="act"></span><span class="count"></span></div>`;

  const q = s => el.querySelector(s), S = inst.steps;
  const api = {
    g: k => el.querySelector(`[id="N${k}"]`),
    e: k => el.querySelector(`[id="E${k}"]`),
    panel: (i, h) => q(`[data-p="${i}"]`).innerHTML = h,
    lines: ns => { el.querySelectorAll('.cl').forEach(x => x.classList.remove('on'));
      ns.forEach(n => el.querySelector(`.cl[data-n="${n}"]`).classList.add('on')); },
    act: (t, c) => { const a = q('.act'); a.textContent = t; a.style.color = c || 'var(--tx2)'; }
  };
  let at = -1, timer = null;
  const render = () => {
    el.querySelectorAll('path[id^=E]').forEach(e => { e.setAttribute('opacity', '.18'); e.setAttribute('stroke-width', '1.5'); });
    if (at < 0) { inst.reset(api); api.panel(0, '<span class="empty">not started</span>'); api.panel(1, '<span class="empty">empty</span>');
      api.lines([]); api.act('start'); }
    else inst.paint(S[at], api);
    q('.count').textContent = (at + 1) + ' / ' + S.length;
    q('[data-b=back]').disabled = at < 0; q('[data-b=fwd]').disabled = at >= S.length - 1;
  };
  const step = d => { at = Math.max(-1, Math.min(S.length - 1, at + d)); render(); };
  const stop = () => { clearInterval(timer); timer = null; q('[data-b=play]').textContent = 'Play'; };
  q('[data-b=fwd]').onclick = () => step(1);
  q('[data-b=back]').onclick = () => step(-1);
  q('[data-b=reset]').onclick = () => { stop(); at = -1; render(); };
  q('[data-b=play]').onclick = () => { if (timer) return stop();
    q('[data-b=play]').textContent = 'Pause';
    timer = setInterval(() => { if (at >= S.length - 1) return stop(); step(1); }, 620); };
  addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); } });
  render();
}
document.querySelectorAll('[data-viz]').forEach(mount);
