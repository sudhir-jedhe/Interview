import test from "node:test";
import assert from "node:assert/strict";
import {
  Queue,
  MinHeap,
  Trie,
  UnionFind,
  LRUCache,
  twoSum,
  isPalindrome,
  lengthOfLongestSubstring,
  dailyTemperatures,
  binarySearch,
  mergeIntervals,
  reverseList,
  hasCycle,
  topoSort,
  subsets,
  rob,
} from "./core-dsa.mjs";

test("Queue FIFO operations in O(1)", () => {
  const q = new Queue();
  q.enqueue("a");
  q.enqueue("b");
  assert.equal(q.size, 2);
  assert.equal(q.peek(), "a");
  assert.equal(q.dequeue(), "a");
  assert.equal(q.dequeue(), "b");
  assert.equal(q.dequeue(), undefined);
});

test("MinHeap pops elements in sorted order", () => {
  const h = new MinHeap();
  [5, 1, 8, 3, 2].forEach((n) => h.push(n));
  assert.equal(h.peek(), 1);
  const out = [];
  while (h.size) out.push(h.pop());
  assert.deepEqual(out, [1, 2, 3, 5, 8]);
});

test("Trie supports exact search and prefix matching", () => {
  const t = new Trie();
  t.insert("react");
  t.insert("redux");
  assert.equal(t.search("react"), true);
  assert.equal(t.search("rea"), false);
  assert.equal(t.startsWith("re"), true);
  assert.equal(t.startsWith("vue"), false);
});

test("UnionFind tracks connected components", () => {
  const uf = new UnionFind(4);
  assert.equal(uf.components, 4);
  assert.equal(uf.union(0, 1), true);
  assert.equal(uf.union(1, 2), true);
  assert.equal(uf.union(0, 2), false);
  assert.equal(uf.components, 2);
  assert.equal(uf.find(0), uf.find(2));
});

test("LRUCache evicts least recently used key", () => {
  const cache = new LRUCache(2);
  cache.put("a", 1);
  cache.put("b", 2);
  assert.equal(cache.get("a"), 1);
  cache.put("c", 3); // evicts "b"
  assert.equal(cache.get("b"), -1);
  assert.equal(cache.get("c"), 3);
});

test("Arrays, strings, sliding window, and monotonic stack", () => {
  assert.deepEqual(twoSum([2, 7, 11, 15], 9), [0, 1]);
  assert.equal(isPalindrome("A man, a plan, a canal: Panama"), true);
  assert.equal(lengthOfLongestSubstring("abcabcbb"), 3);
  assert.deepEqual(dailyTemperatures([73, 74, 75, 71, 69, 72, 76, 73]), [1, 1, 4, 2, 1, 1, 0, 0]);
});

test("Binary search and merge intervals", () => {
  assert.equal(binarySearch([1, 3, 5, 7, 9], 7), 3);
  assert.equal(binarySearch([1, 3, 5, 7, 9], 4), -1);
  assert.deepEqual(mergeIntervals([[1, 3], [2, 6], [8, 10], [15, 18]]), [[1, 6], [8, 10], [15, 18]]);
});

test("Linked list reverse and cycle detection", () => {
  const c = { val: 3, next: null };
  const b = { val: 2, next: c };
  const a = { val: 1, next: b };
  const rev = reverseList(a);
  assert.deepEqual([rev.val, rev.next.val, rev.next.next.val], [3, 2, 1]);
  assert.equal(hasCycle(rev), false);
  rev.next.next.next = rev;
  assert.equal(hasCycle(rev), true);
});

test("Topological sort, backtracking subsets, and DP rob", () => {
  assert.deepEqual(topoSort(4, [[0, 1], [0, 2], [1, 3], [2, 3]]), [0, 1, 2, 3]);
  assert.deepEqual(topoSort(2, [[0, 1], [1, 0]]), []);
  assert.equal(subsets([1, 2, 3]).length, 8);
  assert.equal(rob([2, 7, 9, 3, 1]), 12);
});
