// placeholder keyspace; Week 2 will swap in your HashMap
const map = new Map<string, string>();
export const keyspace = {
  set: (k: string, v: string) => { map.set(k, v); },
  get: (k: string) => map.get(k),
  has: (k: string) => map.has(k),
  delete: (k: string) => map.delete(k),
};
