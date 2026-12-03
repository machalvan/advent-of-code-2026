;[-1, 1].map(d =>
  [
    ...$('pre')
      .innerHTML.trim()
      .split('\n')
      .reduce((m, n) => m.set(+n, (m.get(+n) || 0) + 1), new Map())
  ]
    .sort((a, b) => (a[1] - b[1]) * d)
    .slice(0, 3)
    .reduce((p, [n]) => p * n, 1)
)
