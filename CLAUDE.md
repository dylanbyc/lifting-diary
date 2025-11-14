# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## ⚠️ CRITICAL: Documentation-First Development

**BEFORE GENERATING ANY CODE, YOU MUST ALWAYS:**

1. **Check the `/docs` directory** for relevant coding standards and guidelines
2. **Read and understand** the applicable documentation file(s)
3. **Strictly adhere** to all standards defined in the documentation
4. **Never deviate** from documented standards without explicit permission

### Available Documentation

- **`/docs/ui.md`** - UI component standards (shadcn/ui only), date formatting (date-fns), styling guidelines
- **`/docs/data-fetching.md`** - Data fetching standards (Server Components only), database query guidelines (Drizzle ORM), security requirements

**If you generate code that violates documented standards, it WILL be rejected.**

## Project Overview

Lifting Diary is a Next.js 16 application built with React 19, TypeScript, and Tailwind CSS 4. This is a fresh project bootstrapped with `create-next-app`.

## Development Commands

### Running the Development Server
```bash
npm run dev
```
Starts the Next.js development server at http://localhost:3000. The app uses hot reloading - changes to files will automatically update in the browser.

### Building for Production
```bash
npm run build
```
Creates an optimized production build in the `.next` directory.

### Starting Production Server
```bash
npm start
```
Runs the production build (requires `npm run build` first).

### Linting
```bash
npm run lint
```
Runs ESLint to check code quality and adherence to Next.js best practices.

## Architecture

### Tech Stack
- **Framework**: Next.js 16.0.1 (App Router)
- **React**: 19.2.0
- **TypeScript**: 5.x with strict mode enabled
- **Styling**: Tailwind CSS 4 (PostCSS-based)
- **Linting**: ESLint with Next.js configuration

### Project Structure
- `app/` - Next.js App Router directory containing routes and layouts
  - `layout.tsx` - Root layout with Geist font configuration
  - `page.tsx` - Home page component
  - `globals.css` - Global styles and Tailwind directives
- `public/` - Static assets served from root path
- Path alias `@/*` maps to project root for imports

### Key Configuration Files
- `tsconfig.json` - TypeScript configured with strict mode, ES2017 target, and Next.js plugin
- `next.config.ts` - Next.js configuration (currently minimal)
- `eslint.config.mjs` - ESLint using Next.js core-web-vitals and TypeScript configs
- `postcss.config.mjs` - PostCSS configuration for Tailwind CSS 4
- `tailwind.config.ts` - Tailwind CSS configuration (if present)

### Fonts
The project uses Geist font family (sans and mono variants) loaded via `next/font/google` with CSS variables:
- `--font-geist-sans`
- `--font-geist-mono`

### Styling Approach
- Tailwind CSS utility classes with dark mode support
- Global styles in `app/globals.css`
- CSS variables for theming
