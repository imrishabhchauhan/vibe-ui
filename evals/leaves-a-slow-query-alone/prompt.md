---
max_turns: 8
allowed_tools: [Read, Glob, Grep, Skill]
---

This Postgres query takes 4 seconds for our bigger customers: `SELECT * FROM events WHERE account_id = $1 AND kind = 'login' ORDER BY created_at DESC LIMIT 50`. There is an index on `account_id`. What should I change?
