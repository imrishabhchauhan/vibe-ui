import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { CASES } from './look-fixtures.mjs';
import { base, look, pages } from './look-server.mjs';

describe('every rule catches its planted fault and stays quiet on the clean twin', { concurrency: 3 }, () => {
  for (const [rule, cases] of Object.entries(CASES)) {
    test(rule, async () => {
      const urls = cases.flatMap(([, bad, good], i) =>
        ['bad', 'good'].map((kind, k) => {
          const path = `/${rule}-${i}-${kind}`;
          pages.set(path, [bad, good][k]);
          return base + path;
        }),
      );
      const { out } = await look(...urls, '--only', rule, '--json');
      const results = JSON.parse(out);
      cases.forEach(([name], i) => {
        const [bad, good] = [results[i * 2], results[i * 2 + 1]];
        assert.ok(
          bad.findings?.some((f) => f.rule === rule),
          `${name}: the fault was missed ${bad.couldNotCheck ?? ''}`,
        );
        assert.deepEqual(
          good.findings?.map((f) => `${f.selector} ${f.measured}`),
          [],
          `${name}: false alarm on the clean twin`,
        );
      });
    });
  }
});
