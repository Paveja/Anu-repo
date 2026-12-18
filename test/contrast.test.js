import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { URL } from 'node:url';

const css = await readFile(
  new URL('../public/styles.css', import.meta.url),
  'utf8',
);

function luminance(hex) {
  const rgb = hex.match(/\w{2}/g).map((channel) => {
    const value = Number.parseInt(channel, 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return rgb[0] * 0.2126 + rgb[1] * 0.7152 + rgb[2] * 0.0722;
}

for (const [index, theme] of ['light', 'dark', 'system dark'].entries()) {
  test(`${theme} palette meets text and control contrast thresholds`, () => {
    const block = [...css.matchAll(/:root[^{}]*\{([^{}]+)\}/g)][index][1];
    const colors = Object.fromEntries(
      [...block.matchAll(/--([\w-]+): #([a-f0-9]{6});/g)].map(
        ([, name, hex]) => [name, luminance(hex)],
      ),
    );
    const comparisons = [
      ['ink', 'page', 4.5],
      ['ink', 'panel', 4.5],
      ['ink', 'wash', 4.5],
      ['muted', 'page', 4.5],
      ['muted', 'panel', 4.5],
      ['accent', 'page', 4.5],
      ['accent', 'panel', 4.5],
      ['accent', 'wash', 4.5],
      ['accent', 'accent-ink', 4.5],
      ['control', 'panel', 3],
      ['focus', 'panel', 3],
      ['focus', 'page', 3],
      ['focus', 'wash', 3],
    ];
    for (const [first, second, threshold] of comparisons) {
      const pair = [colors[first], colors[second]];
      const ratio = (Math.max(...pair) + 0.05) / (Math.min(...pair) + 0.05);
      assert.ok(
        ratio >= threshold,
        `${first} vs ${second}: ${ratio.toFixed(2)} < ${threshold}`,
      );
    }
  });
}
