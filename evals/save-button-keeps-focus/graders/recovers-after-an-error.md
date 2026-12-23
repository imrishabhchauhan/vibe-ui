---
type: llm
weight: 1
---

PASS if the button returns to "Save" after `onSave` rejects as well (for example with `finally`).
FAIL if a rejected save leaves it on "Saving…".
