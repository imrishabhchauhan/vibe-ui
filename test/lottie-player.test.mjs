import assert from 'node:assert/strict';
import { test } from 'node:test';
import { mountLottie } from '../skills/vibe-ui/assets/lottie/lottie-player.js';

let move;
globalThis.IntersectionObserver = class {
  constructor(callback) {
    move = (isIntersecting) => callback([{ isIntersecting }]);
  }
  observe() {}
  disconnect() {}
};
globalThis.document = { hidden: false, addEventListener() {}, removeEventListener() {} };
const box = () => ({ style: {}, setAttribute() {} });
const count = { made: 0, destroyed: 0 };
const player = {
  loadAnimation() {
    count.made += 1;
    return { addEventListener() {}, play() {}, pause() {}, destroy: () => (count.destroyed += 1) };
  },
};
const wait = (ms) => new Promise((done) => setTimeout(done, ms));

test('a box that leaves and returns while the files load gets one player', async () => {
  const loadPlayer = () => wait(20).then(() => player);
  const controller = mountLottie(box(), { data: { w: 1, h: 1 }, loadPlayer });
  for (const seen of [true, false, true]) move(seen);
  await wait(60);
  controller.destroy();
  assert.deepEqual(count, { made: 1, destroyed: 1 });
});

test('a failed load is reported, and the next visit tries again', async () => {
  const errors = [];
  let tries = 0;
  const loadPlayer = async () => {
    tries += 1;
    if (tries === 1) throw new Error('offline');
    return player;
  };
  count.made = 0;
  mountLottie(box(), { data: { w: 1, h: 1 }, loadPlayer, onError: (error) => errors.push(error.message) });
  move(true);
  await wait(5);
  assert.deepEqual([errors, count.made], [['offline'], 0]);
  move(false);
  move(true);
  await wait(5);
  assert.equal(count.made, 1);
});
