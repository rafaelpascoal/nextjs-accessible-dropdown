# An **accessible and reusable Dropdown Menu** built with [shadcn/ui](https://ui.shadcn.com/) and Radix, featuring proper accessibility support and end-to-end testing with Playwright.

---

## 🚀 Tech Stack

- **Framework:** Next.js (App Router)
- **UI:** shadcn/ui + Radix
- **Styling:** Tailwind CSS
- **Testing:** Playwright (E2E tests)

---

## 🛠 Installation

1. Clone the repository

```bash
git clone https://github.com/rafaelpascoal/nextjs-accessible-dropdown.git
cd nextjs-accessible-dropdown
```

## Install dependencies

```bash
pnpm install
# or npm install / yarn install
```
---

## Install shadcn/ui

```bash
npx shadcn-ui init
```

---

- Choose a theme (e.g., neutral, gray, zinc, stone, slate).
- Confirm creation of the components/ui folder.

---

## Add required components

```bash
npx shadcn-ui add button dropdown-menu
```

---

## Run the development server

```bash
pnpm dev
```

--- 

✨ Features
- ♿ Fully accessible dropdown menu with keyboard navigation
- ⌨️ Handles ESC key and focus management
- 🖱 Click outside support via Radix primitives
- 🔄 Reusable and composable architecture
- 🧪 E2E tests covering navigation and behavior
- ⚡ Built with modern Next.js App Router

---

♿ Accessibility Features

This component follows accessibility best practices using Radix UI:

- Focus management
- ESC key handling
- ARIA attributes automatically managed by Radix
- Keyboard navigation support

📦 Usage

```typescript
'use client'

import AccessibleDropdown from "@/components/AccessibleDropdown"

export default function Page() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <AccessibleDropdown />
    </div>
  )
}
```

---

🧪 Running Tests

```bash
pnpm test:e2e
```

---

📸 Preview

- 🔗 Live Demo: https://nextjs-accessible-dropdown.vercel.app

---

🚀 Deployment

- Optimized for deployment on Vercel.
- Connect your GitHub repository and deploy with one click.

---

📋 Project Checklist

### Setup & Base

✅ Initialize Next.js project (App Router)
✅ Configure Git repository and GitHub remote
✅ Install Tailwind CSS
✅ Install shadcn/ui + Radix
✅ Implement reusable Dropdown Menu
✅ Update page.tsx to use the component
✅ Update README with usage

### Features

✅ Accessible Dropdown Menu with multiple links
✅ BackButton navigation for subpages

### Documentation

✅ README updated with usage examples
✅ Add installation instructions for shadcn/ui
✅ Accessibility details included

### Testing

✅ Configure Playwright
✅ E2E tests for Dropdown navigation

### Deployment

✅ Deploy to Vercel with live demo link

📂 Project Structure

```bash
src/
 ├─ app/              # Next.js App Router structure
 ├─ components/       # Reusable UI components
 │   ├─ ui/           # shadcn/ui components (button, dropdown-menu)
 │   ├─ AccessibleDropdown.tsx
 │   └─ BackButton.tsx
 ├─ tests/            # Playwright E2E tests
 ```