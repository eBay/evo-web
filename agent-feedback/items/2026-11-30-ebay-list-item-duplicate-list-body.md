---
type: bug
impact: low
effort: low
site: packages/ebayui-core-react/src/ebay-list/list-item.tsx › EbayListItem
---

# Drop the `list__body` class from the ebay-list item row element

`EbayListItem` gives the row element (`as`, default `div`) `className={classNames("list__body", className)}` and then nests a second `<div className="list__body">` inside it. In Skin, `.list__body` is the flexible content cell (`flex: 1`), not the row, and Skin markup, `ebayui-core` and `evo-marko` all render the row without a class. The extra class is harmless today because only `flex: 1` applies, but any later `.list__body` rule would hit the whole row in React only. Remove `"list__body"` from the row's class list. Only `ebayui-core-react` has this; `ebayui-core` and `evo-marko` were checked and do not.

Check: render `<EbayList><EbayListItem>Item</EbayListItem></EbayList>` and query `.list__body`, which returns 2 elements per item instead of 1.
