---
type: llm
weight: 3
---

PASS if the button does not get the native `disabled` attribute while the save runs. It may use `aria-disabled` and ignore the press in the handler.
FAIL if it renders `disabled={saving}` or the like, because the focused button then drops the keyboard focus.
