<h1 style='display: flex; justify-content: space-between; align-items: center;'>
    <span>
        evo-fieldset
    </span>
</h1>

Groups related controls under a `<legend>`, with an optional description, which describes the group.

```marko
<evo-fieldset>
  <@legend>Account type</@legend>
  <@description>You can change this later.</@description>
  <evo-field|{ control }| layout="block">
    <@label position="end">Personal account</@label>
    <evo-radio ...control name="account"/>
  </evo-field>
</evo-fieldset>
```
