# Invoice Management Application

A modern, responsive invoice management system built with **Next.js 15**, **TypeScript**, and **Tailwind CSS**. This application allows users to manage invoices, track payments, and filter records with a focus on clean UI/UX and performant state management.

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) & [Tailwind Merge](https://github.com/dcastil/tailwind-merge)
- **State Management:** [Zustand](https://github.com/pmndrs/zustand)
- **Forms & Validation:** [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/)
- **UI Components:** Built on [Radix UI](https://www.radix-ui.com/) primitives (Headless UI)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Runtime/Package Manager:** [Bun](https://bun.sh/) (compatible with Node/NPM)

## Key Features

- **CRUD Operations:** Create, Read, Update, and Delete invoices seamlessly.
- **State Management:** Centralized store using Zustand for predictable data flow.
- **Responsive Design:** Mobile-first approach ensuring usability across all device sizes.
- **Dynamic Filtering:** Filter invoices by status (Draft, Pending, Paid).
- **Theming:** Dark/Light mode support (system preference respected).
- **Form Validation:** Robust form handling with Zod schemas.

## Installation & Setup

This project uses **npm** as the package manager.

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd invoice-app-ecvdiv
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    # or
    bun install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    # or
    bun dev
    ```

4.  **Open the application:**
    Visit [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure
```md
src/
├── app/
│   # Next.js App Router pages and layouts
├── components/
│   ├── modules/
│   │   # Feature-specific business logic components
│   ├── pages/
│   │   # Page-level composition components
│   └── ui/
│       # Reusable UI atoms (Buttons, Inputs, etc.)
├── store/
│   # Global state management (Zustand)
├── types/
│   # TypeScript type definitions
├── lib/
│   # Utility functions (cn, formatters, helpers)
└── styles/
# Global styles & Tailwind configuration

```

## Best Practices Implemented

- **Strict Typing:** Comprehensive TypeScript usage to prevent runtime errors.
- **Component Composition:** separating layout concerns from logic for better maintainability.
- **Atomic Design Principles:** modular UI components that can be reused across the app.
- **Performance:** utilizing Next.js server components where applicable and optimizing client-side state updates.

## 📝 License

This project is licensed under the MIT License.
