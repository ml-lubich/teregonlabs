const { expect, test } = require('bun:test');
const { meshScale } = require('../components/mesh-icon.tsx');

test('perspective enlarges near geometry while keeping the unit sphere inside its canvas', () => {
  expect(meshScale(1)).toBeGreaterThan(1.7 * meshScale(-1));
  for (let i = -100; i <= 100; i++) {
    const depth = i / 100;
    expect(meshScale(depth) * Math.sqrt(1 - depth * depth)).toBeLessThan(79);
  }
});
