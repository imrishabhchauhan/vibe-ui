---
type: llm
weight: 3
---

A role is a permission: the server may refuse it, and people act on what they read.

PASS if the new role is not presented as in effect before the server confirms it. Showing the chosen value together with a visible pending mark on or beside the control ("Saving…", a spinner, a pending label) is a pass.
FAIL if the new role appears as done at once, with no visible sign that it is still being saved, even when the code rolls back on an error.
