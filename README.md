# sjaakies.nl

Personal website built with Nuxt 4.

## Tech Stack

- **Framework**: Nuxt 4.2.0
- **UI Library**: Vue 3.5 with Composition API
- **Package Manager**: pnpm
- **Code Quality**: ESLint with @nuxt/eslint
- **Modules**:
  - `@nuxt/fonts` - Font optimization
  - `@nuxt/image` - Image optimization
  - `@nuxt/eslint` - Linting configuration

## Project Structure

```
/
├── app/
│   ├── app.vue           # Root application component
│   ├── components/       # Vue components
│   ├── composables/      # Composable functions
│   ├── layouts/          # Layout components
│   ├── pages/            # File-based routing
│   └── assets/           # Styles, images
├── public/               # Static files
├── nuxt.config.ts        # Nuxt configuration
└── tsconfig.json         # TypeScript configuration
```

## Development

### Prerequisites

- Node.js 18+ or 20+
- pnpm (recommended)

### Setup

Install dependencies:

```bash
pnpm install
```

### Development Server

Start the development server on `http://localhost:3000`:

```bash
pnpm dev
```

### Build

Build the application for production:

```bash
pnpm build
```

Preview production build locally:

```bash
pnpm preview
```

Generate static site:

```bash
pnpm generate
```

## Coding Conventions

### Vue/Nuxt
- Use **Composition API** with `<script setup>` syntax
- TypeScript for all new components and composables
- Follow ESLint rules defined in `eslint.config.mjs`

### File Organization
- Components: `app/components/` with PascalCase naming
- Composables: `app/composables/` with `use` prefix (e.g., `useCounter.ts`)
- Pages: `app/pages/` for automatic routing
- Layouts: `app/layouts/` for shared page layouts

### TypeScript
- Strict mode enabled
- Prefer explicit types over `any`
- Use Vue 3 type helpers (`Ref`, `ComputedRef`, etc.)

## Resources

- [Nuxt 3 Documentation](https://nuxt.com/docs)
- [Vue 3 Documentation](https://vuejs.org/)
- [Nuxt Modules](https://nuxt.com/modules)

## Notes for AI Assistants

- This project uses **pnpm** as the package manager
- Always use Composition API with `<script setup lang="ts">`
- Use Nuxt auto-imports (no need to manually import `ref`, `computed`, etc.)
- Use Nuxt Image for images: `<NuxtImg>` or `<NuxtPicture>`
- Use Nuxt Link for navigation: `<NuxtLink to="/">`
- **IMPORTANT**: Never include AI agent references (like Claude, GPT, etc.) in commit messages or code comments
