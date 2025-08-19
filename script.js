(() => {
  const display = document.getElementById('display');
  const keys = document.querySelector('.keys');

  const isOperator = (c) => ['+', '−', '×', '÷', '%'].includes(c);
  const toEval = (expr) => expr.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-');

  const append = (val) => {
    const cur = display.value;
    if (!cur && isOperator(val) && val !== '-') return; // start with minus allowed
    const last = cur.slice(-1);
    if (isOperator(last) && isOperator(val)) {
      display.value = cur.slice(0, -1) + val; // replace double operator
      return;
    }
    if (val === '.') {
      const parts = cur.split(/[-+×÷%]/);
      const lastPart = parts[parts.length - 1];
      if (lastPart.includes('.')) return; // one dot per number
    }
    display.value += val;
  };

  const clearAll = () => display.value = '';
  const delOne = () => display.value = display.value.slice(0, -1);
  const calculate = () => {
    if (!display.value) return;
    try {
      const expr = toEval(display.value);
      if (!/^[0-9+\-*/%.()\s]+$/.test(expr)) throw new Error('Invalid');
      let result = Function(`'use strict'; return (${expr})`)();
      if (typeof result === 'number' && !Number.isFinite(result)) throw new Error('Invalid');
      const clean = parseFloat(result.toFixed(10)).toString(); // fix float issues
      display.value = clean;
    } catch {
      display.value = 'Error';
      setTimeout(() => (display.value = ''), 800);
    }
  };

  keys.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    const v = btn.getAttribute('data-value');
    const a = btn.getAttribute('data-action');
    if (v) append(v);
    else if (a === 'clear') clearAll();
    else if (a === 'delete') delOne();
    else if (a === 'equals') calculate();
  });

  // Keyboard support
  document.addEventListener('keydown', (e) => {
    const k = e.key;
    if (/^[0-9]$/.test(k)) append(k);
    else if (['+', '-', '*', '/', '%', '(', ')', '.'].includes(k)) {
      const map = {'*':'×', '/':'÷', '-':'−'};
      append(map[k] || k);
    }
    else if (k === 'Enter' || k === '=') calculate();
    else if (k === 'Backspace') delOne();
    else if (k === 'Escape') clearAll();
  });
})();
