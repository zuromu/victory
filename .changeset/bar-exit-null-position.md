---
"victory-bar": patch
---

Treat a null coordinate as missing in `getBarPosition`. `formatDataFromDomain` sets `_x`, `_y`, `_y0` and `_y1` to `null` for a point outside the domain, and the exit transition still renders it, which produced an invalid path with `undefined` coordinates instead of a bar at the baseline.
