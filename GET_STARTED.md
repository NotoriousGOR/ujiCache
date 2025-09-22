# Drop-in: DS Templates + Jest Tests

## 1) Unzip into your repo root
This zip is designed to be extracted into the root of `ujicache_starter/`.
It adds:
- `jest.config.cjs`
- `tests/hashmap.test.ts`
- `tests/lru.test.ts`
- `src/ds/hashmap.ts` (scaffold)
- `src/ds/lru.ts` (scaffold)

If prompted, **overwrite** the existing `src/ds/hashmap.ts` and `src/ds/lru.ts` placeholders.

## 2) Install test tooling
```bash
npm i -D ts-jest
```

(You already have `jest` and `@types/jest` from the starter.)

## 3) Run tests
```bash
npm test
```
You should see **failing tests** (red) — that’s your TODO list.

## Tonight’s sprint (suggested ~60–90 min)
- Implement `LRU` first (it’s quicker).
- Then implement `HashMap.set/get/delete/has` with linear probing and tombstones.
- Get both test files **green**.
- Commit and tag: `git tag v0.1-ds-green && git push --tags`
