<h1 style='display: flex; justify-content: space-between; align-items: center;'>
    <span>
        evo-field
    </span>
</h1>

Lays out a form control with its label and description. The body receives `control`, the attributes to spread on the control (`id`, `aria-describedby`, `required` and `disabled`), and `invalid`, which is true when the description is an error.

```marko
<evo-field|{ control, invalid }| layout="block" required>
  <@label>Listing title</@label>
  <@description>Include the brand and model.</@description>
  <evo-input ...control invalid=invalid/>
</evo-field>
```

`required` adds an asterisk to the label and `disabled` dims it, as well as setting them on the control. `@label`'s `position` puts it above the control (`"top"`, the default), before it (`"start"`) or after it (`"end"`, for checkboxes and radios).

By default the field is an inline `<span>`, so fields sit side by side; `layout="block"` makes it a `<div>`. For a group of controls, use `<evo-fieldset>`.
