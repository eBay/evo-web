---
name: evo-migrate-react
description: Migrate a component from @ebay/ebayui-core-react to @evo-web/react. Receives the ebayui-core-react component name as the argument (e.g. /evo-migrate-react ebay-button).
---

# Migrate ebayui-core-react → evo-react

You are migrating `$ARGUMENTS` from `packages/ebayui-core-react/src/$ARGUMENTS/` to a new `packages/evo-react/src/${ARGUMENTS#ebay-}/` directory.

## Step 0 — Read before writing

1. Read every file in `packages/ebayui-core-react/src/$ARGUMENTS/`.
2. Read the Marko `style.ts` for the same component in either:
   - `packages/evo-marko/src/tags/evo-${ARGUMENTS#ebay-}/style.ts`, or
   - `packages/ebayui-core/src/components/$ARGUMENTS/style.ts`
     This gives you the correct skin module name to import (e.g. `@ebay/skin/button` → used as `@ebay/skin/button.mjs`).
3. Read the evo-marko component (`packages/evo-marko/src/tags/evo-${ARGUMENTS#ebay-}/index.marko` and its `marko-tag.json` or tag definition) to extract the full list of supported props and their types.
4. Read `packages/evo-react/src/button/` as the canonical reference for all conventions.

---

## Naming conventions

| ebayui-core-react        | evo-react               |
| ------------------------ | ----------------------- |
| `ebay-button` (dir)      | `button` (dir)          |
| `EbayButton` (component) | `EvoButton` (component) |
| `EbayButtonProps` (type) | `EvoButtonProps` (type) |

Keep the existing Storybook category, write category words in title case, and use the PascalCase `Evo*` component name after the slash. For example, `"buttons/ebay-button"` becomes `"Buttons/EvoButton"`.

Name story exports according to their semantic purpose:

- `Default` for the baseline scenario.
- `WithX` when optional content or a subcomponent is added.
- `CustomX` when the consumer supplies a custom implementation.
- `AsX` when the component renders as a different semantic form.
- Name states and modes directly, such as `Controlled`, `Disabled`, and `Indeterminate`.
- Name contexts directly, such as `InField` and `WrappedParagraph`.
- Name cardinality directly, such as `SingleMessage` and `MultipleSelection`.
- Do not add `With` to every non-default story.

---

## File structure

```
packages/evo-react/src/{name}/
  index.ts                  ← named re-exports only (no default exports)
  {name}.tsx                ← main component + component JSDoc description
  {subcomponent-name}.tsx   ← sub-components + component JSDoc descriptions
  types.ts                  ← all exported types + prop JSDoc descriptions
  context.ts                ← React context + accessor hook (only if component uses context)
  README.md                 ← component name + Documentation section with Storybook link only
  {name}.stories.tsx        ← Storybook stories (co-located, NOT in __tests__/)
  test/
    test.browser.tsx        ← browser interaction tests (vitest-browser-react)
    test.server.tsx         ← SSR snapshot tests (renderToString)
```

**Key difference from ebayui-core-react:** tests live in `test/` (not `__tests__/`), stories co-located with source (not inside `__tests__/`).

**README.md format** — keep it minimal, just a Storybook link (prop docs come from type JSDoc and usage docs live in Storybook):

```md
# EvoButton

## Documentation

[Storybook](https://opensource.ebay.com/evo-web/react/?path=/docs/buttons-evobutton--documentation)
```

---

## Component authoring rules

### No `import React from "react"` unless required for typing

`@evo-web/react` uses the automatic JSX transform — the JSX runtime is injected automatically and `React` does not need to be imported for JSX. Import only what you actually use as named imports:

```tsx
// ✅ evo-react — import only what is needed
import type { ComponentProps, SyntheticEvent } from "react";
import classNames from "classnames";

// ❌ do NOT import the default React object unless unavoidable
import React from "react";
```

The only time `import React from "react"` is acceptable is when you need the namespace for a specific type like `React.JSX.Element` in overloaded signatures, and even then prefer `import type { JSX } from "react"` with `JSX.Element`.

---

### Named function declarations — no `FC`, no arrow function components

Destructure props directly in the function signature. Do not assign to a `props` variable and destructure inside the body:

```tsx
// ✅ evo-react
export function EvoButton({ className, children, ref, ...rest }: NativeButtonProps) { ... }

// ❌ do NOT use a props variable
export function EvoButton(props: NativeButtonProps) {
  const { className, children, ref, ...rest } = props;
}

// ❌ do NOT copy from ebayui-core-react
const EbayButton: FC<Props> = (props) => { ... }
```

For overloaded signatures, annotate overloads with `React.JSX.Element` but let the implementation infer:

```tsx
export function EvoButton(props: AnchorButtonProps): React.JSX.Element;
export function EvoButton(props: NativeButtonProps): React.JSX.Element;
export function EvoButton(props: AnchorButtonProps | NativeButtonProps) { ... }
```

For non-overloaded components, omit the return type entirely and let TypeScript infer it.

**Controlled/uncontrolled pattern:** when you need to distinguish between a prop being passed vs. omitted (e.g. `open` vs. `open={undefined}`), use `!== undefined` after destructuring — do **not** keep `props` alive just for `"open" in props`:

```tsx
// ✅
export function EvoFoo({ open, defaultOpen = false, ...rest }: EvoFooProps) {
  const isControlled = open !== undefined;
}
```

### No `forwardRef` — React 19 native ref

```tsx
// ✅ evo-react: ref works natively as a normal prop
export function EvoButton({ ref, ...props }: NativeButtonProps) { ... }

// ❌ do NOT use
React.forwardRef(...)
withForwardRef(...)
forwardedRef prop
```

### No default exports

```tsx
// ✅
export function EvoButton(...) { ... }

// ❌
export default EvoButton;
```

### Import Skin CSS directly in the component file, always with `.mjs` extension

```tsx
import "@ebay/skin/button.mjs"; // ✅
import "@ebay/skin/button"; // ❌
import "@ebay/skin/button.css"; // ❌
```

Derive the module name from the `style.ts` file you read in Step 0 and append `.mjs`.

**Exception — `@ebay/skin/icon.mjs`:** Never import this directly in a component. It is already imported inside the `EvoIcon` base component (`src/icon/icon.tsx`), so any component that renders `EvoIcon*` gets it transitively. Importing it again is redundant.

### Use individual `EvoIcon*` components, not `<EbayIcon name="..." />`

```tsx
// ✅ evo-react
import { EvoIconChevronDown16 } from "../icon/icons/chevron-down-16";
<EvoIconChevronDown16 />

// ❌ ebayui-core-react pattern — do not copy
<EbayIcon name="chevron-down-16" />
```

This applies to **stories and tests** as well — never use inline `<svg>` or custom placeholder icons. Always use an existing `EvoIcon*` component. Available icons are in `packages/evo-react/src/evo-icon/icons/`.

### Optional callbacks — no required default `() => {}`

```tsx
// ✅
onEscape?: (e: KeyboardEvent<HTMLButtonElement>) => void;
onEscape?.(event);

// ❌
onEscape = () => {}
onEscape(event);
```

### Prop audit — align with evo-marko and eliminate unnecessary props

Before finalising the prop surface, compare the ebayui-core-react props against the evo-marko component you read in Step 0:

1. **Props in evo-marko but missing from ebayui-core-react** — add them to evo-react.
2. **Props in ebayui-core-react but missing from evo-marko** — investigate whether they are still needed:
   - Does CSS/Skin handle it now (so the prop is redundant)?
   - Was it a framework workaround that React 19 / evo-react no longer needs?
   - A real example: `noSkinClasses` on `EbayIcon` existed to opt out of skin class generation, but evo-react icon components always apply skin classes — the prop is unnecessary and should be dropped.
   - If you are uncertain whether a prop should be kept or removed, **stop and ask** before proceeding. Explain what the prop does and why you think it may be removable.
3. **Mismatched types or semantics** — if a prop exists in both but with different types or behaviour, **stop and ask** before deciding which to follow.

Do not silently carry over every prop from ebayui-core-react. Each prop must have a clear purpose in the evo-react context.

### Accessibility prop naming — prefer `a11yText` over `aria-label`

evo-react standardises accessible label props as `a11yText` instead of raw `aria-label` for consistency across components. Before deciding the prop name:

1. Check how the evo-marko component names it (from the `marko-tag.json` / tag definition you read in Step 0).
2. If evo-marko uses `a11yText`, use `a11yText` in evo-react and map it to `aria-label` on the underlying element internally:

```tsx
// ✅ evo-react
export function EvoButton({ a11yText, ...rest }: EvoButtonProps) {
  return <button aria-label={a11yText} {...rest} />;
}

// ❌ do not expose aria-label as a custom prop name when a11yText is the standard
```

3. If evo-marko uses a different name, or the pattern is unclear, **stop and ask** before proceeding.

### Use `use()` instead of `useContext()`

Always consume React context with the `use()` hook from React 19, never `useContext`:

```tsx
// ✅ evo-react
import { use } from "react";
const value = use(FooContext);

// ❌ do NOT use
import { useContext } from "react";
const value = useContext(FooContext);
```

### Context provider pattern — always use a dedicated Provider component

Never pass an inline object literal to a context `value` prop. Instead, define a `<XxxProvider>` component in `context.tsx` that accepts each value as a named prop and memos the object internally:

```tsx
// ✅ evo-react — context.tsx
export function FooProvider({ size, onToggle, children }: FooProviderProps) {
  const value = useMemo(() => ({ size, onToggle }), [size, onToggle]);
  return <FooContext value={value}>{children}</FooContext>;
}

// ✅ evo-react — foo.tsx
<FooProvider size={size} onToggle={onToggle}>

// ❌ do NOT inline the object
<FooContext value={{ size, onToggle }}>
```

This keeps memoization out of the component file and prevents unnecessary re-renders of all context consumers.

### Never use `React.Children` APIs

Do **not** use `Children.map`, `Children.toArray`, `findComponent`, `filterComponent`, or any child-scanning pattern.

The **preferred approach** is named sub-components with React context (see [ADR 0005](../../../docs/adr/0005-evo-react-child-component-composition.md)). This is the established pattern in `@evo-web/react` and should be the default proposal for consistency.

If the ebayui-core-react component uses children composition (e.g. finding a sub-component in children), **stop and ask** before proceeding. Lead with the sub-component approach as the recommendation, but present the full picture so the user can confirm:

1. What sub-components would be needed, and what state (if any) the parent must share via context.
2. Whether a simpler alternative fits — e.g. a named prop (`footer`, `header`, `title`) if the region is a single, unstructured slot with no BEM class injection needed.
3. Any edge cases specific to this component that could affect the choice (e.g. enforced ordering, complex shared state, accessibility requirements).

Do not guess — get alignment before migrating this pattern.

---

## API documentation

Source JSDoc is the source of truth for generated declarations and Storybook Autodocs.

Place a JSDoc comment immediately above every exported `Evo*` component function. For overloads, place it above the first overload. Documentation follows this source hierarchy:

- Playbook is canonical for component purpose and design terminology.
- Component source and tests are canonical for React behavior.
- Begin primary component docs with a close adaptation of the matching Playbook introduction.
- Put React API behavior in a separate paragraph.
- If Playbook and the React implementation differ, document the difference.
- Do not invent missing design guidance.
- Do not use “people” as a default substitute for “users.”
- Avoid repeating one sentence template across components.
- Subcomponent documentation should be short and API-specific.
- In JSDoc prose, wrap exported component names, public types, prop names, literal values, HTML elements, attributes, ARIA attributes, and keyboard keys in inline code. Keep generic design-system terms in plain text. Fenced examples are already code and do not need inline backticks.

Cover composition rules and accessibility work left to the consumer when they apply. Each component needs a non-empty `@summary`. The primary component description also needs a concise `## Usage` code block using the public subpath so it renders directly in Autodocs and survives in published declarations. Prettier does not format fenced code inside TypeScript JSDoc; format each example manually as clean, idiomatic TSX, including indentation and line breaks.

Keep all custom types in `types.ts`. Export them from `index.ts`. Do not inline complex types inside the component file.

Add JSDoc directly above every custom public prop and every field of a public object type. Prop descriptions in `types.ts` are included in generated declarations and Storybook reads them through `react-docgen-typescript`. Describe behavior, constraints, related props, callback timing, consumer responsibilities, and runtime defaults when relevant. For union props declared in multiple branches, repeat the complete consumer-facing description on every usable declaration so docgen does not expose incomplete branch-specific prose. Migrate useful `argTypes.description` text into JSDoc, then remove the duplicate story metadata.

```ts
// types.ts
export type Priority = "primary" | "secondary" | "tertiary" | "none";

type BaseButtonProps = {
  /** Sets the visual emphasis of the button. Defaults to `"secondary"`. */
  priority?: Priority;
  /** Stretches the button to the width of its containing block. */
  fluid?: boolean;
};

export type AnchorButtonProps = ComponentProps<"a"> &
  BaseButtonProps & {
    /** Destination URL. Its presence renders the button as an anchor. */
    href: string;
  };

export type EvoButtonProps = AnchorButtonProps | NativeButtonProps;

// index.ts
export { EvoButton } from "./button";
export type { EvoButtonProps, Priority } from "./types";
```

Do not add or redeclare a prop solely to attach documentation. For inherited native React props, prop-name collisions, or union branches that docgen resolves to `never`, keep `argTypes.description` as a targeted fallback if Storybook cannot extract the JSDoc. Verify fallbacks with a production Storybook build rather than guessing.

Accessibility prop JSDoc must follow the repository conventions:

- State the English default with the exact phrase: **English default to be overridden is `"{default}"`**.
- For `string | null`, include the exact phrase: **Pass `null` explicitly _only_ if alternative accessibility information is present**.

---

## Test patterns

### Browser tests — `test/test.browser.tsx`

Uses `vitest-browser-react` + `userEvent`. Tests real DOM interactions.

```tsx
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { render } from "vitest-browser-react";
import { userEvent } from "vitest/browser";
import { EvoButton } from "../button";

describe("evo-button", () => {
  let user: ReturnType<typeof userEvent.setup>;

  beforeEach(() => {
    user = userEvent.setup();
  });
  afterEach(() => {
    user.cleanup();
  });

  it("emits click event when clicked", async () => {
    const onClick = vi.fn();
    const screen = await render(
      <EvoButton onClick={onClick}>Click Me</EvoButton>,
    );
    await user.click(screen.getByRole("button"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
```

Key differences from ebayui-core-react tests:

- `vitest-browser-react`, not `@testing-library/react`
- `await render(...)` (async)
- `userEvent` from `vitest/browser`
- `await expect.element(el).toBeInTheDocument()` not `expect(el).toBeInTheDocument()`

### Query preference — semantic locators over `querySelector`

`vitest-browser-react` exposes RTL-inspired locators (`getByRole`, `getByText`, `getByLabelText`, etc.) backed by Playwright. Always prefer these over raw DOM queries. See [vitest-browser-react API](https://vitest.dev/api/browser/react).

**Prefer semantic locators:**

```tsx
// ✅ prefer — queries the accessible role
const dialog = screen.getByRole("alertdialog");
const button = screen.getByRole("button", { name: "OK" });
const heading = screen.getByRole("heading", { name: "Alert Title" });
const content = screen.getByText(
  "You must acknowledge this alert to continue.",
);

// ❌ avoid — opaque DOM traversal
const dialog = screen.container.querySelector("dialog");
const button = screen.container.querySelector("button");
const title = screen.container.querySelector(".dialog__title");
```

**Use `.closest()` to assert on a parent element** when you locate a child via a semantic query but need to verify a BEM class or ID on its wrapper:

```tsx
// ✅ locate the heading semantically, then walk up to check its container class
const heading = screen.getByRole("heading", { name: "Alert Title" });
expect(heading.element().closest(".dialog__title")).not.toBeNull();

// ✅ locate content by text, then assert the wrapper has the right class
const content = screen.getByText("...");
const main = content.element().closest(".dialog__main");
expect(main).not.toBeNull();
```

**Exception — closed/hidden elements:** `vitest-browser-react` locators use the Playwright accessibility tree and cannot find elements hidden from it (e.g. a `<dialog>` without the `open` attribute). In these cases `querySelector` is acceptable, but **leave a comment** explaining the intent:

```tsx
// dialog is closed and hidden from the a11y tree; querySelector is intentional here
const dialog = container.querySelector("dialog");
await expect.element(dialog!).toHaveClass("dialog--close");
```

Note: `getByRole(..., { hidden: true })` is **not supported** by `vitest-browser-react` (it is an RTL-only option). Do not use it.

### Server tests — `test/test.server.tsx`

Uses `renderToString` for SSR snapshots.

```tsx
import { it, expect, describe } from "vitest";
import { renderToString } from "react-dom/server";
import { EvoButton } from "../button";
import type { Priority } from "../types";

describe("EvoButton SSR", () => {
  it.each<Priority>(["primary", "secondary", "tertiary", "none"])(
    "should render button with priority=%s",
    (priority) => {
      expect(
        renderToString(<EvoButton priority={priority}>Button</EvoButton>),
      ).toMatchSnapshot();
    },
  );
});
```

---

## Storybook stories — `{name}.stories.tsx`

- **One story per component** unless the component tree itself must change between variations (e.g. different sub-components, optional children). Visual and prop variations (size, alignment, disabled, open…) must be handled through `args` and `argTypes` controls — not separate stories.
- **`select` controls for optional props — do not include `undefined` in `options`.** Storybook's select control already renders a "Choose option…" placeholder for optional props. Adding `undefined` as an explicit option creates a duplicate empty entry. Only list the actual valid string values:

  ```tsx
  // ✅ correct — Storybook adds the empty/unset option automatically
  argTypes: {
    chargerIcon: {
      control: "select",
      options: ["included", "not-included"],
    },
  }

  // ❌ do NOT add undefined to options
  argTypes: {
    chargerIcon: {
      control: "select",
      options: [undefined, "included", "not-included"],
    },
  }
  ```

- Keep the ebayui-core-react Storybook category, convert its words to title case, and use the PascalCase `Evo*` component name after the slash (for example, `Buttons/EvoButton`).
- Component descriptions and import examples come from JSDoc on the component export. Do not duplicate them in `parameters.docs.description.component`.
- Describe the component behavior or API choice each story demonstrates. Keep marketplace scenarios in the rendered canvas content, not the story description. Do not narrate the JSX or begin with implementation-focused language such as “Renders” or “Demonstrates.”
- Use credible e-commerce scenarios when the component has a marketplace use case.
- Avoid placeholder copy such as “Button,” “Option,” “Heading,” “Content,” “Example,” and `Lorem ipsum`.
- Ensure visible labels, accessible names, icons, destinations, and supporting text describe one coherent scenario.
- Keep technical labels when they are necessary to explain a technical gallery or behavior.
- Do not invent product policy, delivery, warranty, or marketplace guarantees.
- Put prop descriptions in type JSDoc, not `argTypes.description`. Storybook `argTypes` should normally contain only controls, options, event actions, table metadata, and docgen fallbacks described in **API documentation**.
- Autodocs is enabled globally. Do not add a redundant `tags: ["autodocs"]` to new story metadata.
- **`subcomponents`**: If the component has sub-components (e.g. `EvoAvatarImage` alongside `EvoAvatar`), declare them in the meta using the `subcomponents` field. This causes Storybook's autodocs to render a props table for each sub-component as a separate tab.

```tsx
import type { Meta, StoryObj } from "@storybook/react-vite";
import { EvoButton } from "./button";

const meta: Meta<typeof EvoButton> = {
  title: "Buttons/EvoButton",
  component: EvoButton,
  // Include any exported sub-components so autodocs generates their prop tables:
  // subcomponents: { EvoButtonCell },
  argTypes: {
    // controls/options/table metadata only; descriptions come from type JSDoc
  },
  args: {
    // sensible defaults
  },
};

export default meta;
type Story = StoryObj<typeof EvoButton>;

export const Default: Story = {
  args: { children: "Button" },
};
```

---

## Update the app migration skill

After completing the component, update `.claude/skills/evo-app-migrate-react/`:

1. Create or update `.claude/skills/evo-app-migrate-react/components/evo-{name}.md` where `{name}` is the evo-react component directory name (for example, `evo-accordion.md`).
2. In that component file, document every prop that changed compared to `ebayui-core-react`:
   - Removed props (with reason, e.g. "handled by CSS now")
   - Renamed props (old → new)
   - Type changes
   - Behavior differences
   - New composition requirements, if the React API changed to named sub-components
3. Include concise consumer code examples:
   - Before/after diffs for renamed, removed, or type-changed props that require migration
   - TSX examples for new props or composition patterns
4. If nothing changed beyond the global renames, write: `No prop changes. Global renames from Step 2 are sufficient.`
5. Update `.claude/skills/evo-app-migrate-react/SKILL.md` **only as an index**:
   - Add a list item for `ebay-{name}` in alphabetical order under **Step 3 — Apply per-component prop changes**.
   - Link that list item to `components/evo-{name}.md`.
   - Do not inline per-component migration details in `SKILL.md`.

Keep component entries concise. App owners read these files, not component authors.

---

## Checklist before finishing

- [ ] All files use named exports (no `export default`)
- [ ] No `React.forwardRef` or `withForwardRef`
- [ ] No `FC<Props>` type annotation on components
- [ ] Return type omitted on non-overloaded components (inferred by TS)
- [ ] Skin CSS imported with `.mjs` extension
- [ ] Individual `EvoIcon*` components used (no `<EbayIcon name="..." />`)
- [ ] Optional callbacks use `?.` (no `= () => {}` defaults)
- [ ] Props cross-checked against evo-marko — missing props added, unnecessary props removed or queried
- [ ] Every exported `Evo*` component has a JSDoc description and non-empty `@summary`; the primary component also has a public-import `## Usage` example
- [ ] Every custom public prop and public object field has a JSDoc description in `types.ts`
- [ ] Every API and code identifier in JSDoc prose uses inline code formatting
- [ ] Duplicate `parameters.docs.description.component` and `argTypes.description` entries removed; only verified docgen fallbacks remain
- [ ] Production Storybook build confirms JSDoc descriptions appear in generated descriptions and prop tables
- [ ] `aria-label` prop replaced with `a11yText` if evo-marko uses it (mapped internally to `aria-label`); asked if naming is unclear
- [ ] No `React.Children`, `findComponent`, or child-scanning — asked if encountered
- [ ] `test/test.browser.tsx` uses `vitest-browser-react`
- [ ] `test/test.server.tsx` uses `renderToString` + snapshots
- [ ] `README.md` created with component name and Storybook documentation link only
- [ ] Stories in `{name}.stories.tsx` co-located with source
- [ ] Story title follows the `"Title Case Category/EvoName"` pattern
- [ ] Story export names follow the semantic naming convention and avoid redundant `WithCustomX` constructions
- [ ] Story content uses coherent, realistic examples instead of placeholder copy.
- [ ] App migration skill has a linked `components/evo-{name}.md` file and no inline component details in `SKILL.md`
- [ ] `pnpm --filter ./packages/evo-react run build` passes
- [ ] Changeset added in `.changeset/` with `patch` bump for `@evo-web/react` (`@evo-web/react` is still experimental, so all additions use `patch`). Keep the description to one short line — e.g. `Add EvoFoo component.` — no bullet points or implementation details.
