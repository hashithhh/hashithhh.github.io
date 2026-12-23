(function init() {
  'use strict';
  const section = document.getElementById('more-run');
  if (!section.open) {
    section.addEventListener('toggle', init, { once: true });
    return;
  }
  const $ = (id) => document.getElementById(id);
  const arms = ['sft', 'grpo'];
  const seeds = Object.keys(runs);
  const fmt = (n) => n.toLocaleString('en-US');
  const signed = (n) => (n > 0 ? '+' : '') + n.toFixed(2).replace('-', '−');
  const percent = (n) => (100 * n).toFixed(2) + '%';
  const sum = (xs) => xs.reduce((a, b) => a + b, 0);
  const windowSize = 20;
  const verdicts = { p: 'pass', s: 'syntax', f: 'failed', l: 'limit' };

  // The window counts individual answers, including those from a partial group.
  function decode(rows) {
    let generated = 0,
      optimized = 0,
      updates = 0,
      passes = 0,
      attempts = 0;
    return rows.map(([task, tokens, codes, updated, used, shortened, kl], i) => {
      const reasons = Array.from(codes, (c) => verdicts[c]);
      const r = reasons.map((reason) => Number(reason === 'pass'));
      generated += sum(tokens);
      optimized += used;
      updates += updated;
      passes += sum(r);
      attempts += r.length;
      if (i >= windowSize) {
        const old = rows[i - windowSize][2];
        passes -= Array.from(old).filter((c) => c === 'p').length;
        attempts -= old.length;
      }
      return {
        task,
        tokens,
        reasons,
        r,
        active: Boolean(updated),
        optimized: used,
        shortened,
        kl: kl === undefined ? null : kl / 1e7,
        totals: { generated, optimized, updates, rate: passes / attempts },
      };
    });
  }

  const replay = seeds.map((seed) => arms.map((arm) => decode(runs[seed][arm])));
  const tokenBudget = replay[0][0].at(-1).totals.generated;
  const eligible = new Set(replay.flat(2).map((g) => g.task)).size;
  const optimizedTotals = arms.map((_, i) => sum(replay.map((run) => run[i].at(-1).totals.optimized)));
  const tasks = 200,
    attempts = Math.max(...Object.keys(paired));
  const evaluated = tasks * attempts * seeds.length * Object.keys(results).length;
  const interval = (k) => paired[k].ci95.map((n) => signed(100 * n)).join(' to ');

  const nodes = {
    data: {
      title: 'MBPP task pool',
      lead: 'Both methods see the same sequence of Python problems for a given seed.',
      how: 'Each sampler writes its own answers. Shorter answers leave room for more groups before the budget runs out.',
      measure: eligible + ' eligible training tasks',
      file: 'training/comparison_v2.py',
    },
    base: {
      title: 'Qwen2.5-Coder-0.5B',
      lead: 'The frozen model supplies the baseline and the SFT samples. GRPO samples from its current adapter.',
      how: 'Each run starts with fresh rank-8 adapters on the query and value projections.',
      measure: '540,672 trainable parameters',
      file: 'training/stages.py',
    },
    sample: {
      title: 'Four completions',
      lead: 'Each sampler writes up to four programs at temperature 1. Each block represents up to 12 generated tokens.',
      how: 'Each answer has a limit of 192 tokens. The limit drops near the end so the run stays within budget.',
      measure: fmt(tokenBudget * seeds.length) + ' generated tokens per method across seeds',
      file: 'training/stages.py',
    },
    test: {
      title: 'Python tests',
      lead: 'A program earns one if it passes the tests and zero otherwise.',
      how:
        'The pass rate counts passing answers among the last ' +
        windowSize +
        ' groups, or all groups so far if fewer are available. Incomplete groups count toward the rate and budget but skip training.',
      file: 'src/reward.py',
    },
    sft: {
      title: 'Rejection SFT',
      lead: 'Train the adapter to reproduce passing answers. Discard failures.',
      how: 'A complete group with at least one pass gives an update, even if all four answers pass.',
      measure: percent(results.sft[1]) + ' sampled pass@1',
      file: 'training/stages.py',
    },
    grpo: {
      title: 'GRPO',
      lead: 'Compare each reward with its group mean. Equal rewards give no ranking signal.',
      how: 'Divide the centered rewards by their sample standard deviation plus 0.0001. A KL penalty with weight 0.04 limits drift from the frozen model. The table shows the estimated KL per generated token before the update.',
      measure: percent(results.grpo[1]) + ' sampled pass@1',
      file: 'src/temper.py',
    },
    adapter: {
      title: 'LoRA update',
      lead: 'Only the adapter matrices change. The base weights stay frozen in FP16.',
      how: 'The adapters and optimizer state use FP32. GRPO uses its updated adapter to sample the next group.',
      measure: `Across seeds, SFT optimized ${fmt(optimizedTotals[0])} tokens and GRPO optimized ${fmt(optimizedTotals[1])}.`,
      file: 'training/stages.py',
    },
    budget: {
      title: 'Generation budget',
      lead: 'Every generated token counts, even if the answer fails or the group skips training.',
      how: 'The methods optimize different numbers of tokens, so matching the sampling budget still leaves different training costs.',
      measure: fmt(tokenBudget) + ' generated tokens per run',
      file: 'training/stages.py',
    },
    eval: {
      title: 'Final evaluation',
      lead: `The frozen model and both final adapters face the same ${tasks} held-out MBPP+ tasks.`,
      how: `Each model gets ${attempts} attempts per task and seed. Pass@k estimates the chance that at least one of k attempts passes. The scores stay fixed during training replay and Sandbox.`,
      measure: `${fmt(evaluated)} attempts across all models and seeds. Frozen pass@1 was ${percent(results.base[1])}.`,
      file: 'training/comparison_v2.py',
    },
    stats: {
      title: 'Paired comparison',
      lead: 'Each held-out problem contributes one difference between GRPO and SFT.',
      how: `Average each method across the ${seeds.length} fixed seeds for each task. Subtract SFT from GRPO and resample the paired tasks 10,000 times to estimate the 95% interval.`,
      measure: `At pass@1 the difference was ${signed(100 * paired[1].mean)} percentage points. The interval ran from ${interval(1)}.`,
      file: 'analysis/passk.py',
    },
  };

  const stage = $('stage'),
    green = '#61f579',
    amber = '#f5c542',
    violet = '#a696ff',
    muted = '#999',
    white = '#eee';
  const svg = Arch.svg;
  function text(parent, x, y, value, cls = 'readout', color = white) {
    const el = svg('text', { x, y, class: cls }, parent);
    if (cls === 'readout' || cls === 'value') el.style.fill = color;
    el.textContent = value;
    return el;
  }
  function rect(parent, x, y, width, height, fill, rx = 2) {
    return svg('rect', { x, y, width, height, fill, rx }, parent);
  }
  function box(id, x, y, w, h, title, sub) {
    const g = svg(
      'g',
      { class: 'node', 'data-node': id, transform: 'translate(' + x + ' ' + y + ')' },
      $('blocks'),
    );
    svg('rect', { class: 'box', width: w, height: h, rx: 10 }, g);
    text(g, 15, 25, title, 't-title');
    text(g, 15, 44, sub, 't-sub');
    return svg('g', {}, g);
  }
  function edge(d, dashed = false) {
    return svg('path', { d, class: 'edge' + (dashed ? ' dash' : ''), 'marker-end': 'url(#arrow)' }, $('edges'));
  }
  const pool = box('data', 18, 125, 130, 211, 'MBPP tasks', eligible + ' eligible');
  const lanes = arms.map((a, i) => {
    const y = 42 + i * 215;
    text($('edges'), 186, y - 12, i ? '02   GRPO' : '01   REJECTION SFT', 'track-label');
    const paths = [
      'M148 230 H161 Q168 230 168 ' + (i ? 240 : 220) + ' V' + (y + 85) + ' H185',
      'M348 ' + (y + 85) + ' H385',
      'M634 ' + (y + 85) + ' H671',
      'M807 ' + (y + 85) + ' H844',
      'M985 ' + (y + 85) + ' H1022',
    ].map((d) => edge(d));
    return {
      paths,
      model: box('base', 186, y, 162, 170, i ? 'Current policy' : 'Frozen sampler', 'Qwen2.5-Coder 0.5B'),
      answers: box('sample', 386, y, 248, 170, 'Completions', 'Up to 192 tokens each'),
      tests: box('test', 672, y, 135, 170, 'Python tests', 'CPython-WASI'),
      loss: box(a, 845, y, 140, 170, i ? 'GRPO loss' : 'SFT loss', i ? 'Advantage' : 'Passes only'),
      adapter: box('adapter', 1023, y, 144, 170, 'LoRA · rank 8', 'Query + value'),
    };
  });
  const loop = edge('M1095 427 V460 H267 V428', true);
  text($('edges'), 485, 453, 'Updated policy samples the next group', 't-small');
  const budget = box('budget', 18, 492, 330, 110, 'Generated tokens', 'Per run · ' + fmt(tokenBudget));
  const evaluation = box(
    'eval',
    734,
    492,
    433,
    110,
    'Final evaluation',
    tasks + ' MBPP+ tasks · ' + seeds.length + ' seeds · ' + attempts + ' attempts per task and seed',
  );
  const stats = box('stats', 386, 492, 310, 110, 'GRPO minus SFT', 'Paired 95% interval · percentage points');
  const sftPath = edge('M1167 127 H1184 V549 H1168', true);
  const grpoPath = edge('M1095 427 V491', true);
  const comparison = edge('M734 550 H697');
  text($('edges'), 967, 483, 'Final adapters', 't-small');

  const step = $('step');
  let phone = false, width = 0, selectedK = 1;
  const boxes = Array.from($('blocks').children, node => ({
    node,
    box: node.firstElementChild,
    transform: node.getAttribute('transform'),
    width: node.firstElementChild.getAttribute('width'),
    height: node.firstElementChild.getAttribute('height'),
  }));
  const wires = Array.from($('edges').querySelectorAll('path'), path => [path, path.getAttribute('d')]);
  const phoneEdges = svg('g', {}, $('edges'));
  const evaluationSub = evaluation.previousElementSibling;
  const originalSub = evaluationSub.textContent;
  const statsSub = stats.previousElementSibling;
  const originalStats = statsSub.textContent;
  function layout() {
    const available = stage.parentElement.clientWidth;
    if (!available || available === width) return;
    width = available;
    phone = width < 700;
    stage.classList.toggle('phone', phone);
    const center = width / 2;
    $('fx').replaceChildren();
    phoneEdges.replaceChildren();
    for (const label of $('edges').querySelectorAll(':scope > text')) label.style.display = phone ? 'none' : '';
    for (const [path, d] of wires) path.setAttribute('d', d);
    for (const row of boxes) {
      row.node.setAttribute('transform', row.transform);
      row.box.setAttribute('width', row.width);
      row.box.setAttribute('height', row.height);
    }
    evaluationSub.textContent = originalSub;
    statsSub.textContent = originalStats;
    if (phone) {
      const place = (group, y, h) => {
        const node = group.parentNode;
        node.setAttribute('transform', `translate(20 ${y})`);
        node.firstElementChild.setAttribute('width', width - 40);
        node.firstElementChild.setAttribute('height', h);
      };
      const caption = (y, value) => text(phoneEdges, 24, y, value, 't-sub');
      const down = y => `M${center} ${y+2}v24`;
      place(pool, 14, 156);
      let y = 224;
      const ends = [];
      lanes.forEach(({model, answers, tests, loss, adapter, paths}, i) => {
        caption(y - 13, i ? 'GRPO' : 'Rejection SFT');
        // The same task enters each sampler independently.
        paths[0].setAttribute('d', i ? `M20 92H7V${y+80}H18` : `M${center} 172v48`);
        const start = y;
        [model, answers, tests, loss, adapter].forEach((group, j) => {
          place(group, y, 170);
          y += 170;
          if (j < 4) {
            paths[j+1].setAttribute('d', down(y));
            y += 30;
          }
        });
        ends.push(y);
        if (i) {
          loop.setAttribute('d', `M20 ${y-85}H8V${start+122}H18`);
          caption(y+23, 'The updated model samples again.');
        }
        y += 54;
      });
      place(budget, y, 110);
      y += 150;
      caption(y-12, 'Final adapters');
      place(evaluation, y, 184);
      evaluationSub.textContent = tasks + ' MBPP+ tasks · ' + seeds.length + ' seeds';
      sftPath.setAttribute('d', `M${width-20} ${ends[0]-85}h14V${y+70}h-12`);
      grpoPath.setAttribute('d', `M${width-20} ${ends[1]-85}h7V${y+98}h-5`);
      comparison.setAttribute('d', down(y+184));
      y += 214;
      place(stats, y, 144);
      statsSub.textContent = 'Paired 95% interval in percentage points';
      stage.setAttribute('viewBox', `0 0 ${width} ${y+160}`);
    } else {
      stage.setAttribute('viewBox', '0 0 1200 622');
    }
    finishChart(selectedK);
    paint();
  }
  let run, seed, cursor, timer;
  let sandbox = false,
    playing = false,
    speed = 1;
  const initialScores = [1, 0, 0, 0];
  let scores = initialScores.slice();

  function finishChart(k) {
    selectedK = k;
    stats.replaceChildren();
    evaluation.replaceChildren();
    const { mean, ci95 } = paired[k];
    const position = ci95[0] > 0 ? 'is above zero' : ci95[1] < 0 ? 'is below zero' : 'includes zero';
    const delta = signed(100 * mean);
    text(stats, 15, 80, delta, 'value');
    text(stats, phone ? 15 : 128, phone ? 104 : 76, interval(k), 'readout', white);
    text(stats, 15, phone ? 128 : 99, `Pass@${k} · interval ${position}`, 't-small');
    if (phone) text(evaluation, 15, 63, attempts + ' attempts per task and seed', 't-sub');
    $('scores-body').replaceChildren();
    const summary = ['base', ...arms].map((arm, i) => {
      const x = 15 + i * 137;
      const label = ['Frozen', 'SFT', 'GRPO'][i];
      const score = percent(results[arm][k]);
      text(evaluation, phone ? 15 : x, phone ? 96 + i*35 : 66, label + ' @' + k, 't-sub');
      text(evaluation, phone ? 135 : x, phone ? 97 + i*35 : 94, score, 'value', [white, green, violet][i]);
      const row = $('scores-body').insertRow();
      row.insertCell().textContent = label;
      row.insertCell().textContent = 'Pass@' + k;
      row.insertCell().textContent = score;
      return label + ' ' + score;
    });
    $('final').textContent =
      `Final pass@${k} across all seeds · ${summary.join(' · ')}. GRPO minus SFT was ${delta} percentage points. The paired 95% interval runs from ${interval(k)} and ${position}.`;
  }

  function selectSeed(i) {
    seed = seeds[i];
    run = replay[i];
    const length = Math.max(...run.map((groups) => groups.length));
    step.max = length;
    step.value = 1;
    const strip = $('strip');
    strip.setAttribute('viewBox', `0 0 ${length} 48`);
    strip.replaceChildren();
    const timeline = $('timeline-body');
    timeline.replaceChildren();
    for (let j = 0; j < length; j++) {
      const row = timeline.insertRow();
      row.insertCell().textContent = j + 1;
      for (const groups of run) {
        row.insertCell().textContent = !groups[j] ? 'Finished' : groups[j].active ? 'Update' : 'Skip';
      }
    }
    run.forEach((groups, lane) => {
      const color = lane ? violet : green;
      groups.forEach(({ active }, n) => {
        const height = active ? 18 : 6;
        rect(strip, n, 21 + lane * 24 - height, 1, height, active ? color : '#777', 0);
      });
    });
    cursor = rect(strip, 0, 0, 1, 48, white, 0);
    cursor.setAttribute('stroke', white);
    cursor.setAttribute('vector-effect', 'non-scaling-stroke');
    playback(false);
    paint();
  }

  // Only compare groups that both runs actually recorded.
  function nextDifference(index) {
    const [sft, grpo] = run;
    for (let i = index + 1; i < Math.min(sft.length, grpo.length); i++) {
      if (sft[i].active !== grpo[i].active) return i;
    }
    return -1;
  }

  $('generated-label').textContent = 'Generated tokens (budget ' + fmt(tokenBudget) + ')';
  $('rate-label').textContent = 'Pass rate over the last ' + windowSize + ' groups';
  function readout(i, g, totals) {
    const values = [
      fmt(totals.generated),
      fmt(totals.optimized),
      totals.updates,
      percent(totals.rate),
      g?.kl == null ? (phone ? 'N/A' : '\u2014') : g.kl.toFixed(6),
    ];
    const rows = $('training').tBodies[0].rows;
    values.forEach((value, j) => {
      rows[j].cells[i + 1].textContent = value;
    });
  }

  function example(i) {
    return {
      r: scores,
      reasons: scores.map((v) => (v ? 'pass' : 'failed')),
      active: i ? new Set(scores).size > 1 : scores.includes(1),
    };
  }

  function outcome(i, g) {
    const name = i ? 'GRPO' : 'SFT';
    if (!g) return name + ' finished its run.';
    const passes = sum(g.r);
    const label = `${name} · ${passes}/${g.r.length} passed.\n`;
    if (g.r.length < 4) return label + 'Skip the partial group.';
    if (!g.active) return label + (i ? 'Equal rewards. Skip.' : 'No passes. Skip.');
    if (sandbox) return label + `Update with ${i ? 4 : passes} answer${!i && passes === 1 ? '' : 's'}.`;
    return label + `Update on ${g.optimized} tokens.`;
  }

  function advantages(rewards) {
    const mean = sum(rewards) / rewards.length;
    const sd = Math.sqrt(sum(rewards.map((v) => (v - mean) ** 2)) / Math.max(1, rewards.length - 1));
    return rewards.map((v) => (v - mean) / (sd + 0.0001));
  }

  function particle(path, color, delay) {
    if (!playing || speed > 1 || Arch.reducedMotion() || !window.SVGAnimateMotionElement) return;
    const dot = svg('circle', { r: 3, fill: color, opacity: 0 }, $('fx'));
    const motion = svg('animateMotion', { path: path.getAttribute('d'), dur: '0.42s', begin: 'indefinite' }, dot);
    motion.onbegin = () => dot.setAttribute('opacity', 1);
    motion.onend = () => dot.remove();
    motion.beginElementAt(delay);
  }
  function drawLane(i, g, totals) {
    const lane = lanes[i],
      total = totals.generated,
      updates = totals.updates;
    const { model, answers, tests, loss, adapter } = lane;
    [model, answers, tests, loss, adapter].forEach((group) => group.replaceChildren());
    const y = 70 + i * 24;
    text(budget, 15, y, i ? 'GRPO' : 'SFT');
    const barWidth = phone ? width - 205 : 163;
    rect(budget, 65, y - 9, barWidth, 8, '#242424');
    if (!sandbox) rect(budget, 65, y - 9, (barWidth * total) / tokenBudget, 8, i ? violet : green);
    text(budget, 77 + barWidth, y, sandbox ? (phone ? 'Example' : '\u2014') : fmt(total));
    if (!g) {
      text(model, 15, 94, 'Run complete', 'readout', green);
      text(adapter, 15, 94, updates + ' updates');
      return;
    }
    text(model, 15, 69, 'FP16 base', 't-sub');
    for (let j = 0; j < 8; j++) {
      rect(model, 15 + j * 16, 82, 12, 33, '#333');
      if (i) rect(model, 15 + j * 16, 119, 12, 6, violet);
    }
    text(model, 15, 149, i ? 'Adapter enabled' : 'Adapter disabled', 'readout', i ? violet : muted);
    const advantage = advantages(g.r);
    g.r.forEach((pass, j) => {
      const y = 70 + 26 * j,
        c = pass ? green : amber;
      text(answers, 15, y, 'ABCD'[j], 'readout', muted);
      const count = sandbox ? 0 : g.tokens[j];
      if (sandbox) text(answers, 40, y, 'Illustrative answer', 't-sub');
      else {
        for (let n = 0; n < 16; n++) {
          rect(answers, 35 + n * 10, y - 10, 7, 11, '#252525');
          if (count > 12 * n) rect(answers, 35 + n * 10, y - 10, 7 * Math.min(1, (count - 12 * n) / 12), 11, c, 1);
        }
        text(answers, 205, y, count);
      }
      if (phone) {
        text(tests, 15, y, 'ABCD'[j]);
        text(loss, 15, y, 'ABCD'[j]);
      }
      svg('circle', { cx: phone ? 45 : 20, cy: y - 4, r: 4, fill: c }, tests);
      text(tests, phone ? 58 : 33, y, g.reasons[j], 'readout', c);
      text(tests, phone ? 145 : 109, y, pass, 'readout', muted);
      const label = g.r.length < 4 ? 'Partial' : i ? signed(advantage[j]) : pass ? 'Keep' : 'Discard';
      const row = $('answer-body').insertRow();
      for (const value of [i ? 'GRPO' : 'SFT', 'ABCD'[j], sandbox ? 'Example' : count, g.reasons[j], label]) {
        row.insertCell().textContent = value;
      }
      text(loss, phone ? 40 : 15, y, label, 'readout', g.active && (i || pass) ? white : muted);
      if (i && g.r.length === 4) {
        const v = advantage[j] * 18;
        rect(loss, phone ? 160 : 99, y - 12, 1, 16, '#555');
        rect(loss, (phone ? 160 : 99) + Math.min(0, v), y - 8, Math.abs(v), 7, c);
      }
    });
    text(adapter, 15, 82, g.active ? 'Update' : 'Skip', 'value', g.active ? violet : muted);
    let detail = i ? 'Equal rewards' : 'No passes';
    if (g.r.length < 4) detail = 'Partial group';
    if (g.active) detail = sandbox ? (i ? 4 : sum(g.r)) + ' of 4 used' : g.optimized + ' tokens';
    text(adapter, 15, 108, detail, 't-sub');
    if (!sandbox) {
      if (g.shortened) text(adapter, 15, 132, 'Shorter limit', 't-small');
      text(adapter, 15, 159, updates + ' total', 't-small');
    }
    lane.paths.forEach((p, n) => {
      if (n !== 4 || g.active) particle(p, n === 4 ? violet : white, n * 0.38);
    });
    if (i && g.active) particle(loop, violet, 1.92);
  }
  function paint() {
    const index = step.valueAsNumber - 1;
    const current = run.map((groups, i) => (sandbox ? example(i) : groups[index]));
    const task = current.find(Boolean).task;
    if (!sandbox) {
      const position = `Group ${step.value} of ${step.max}`;
      $('position').textContent = position;
      $('task').textContent = 'MBPP #' + task;
      step.setAttribute('aria-valuetext', position + ', MBPP ' + task);
      $('next').disabled = step.value === step.max;
      $('difference').disabled = nextDifference(index) < 0;
      cursor.setAttribute('x', index);
    }
    $('fx').replaceChildren();
    $('answer-body').replaceChildren();
    budget.replaceChildren();
    pool.replaceChildren();
    text(pool, 15, 84, sandbox ? 'Example' : '#' + task, 'value');
    text(pool, 15, 114, sandbox ? 'Shared group' : 'Seed ' + seed, 't-sub');
    text(pool, 15, 138, sandbox ? 'Four rewards' : 'Group ' + step.value, 't-sub');
    current.forEach((g, i) => {
      // Keep the shorter run's final counters while the other run finishes.
      const totals = sandbox ? {} : (g ?? run[i].at(-1)).totals;
      if (!sandbox) readout(i, g, totals);
      drawLane(i, g, totals);
      $('outcomes').children[i].textContent = outcome(i, g);
    });
    loop.classList.toggle('wire', !!current[1]?.active);
    if (sandbox)
      Array.from($('answers').children).forEach((b, j) => {
        b.textContent = 'ABCD'[j] + (scores[j] ? ' Pass' : ' Fail');
        b.setAttribute('aria-pressed', !!scores[j]);
      });
  }

  function playback(active) {
    clearInterval(timer);
    playing = active && !sandbox;
    $('play').textContent = playing ? 'Pause' : 'Play';
    $('outcomes').setAttribute('aria-live', playing ? 'off' : 'polite');
    stage.classList.toggle('paused', !playing);
    $('fx').replaceChildren();
    if (playing)
      timer = setInterval(() => {
        step.stepUp();
        if (step.value === step.max) playback(false);
        paint();
      }, 3000 / speed);
  }

  function group(id, fn) {
    const buttons = Array.from($(id).children);
    buttons.forEach((b, i) => {
      b.onclick = () => {
        buttons.forEach((x) => x.setAttribute('aria-pressed', x === b));
        fn(i, b.textContent);
      };
    });
  }
  group('seed', selectSeed);
  group('speed', (i) => {
    speed = i ? 5 : 1;
    playback(playing);
  });
  group('k', (_, v) => finishChart(Number(v)));
  group('mode', (i) => {
    sandbox = Boolean(i);
    $('diagram-kind').textContent = sandbox ? 'Illustration' : 'Recorded measurement';
    playback(false);
    for (const id of ['record', 'playback', 'recorded']) $(id).hidden = sandbox;
    $('custom').hidden = !sandbox;
    paint();
  });
  scores.forEach((_, j) => {
    const b = document.createElement('button');
    b.onclick = () => {
      scores[j] = 1 - scores[j];
      paint();
    };
    $('answers').append(b);
  });
  $('reset').onclick = () => {
    scores = initialScores.slice();
    paint();
  };
  $('next').onclick = () => {
    playback(false);
    step.stepUp();
    paint();
  };
  $('difference').onclick = () => {
    playback(false);
    step.value = nextDifference(step.valueAsNumber - 1) + 1;
    paint();
  };
  $('play').onclick = () => {
    if (step.value === step.max) step.value = 1;
    playback(!playing);
    paint();
  };
  $('restart').onclick = () => {
    step.value = 1;
    playback(false);
    paint();
  };
  step.oninput = () => {
    playback(false);
    paint();
  };
  step.onkeydown = (e) => {
    if (e.key.startsWith('Arrow')) e.stopPropagation();
  };
  const inspector = $('inspector');
  const explorer = new Arch.Explorer({
    stage,
    inspector,
    nodes,
    intro:
      '<p class="kicker">Training loop</p><h3>Follow an answer</h3><p class="lead">The same problem enters two samplers. Each writes up to four answers, A through D.</p><p><span class="wide-reading">Read across each row. The upper path keeps passing answers. The lower path</span><span class="phone-reading">Rejection SFT keeps passing answers. GRPO</span> scores every answer against its peers and feeds the updated policy back into the sampler.</p><p>Try <em>Sandbox</em> and make all four answers pass. Which method still updates?</p>',
    tour: ['data', 'base', 'sample', 'test', 'sft', 'grpo', 'adapter', 'budget', 'eval', 'stats'].map((id) => ({
      id,
      say: nodes[id].lead,
      onEnter: () => playback(false),
    })),
    onSelect: () => {
      playback(false);
      const nav = document.createElement('div');
      nav.className = 'tour-nav';
      nav.innerHTML = '<button class="btn">Back to overview</button>';
      nav.firstChild.onclick = () => explorer.showIntro();
      inspector.append(nav);
      if (!phone && innerWidth <= 1100) inspector.scrollIntoView({ block: 'nearest' });
    },
  });
  new MutationObserver(() => {
    if (phone) inspector.scrollIntoView({ block: 'start' });
  }).observe(inspector, { childList: true });
  section.addEventListener('toggle', () => {
    if (!section.open) playback(false);
  });
  finishChart(1);
  selectSeed(0);
  layout();
  new ResizeObserver(layout).observe(stage.parentElement);
})();
