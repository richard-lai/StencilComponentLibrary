# Components.Core

An atomic design component library built with [StencilJS](https://stenciljs.com/), providing framework-agnostic web components with React wrapper support.

## Tech Stack

- **StencilJS v4** — Web component compiler
- **Storybook v10** — Component documentation and visual testing
- **TypeScript v5** — Type safety
- **Vitest** — Unit testing

## Project Structure

```
src/
├── components/
│   ├── atoms/          # Smallest building blocks (button, input, icon)
│   ├── molecules/      # Combinations of atoms
│   ├── organisms/      # Complex UI sections
│   ├── templates/      # Page layouts
│   └── pages/          # Full pages
├── global/
│   └── global.css      # Design tokens (CSS custom properties)
└── utils/
```

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm start

# Run Storybook
npm run storybook
```

## Scripts

| Command               | Description                              |
| --------------------- | ---------------------------------------- |
| `npm run build`       | Production build                         |
| `npm start`           | Dev server with watch mode               |
| `npm test`            | Run unit tests                           |
| `npm run test:watch`  | Run tests in watch mode                  |
| `npm run storybook`   | Start Storybook on port 6006             |
| `npm run build-storybook` | Build static Storybook site          |
| `npm run generate`    | Scaffold a new component                 |

## Using Components

### HTML / Vanilla JS

```html
<script type="module" src="node_modules/components-core/dist/components-core/components-core.esm.js"></script>

<cc-button variant="primary" size="md">Click me</cc-button>
```

### React

```tsx
import { CcButton } from 'components-core/react';

function App() {
  return <CcButton variant="primary" onButtonClick={() => console.log('clicked')}>Click me</CcButton>;
}
```

## Design Tokens

All design tokens are defined as CSS custom properties in `src/global/global.css`. Components reference these tokens for consistent theming. Override them at the `:root` level to customise the entire library.

## Components

### Atoms

- **`<cc-button>`** — Button with variants (primary, secondary, ghost), sizes (sm, md, lg), loading state, and disabled state.

## License

MIT
