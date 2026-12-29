# ebay-select → evo-select

Import `EvoSelect`, `EvoSelectOption`, and (when needed) `EvoSelectOptionGroup` from `@evo-web/react/select`. The native `<select>` and option markup remain in place.

| ebayui-core-react                      | evo-react                          | Change                                                                                                                            |
| -------------------------------------- | ---------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `inputSize="default"`                  | `size="regular"` or omit           | The visual size follows Evo Marko's name.                                                                                         |
| `inputSize="large"`                    | `size="large"`                     | The large Skin treatment remains.                                                                                                 |
| `invalid`                              | `aria-invalid="true"`              | Skin styles the native invalid attribute.                                                                                         |
| `forwardedRef`                         | `ref`                              | React 19 passes the native select ref.                                                                                            |
| `onChange(event, { selected, index })` | `onChange(value)`                  | `onChange` receives the selected value as a string, or a string array for `multiple`. It no longer receives the event or `index`. |
| `EbaySelectOption optgroup="..."`      | `EvoSelectOptionGroup label="..."` | Wrap related options in an explicit native group.                                                                                 |

```tsx
import { EvoFloatingLabel, EvoLabel } from "@evo-web/react/field";
import {
  EvoSelect,
  EvoSelectOption,
  EvoSelectOptionGroup,
} from "@evo-web/react/select";

<EvoFloatingLabel>
  <EvoLabel htmlFor="shipping">Shipping method</EvoLabel>
  <EvoSelect id="shipping" onChange={setShipping}>
    <EvoSelectOption value="" />
    <EvoSelectOptionGroup label="Domestic">
      <EvoSelectOption value="standard">Standard</EvoSelectOption>
      <EvoSelectOption value="express">Express</EvoSelectOption>
    </EvoSelectOptionGroup>
  </EvoSelect>
</EvoFloatingLabel>;
```

Replace `floatingLabel` with `EvoFloatingLabel` from `@evo-web/react/field`. For the label to sit inside an empty select, the selected empty option needs no text; an empty option with text now shows it, with the label above. `className` and `style` still apply to the outer `select` wrapper. Native select and option attributes pass through to their elements.
