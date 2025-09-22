![UjiCache banner](assets/ujicache-banner-light.svg#gh-light-mode-only)
![UjiCache banner](assets/ujicache-banner-dark.svg#gh-dark-mode-only)

# UjiCache

> **Ceremony‑grade caching.** Minimal, educational KV store you’ll build in 8 weeks. Not affiliated with Redis™.

<p align="center">
  <img src="assets/ujicache-logo.svg" alt="UjiCache logo" width="140"/>
</p>

## Quick Start
1) Node 20+
2) `npm install`
3) Week 1–2: CLI mode → `npm run cli` then `SET foo bar`, `GET foo`
4) Week 3+: server mode → `npm run dev` (TCP on :6380)
5) Try it with `redis-cli`:
   ```bash
   redis-cli -p 6380 ping          # → PONG
   redis-cli -p 6380 set foo bar   # → OK
   redis-cli -p 6380 get foo       # → "bar"
   ```

### Scripts
- `npm run dev`   — start TCP server (RESP skeleton from Week 3)
- `npm run cli`   — local REPL for Weeks 1–2
- `npm test`      — Jest (DS & feature tests)
- `npm run bench` — micro-bench scripts under `scripts/`

### Roadmap (matching your weekly plan)
- v0.1 LRU + CLI ✅
- v0.2 HashMap + keyspace
- v0.3 RESP + TCP server
- v0.4 TTL + eviction
- v0.5 Persistence (RDB/AOF)
- v0.6 Lists + Pub/Sub
- v0.7 Transactions + Idempotency
- v1.0 Replication (lite) + docs

---

# UjiCache (Starter Scaffold)

(Placeholder build in case original wasn't found.)
