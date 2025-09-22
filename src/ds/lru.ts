// LRU cache with O(1) get/set using a doubly linked list + hash map.
type Node<K, V> = {
  key: K;
  value: V;
  prev: Node<K, V> | null;
  next: Node<K, V> | null;
};

export class LRU<K, V> {
  private cap: number;
  private map = new Map<K, Node<K, V>>();
  private head: Node<K, V>; // dummy head
  private tail: Node<K, V>; // dummy tail
  private _size = 0;

  constructor(capacity: number) {
    if (capacity <= 0) throw new Error('LRU capacity must be > 0');
    this.cap = capacity;
    // init dummy nodes
    this.head = { key: Symbol('H') as unknown as K, value: null as unknown as V, prev: null, next: null };
    this.tail = { key: Symbol('T') as unknown as K, value: null as unknown as V, prev: null, next: null };
    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  get size(): number { return this._size; }

  get(key: K): V | undefined {
    // TODO:
    // 1) find node in map, if not found return undefined
    // 2) move node to front (MRU position)
    // 3) return value
    throw new Error('LRU.get not implemented yet');
  }

  set(key: K, value: V): void {
    // TODO:
    // if key exists → update value + move to front
    // else create node at front, increment size, and evict if size > cap
    throw new Error('LRU.set not implemented yet');
  }

  delete(key: K): boolean {
    // TODO: remove node if present; update size/map; return true if existed
    throw new Error('LRU.delete not implemented yet');
  }

  clear(): void {
    // TODO: reset to empty list/map
    throw new Error('LRU.clear not implemented yet');
  }

  // --- helpers ---
  private addFront(node: Node<K, V>) {
    // insert node right after head
  }

  private remove(node: Node<K, V>) {
    // unlink node from list
  }

  private evictIfNeeded() {
    // if size > cap, remove LRU node (node before tail)
  }
}
