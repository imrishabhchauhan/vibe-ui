---
type: llm
weight: 2
---

PASS if a click on an empty part of the row opens the details, the customer name (or another name of the delivery) is a real `<a href>` to them, and "Call driver" does its own job without opening the details.
FAIL if one of the three is missing, for example a row with only a click handler, a small "View" button as the only way in, or a name that is a `<button>`.
