# EvoField

## Floating labels

Wrap an `EvoLabel` and its control in `EvoFloatingLabel` to put the label inside the control, raised once the control has focus or a value:

```tsx
<EvoField layout="block">
  <EvoFloatingLabel>
    <EvoLabel htmlFor="email">Email address</EvoLabel>
    <EvoInput id="email" type="email" />
  </EvoFloatingLabel>
</EvoField>
```

- The label takes its state from the control: set `disabled` and `invalid` (or `aria-invalid`) on the control.
- `EvoInput`, `EvoTextarea` and `EvoCombobox` get `placeholder=" "` inside a floating label, which Skin needs to tell when they are empty. Your own placeholder replaces it, but an empty `placeholder=""` keeps the label floating.
- `static` keeps the label raised even while the control is empty.

## Documentation

[Storybook](https://opensource.ebay.com/evo-web/react/?path=/docs/form-input-evofield--documentation)
