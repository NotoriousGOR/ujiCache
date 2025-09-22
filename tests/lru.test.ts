import { LRU } from '../src/ds/lru';

describe('LRU Cache', () => {
  test('evicts least-recently-used on capacity', () => {
    const lru = new LRU<string, number>(2);
    lru.set('a', 1); // [a]
    lru.set('b', 2); // [b,a]
    lru.get('a');    // [a,b]
    lru.set('c', 3); // evict b -> [c,a]
    expect(lru.get('b')).toBeUndefined();
    expect(lru.get('a')).toBe(1);
    expect(lru.get('c')).toBe(3);
  });

  test('updates value and recency', () => {
    const lru = new LRU<string, number>(2);
    lru.set('x', 1);
    lru.set('y', 2);
    lru.set('x', 9); // update x and move to front
    lru.set('z', 3); // should evict y
    expect(lru.get('y')).toBeUndefined();
    expect(lru.get('x')).toBe(9);
  });

  test('delete and clear', () => {
    const lru = new LRU<string, number>(2);
    lru.set('a', 1);
    lru.set('b', 2);
    expect(lru.delete('a')).toBe(true);
    expect(lru.get('a')).toBeUndefined();
    lru.clear();
    expect(lru.get('b')).toBeUndefined();
    expect(lru.size).toBe(0);
  });
});
