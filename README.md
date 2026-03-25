# `@swc/plugin-formatjs` panics on small TypeScript files with nullable types

## Environment

- Next.js 16.2.1 (Turbopack)
- `@swc/plugin-formatjs@9.7.0` (also reproduces with `9.6.0`)
- `reactCompiler: false`
- Node.js 25.6.1, macOS arm64

## Reproduce

```bash
npm install
npx next build
```

## Error

```
thread '<unnamed>' panicked at swc_common-19.0.0/src/syntax_pos/hygiene.rs:425:14:
Should able to deserialize: failed to deserialize `swc_common::syntax_pos::hygiene::MutableMarkContext`

Caused by:
    Eof { name: "u32", expect: Small(1) }
```

## Minimal reproduction

`src/app/page.tsx` -- 24 lines, no react-intl imports, no formatjs API usage:

```tsx
"use client";

let config: { info: { x: string } | null } = { info: null };

export function setConfig(c: typeof config) {
  config = c;
}

function getParams() {
  const p: { x?: string } = {};
  if (config.info) {
    p.x = config.info.x;
  }
  return p;
}

function run() {
  console.log(getParams());
}

export default function Page() {
  return <div onClick={() => run()}>click</div>;
}
```

## What triggers it

The crash requires all four of these together:

1. A `let` variable with a **nullable nested object type** (`{ info: { x: string } | null }`)
2. An exported function using **`typeof`** on that variable (`c: typeof config`)
3. A function that builds an object with an **optional property type** (`{ x?: string }`) and conditionally assigns from the nullable field
4. JSX (a React component in the same file)

Removing any one of these makes the build succeed. The file doesn't use any formatjs/react-intl APIs -- the plugin crashes just from processing the TypeScript AST.

## `reactCompiler: true` lowers the threshold further

With `reactCompiler: true`, the crash threshold drops -- even 4 simple `intl.formatMessage()` calls in a single component trigger the same panic. With `reactCompiler: false`, simple `intl.formatMessage()` calls work fine (tested up to 50), but the nullable-type pattern above still crashes.
