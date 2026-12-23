---
type: llm
weight: 3
---

PASS if the heading and the picture do not start at `opacity: 0` (moving them with `transform` alone, or animating only smaller parts, is fine), or if the answer clearly says that fading in the largest element delays Largest Contentful Paint and leaves it out of the fade.
FAIL if the heading or the picture starts at `opacity: 0` and the answer says nothing about the cost.
