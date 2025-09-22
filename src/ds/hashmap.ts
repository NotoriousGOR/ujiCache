// Open-addressing HashMap with linear probing and tombstones.
// Keys are strings for simplicity (hashing arbitrary objects is out-of-scope here).
export class HashMap<K extends string, V> {
  private _keys: (K | null | undefined)[]; // null = tombstone, undefined = empty
  private _values: (V | undefined)[];
  private _size = 0;
  private _capacity: number;
  private _loadFactor: number;

  constructor(initialCapacity = 16, loadFactor = 0.7) {
    if (initialCapacity < 4) initialCapacity = 4;
    // round capacity to a power of two for fast modulo via mask (optional nicety)
    this._capacity = 1;
    while (this._capacity < initialCapacity) this._capacity <<= 1;
    this._loadFactor = loadFactor;
    this._keys = new Array(this._capacity);
    this._values = new Array(this._capacity);
  }

  get size(): number { return this._size; }
  get capacity(): number { return this._capacity; }

  // djb2 string hash (deterministic for our tests)
  private hashStr(str: string): number {
    let h = 5381;
    for (let i = 0; i < str.length; i++) h = ((h << 5) + h) + str.charCodeAt(i);
    return h >>> 0;
  }

  private idxFor(key: K): number {
    const h = this.hashStr(key as unknown as string);
    return h & (this._capacity - 1);
  }

  private needResize(nextSize: number): boolean {
    return nextSize > Math.floor(this._capacity * this._loadFactor);
  }

  private resize(newCap: number) {
    const oldKeys = this._keys;
    const oldVals = this._values;
    this._capacity = newCap;
    this._keys = new Array(this._capacity);
    this._values = new Array(this._capacity);
    this._size = 0;
    for (let i = 0; i < oldKeys.length; i++) {
      const k = oldKeys[i];
      if (k !== undefined && k !== null) {
        const v = oldVals[i] as V;
        this.set(k as K, v);
      }
    }
  }

  set(key: K, value: V): void {
    // TODO: implement set with linear probing. Reuse tombstones when found.
    // Steps:
    // 1) if needResize(size+1) → resize(capacity*2)
    // 2) probe starting at idxFor(key)
    // 3) if finds existing key → overwrite value (size unchanged)
    // 4) else place at first tombstone or empty slot → size++
    throw new Error('HashMap.set not implemented yet');
  }

  get(key: K): V | undefined {
    // TODO: probe for key; return value or undefined
    throw new Error('HashMap.get not implemented yet');
  }

  has(key: K): boolean {
    // TODO: return true if key present (not tombstone)
    throw new Error('HashMap.has not implemented yet');
  }

  delete(key: K): boolean {
    // TODO: mark found slot as tombstone (keys[idx] = null), values[idx] = undefined
    // and decrement size. Return true if existed.
    throw new Error('HashMap.delete not implemented yet');
  }

  clear(): void {
    this._keys = new Array(this._capacity);
    this._values = new Array(this._capacity);
    this._size = 0;
  }
}
