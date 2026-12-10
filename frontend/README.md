# Vectova Frontend

Frontend web application for **Vectova** — Technology and Digital Growth Agency (*Build Smarter. Scale Faster.*).

## Technology Stack

- **Framework**: Next.js (App Router)
- **Language**: JavaScript (ESModules, `.js` application files)
- **UI Library**: React
- **Styling**: Tailwind CSS v4 (with official Vectova light palette)
- **HTTP Client**: Axios
- **Linting**: ESLint

## Getting Started

### 1. Installation

Install dependencies using `npm`:

```bash
npm install
```

### 2. Environment Configuration

Copy the example environment file:

```bash
cp .env.example .env.local
```

Available variables:

- `NEXT_PUBLIC_API_BASE_URL`: Base URL for the backend API (Default fallback: `http://localhost:8000/api`).
  > **Note**: Variables prefixed with `NEXT_PUBLIC_` are exposed to client-side browser code. Never place secret keys or sensitive credentials here.

### 3. Running Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Available Scripts

- `npm run dev`: Starts the Next.js development server.
- `npm run build`: Compiles and produces the optimized production build.
- `npm run start`: Starts the Next.js production server.
- `npm run lint`: Runs ESLint checks across the codebase.

## Project Structure & Responsibilities

```text
frontend/
├── public/                # Static public assets
│   ├── images/            # Image assets
│   └── icons/             # Icon files
├── src/
│   ├── app/               # App Router pages, layout, and global styles
│   │   ├── layout.js      # Root layout with Header, Footer, and metadata
│   │   ├── page.js        # Minimal homepage (Hello World & Welcome)
│   │   ├── globals.css    # Global stylesheet and Tailwind theme variables
│   │   ├── not-found.js   # 404 page with Vectova styling
│   │   └── services/
│   │       └── page.js    # Services placeholder page
│   ├── components/        # Shared and section components
│   │   ├── Header.js      # Site header and navigation links
│   │   ├── Footer.js      # Site footer and copyright
│   │   └── home/          # Homepage section components
│   │       ├── Hero.js        # Hero with headline & abstract AI visual
│   │       ├── Outcomes.js    # 3 business outcome cards
│   │       ├── Services.js    # 6-service capabilities grid
│   │       ├── Process.js     # 4-step engineering methodology
│   │       ├── WhyUs.js       # Core trust and engineering principles
│   │       └── ContactCta.js  # Final CTA & consultation inquiry card
│   ├── constants/
│   │   └── site.js        # Site configuration, tagline, and navigation
│   ├── lib/
│   │   └── axios.js       # Configured Axios client instance
│   ├── services/
│   │   └── api.js         # Centralized API service entrypoint
│   └── utils/
│       └── index.js       # Reusable pure utility functions (e.g. cn)
├── .env.example           # Documented environment variable template
├── .gitignore             # Git ignore patterns
├── jsconfig.json          # JavaScript path aliases (@/* -> ./src/*)
├── next.config.mjs        # Next.js configuration
├── package.json           # Dependencies and scripts
└── README.md              # Project documentation
```
