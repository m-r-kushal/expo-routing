# Teaching Page Navigation with Expo Router

A minimal project demonstrating file-based routing and navigation with Expo Router.

## Setup

```bash
npm install
npx expo start
```

## Project Structure

```
app/
├── _layout.tsx    → Root layout (Stack navigator)
├── index.tsx      → Home screen (/)
├── page2.tsx      → Second screen (/page2)
└── page3.tsx      → Third screen (/page3)
```

**Bonus:** `app-example/` folder contains advanced examples (tabs, modals).

---

## Core Concepts

### 1. File-Based Routing
Each file in `app/` automatically becomes a route:
- `app/index.tsx` → `/`
- `app/page2.tsx` → `/page2`
- `app/settings/index.tsx` → `/settings`

### 2. Layouts
`_layout.tsx` wraps child screens and configures navigation (Stack, Tabs, etc.).

### 3. Navigation Methods

**Declarative (Link component):**
```tsx
import { Link } from 'expo-router';

<Link href="/page2">Go to Page 2</Link>
```

**Imperative (useRouter hook):**
```tsx
import { useRouter } from 'expo-router';

const router = useRouter();
router.push('/page2');      // Navigate forward
router.replace('/page3');   // Replace current screen
router.back();              // Go back
```

---

## Passing Parameters

### Query/Search Params (Used in This Project)

**Send params:**
```tsx
import { useRouter } from 'expo-router';

const router = useRouter();
router.replace(`/?from=page3&time=${new Date().toTimeString()}`);

// Or with Link:
<Link href="/?from=page2&ref=link">Go home with params</Link>
```

**Receive params:**
```tsx
import { useLocalSearchParams } from 'expo-router';

const params = useLocalSearchParams();
// Access: params.from, params.time
```

✅ **When to use:** Small data like filters, timestamps, or tracking info.

### Alternative Approaches

**1. Dynamic Route Segments (Path Params)**
```tsx
// File: app/product/[id].tsx → URL: /product/123

import { useLocalSearchParams } from 'expo-router';

export default function Product() {
  const { id } = useLocalSearchParams();
  return <Text>Product ID: {id}</Text>;
}

// Navigate: <Link href="/product/123">View Product</Link>
```
✅ **When to use:** Resource IDs or hierarchical paths.

**2. Global State (Context/Zustand/Redux)**  
✅ **When to use:** Complex objects or shared state across many screens.

**3. Modal + Callbacks**  
✅ **When to use:** Ephemeral flows (e.g., picking an item and returning result).

**⚠️ Security Note:** Always use `encodeURIComponent()` for user input in URLs. Never pass secrets in query params.

---

## Example Lesson Flow (30-45 min)

1. **5 min** — Overview of file-based routing
2. **10 min** — Explain `app/_layout.tsx` and Stack configuration
3. **10 min** — Live demo: Add a `Link` in `index.tsx` → test in simulator
4. **10 min** — Show `useRouter()` for programmatic navigation
5. **5-10 min** — (Optional) Nested layouts or modals

---

## Student Exercises

- Add a new page `app/about.tsx` and link to it from home
- Use `router.replace()` instead of `push()` — observe back button behavior
- Create `app/dashboard/` with its own `_layout.tsx` and two child pages

---

## Resources

- [Expo Router Docs](https://expo.github.io/router/docs)
- [Expo Docs](https://docs.expo.dev)

