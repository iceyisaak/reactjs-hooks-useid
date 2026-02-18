# ReactJS Hooks: useID()

In the world of React, `useId()` is a built-in hook designed to generate **unique, stable IDs** that can be passed to accessibility attributes.

If you've ever struggled with manually naming IDs like `"email-field-1"`, `"email-field-2"`, and worrying about collisions, this hook is your new best friend.

---

### Why use `useId()`?

The primary goal is to link HTML elements together—specifically for **accessibility (ARIA)**.

1. **Avoids Collisions:** It ensures that even if you render the same component multiple times on one page, each instance gets a truly unique ID.
2. **Server-Side Rendering (SSR) Friendly:** Traditional `Math.random()` or simple counters can cause "hydration mismatches" (where the ID on the server doesn't match the ID on the client). `useId()` guarantees these stay in sync.

---

### Basic Syntax and Usage

You call the hook at the top level of your component and then apply the generated string to your elements.

```javascript
import { useId } from 'react';

function PasswordField() {
  const id = useId();
  
  return (
    <>
      <label htmlFor={id}>Password:</label>
      <input id={id} type="password" />
    </>
  );
}

```

### Handling Multiple IDs

You don't need to call `useId()` for every single element in a component. It’s more efficient to generate one base ID and append a suffix for related elements.

* **Email Input:** `{id}-email`
* **Email Hint:** `{id}-hint`

```javascript
function ContactForm() {
  const id = useId();
  return (
    <div>
      <label htmlFor={id + '-name'}>Name</label>
      <input id={id + '-name'} type="text" />
      
      <label htmlFor={id + '-email'}>Email</label>
      <input id={id + '-email'} type="email" />
    </div>
  );
}

```

---

### Important "Don'ts"

* **Don't use it for Keys:** `useId()` is for HTML attributes, not for React `key` props in a list. For keys, you should always use data from your objects (like a database ID).
* **Don't use it for Styling:** Using generated IDs as CSS selectors is a recipe for maintenance headaches, as the string format might change between React versions.

---

### Quick Summary

| Feature | Description |
| --- | --- |
| **Purpose** | Generating unique IDs for ARIA attributes (label `htmlFor`, `aria-describedby`). |
| **Stability** | Guaranteed to match between Server and Client. |
| **Format** | Usually looks like `:r1:`, which is valid for IDs but requires escaping if used in CSS. |
