import { HashMap } from '../src/ds/hashmap';

describe('HashMap (open addressing + tombstones)', () => {
  test('set/get basic', () => {
    const m = new HashMap<string, number>(8);
    m.set('a', 1);
    m.set('b', 2);
    expect(m.get('a')).toBe(1);
    expect(m.get('b')).toBe(2);
    expect(m.get('c')).toBeUndefined();
    expect(m.has('a')).toBe(true);
  });

  test('overwrite existing key', () => {
    const m = new HashMap<string, number>(8);
    m.set('k', 1);
    m.set('k', 9);
    expect(m.get('k')).toBe(9);
    expect(m.size).toBe(1);
  });

  test('delete uses tombstone and reuses slots', () => {
    const m = new HashMap<string, number>(8);
    m.set('a', 1);
    m.set('b', 2);
    expect(m.delete('a')).toBe(true);
    expect(m.has('a')).toBe(false);
    m.set('c', 3); // should be able to reuse deleted slot
    expect(m.get('c')).toBe(3);
    expect(m.size).toBe(2);
  });

  test('resizes when load factor exceeded', () => {
    const m = new HashMap<string, number>(4, 0.5);
    for (let i = 0; i < 10; i++) m.set('k' + i, i);
    for (let i = 0; i < 10; i++) expect(m.get('k' + i)).toBe(i);
    expect(m.capacity).toBeGreaterThanOrEqual(16);
  });
});
