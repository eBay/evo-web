---
"@ebay/skin": patch
---

The filter-chip menu and accordion chevrons now bounce down and back on every open and close, and never on page load. The chevron goes down for 100ms, flips at its lowest point, then comes back up over 150ms. The filter-chip chevron no longer bounces only while the pointer is held down. With reduced motion neither bounces, and the chevron flips straight away. The accordion chevron bounce no longer needs `accordion--animated`.
