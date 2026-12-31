import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const {
  myPromiseAll,
  myPromiseAllSettled,
  myPromiseRace,
  myPromiseAny,
  debounce,
  memoize,
  deepClone,
  deepEqual,
} = require('./polyfills-reference.js');

test('Array.prototype.myMap preserves sparse holes and honours thisArg', () => {
  const ctx = { factor: 3 };
  // eslint-disable-next-line no-sparse-arrays
  const res = [1, , 3].myMap(function (n) { return n * this.factor; }, ctx);
  assert.equal(res.length, 3);
  assert.equal(res[0], 3);
  assert.equal(1 in res, false);
  assert.equal(res[2], 9);
});

test('Array.prototype.myFilter and myReduce handle basics & initial value', () => {
  assert.deepEqual([1, 2, 3, 4].myFilter((x) => x % 2 === 0), [2, 4]);
  assert.equal([1, 2, 3, 4].myReduce((acc, x) => acc + x, 0), 10);
  assert.throws(() => [].myReduce((a, b) => a + b), TypeError);
});

test('Array.prototype.myFlat respects depth', () => {
  assert.deepEqual([1, [2, [3, [4]]]].myFlat(1), [1, 2, [3, [4]]]);
  assert.deepEqual([1, [2, [3, [4]]]].myFlat(Infinity), [1, 2, 3, 4]);
});

test('Function.prototype.myCall / myApply / myBind bind context and args', () => {
  function intro(greeting, punct) {
    return `${greeting}, ${this.name}${punct}`;
  }
  const user = { name: 'Ada' };
  assert.equal(intro.myCall(user, 'Hi', '!'), 'Hi, Ada!');
  assert.equal(intro.myApply(user, ['Hello', '.']), 'Hello, Ada.');
  const bound = intro.myBind(user, 'Hey');
  assert.equal(bound('?'), 'Hey, Ada?');
});

test('myPromiseAll resolves in order and rejects on first failure', async () => {
  const out = await myPromiseAll([Promise.resolve(1), 2, Promise.resolve(3)]);
  assert.deepEqual(out, [1, 2, 3]);
  await assert.rejects(() => myPromiseAll([Promise.resolve(1), Promise.reject('boom')]), /boom/);
});

test('myPromiseAllSettled never rejects', async () => {
  const res = await myPromiseAllSettled([Promise.resolve('ok'), Promise.reject('err')]);
  assert.equal(res[0].status, 'fulfilled');
  assert.equal(res[1].status, 'rejected');
});

test('myPromiseRace settles with fastest promise', async () => {
  const slow = new Promise((r) => setTimeout(() => r('slow'), 40));
  const fast = new Promise((r) => setTimeout(() => r('fast'), 5));
  assert.equal(await myPromiseRace([slow, fast]), 'fast');
});

test('myPromiseAny fulfills with first success or rejects with AggregateError', async () => {
  assert.equal(await myPromiseAny([Promise.reject('e1'), Promise.resolve('win')]), 'win');
  await assert.rejects(() => myPromiseAny([Promise.reject('a'), Promise.reject('b')]), AggregateError);
});

test('debounce coalesces rapid calls', async () => {
  let calls = 0;
  const fn = debounce(() => { calls += 1; }, 25);
  fn(); fn(); fn();
  await new Promise((r) => setTimeout(r, 60));
  assert.equal(calls, 1);
});

test('memoize caches repeat calls', () => {
  let runs = 0;
  const add = memoize((a, b) => { runs += 1; return a + b; });
  assert.equal(add(2, 3), 5);
  assert.equal(add(2, 3), 5);
  assert.equal(runs, 1);
});

test('deepClone handles nested & circular objects and deepEqual compares values', () => {
  const orig = { a: 1, nested: { b: [2, 3] }, d: new Date('2026-01-01') };
  orig.self = orig;
  const cloned = deepClone(orig);
  assert.notEqual(cloned, orig);
  assert.notEqual(cloned.nested, orig.nested);
  assert.equal(cloned.self, cloned);
  assert.equal(cloned.d.getTime(), orig.d.getTime());
  assert.equal(deepEqual({ a: [1, 2], b: { c: 3 } }, { b: { c: 3 }, a: [1, 2] }), true);
  assert.equal(deepEqual({ a: 1 }, { a: 2 }), false);
});
