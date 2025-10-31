# Full-Stack Boilerplate

A modern full-stack application boilerplate with separate backend and frontend that can be used as independent repositories.

## 🏗️ Architecture

This boilerplate is designed to be cloned and split into separate repositories for each new project:

- **Backend**: Elysia.js API with Bun runtime
- **Frontend**: TanStack Start with React

Each subfolder can become its own git repository when starting a new project.

## 📦 Stack

### Backend
- **Runtime**: [Bun](https://bun.sh/)
- **Framework**: [Elysia.js](https://elysiajs.com/)
- **Database**: PostgreSQL with [Drizzle ORM](https://orm.drizzle.team/)
- **Auth**: [Better Auth](https://www.better-auth.com/) with Stripe integration
- **Email**: [Resend](https://resend.com/) with React Email templates
- **AI**: AI SDK with Azure/OpenAI support
- **API Docs**: OpenAPI/Swagger
- **Monitoring**: Sentry

### Frontend
- **Framework**: [TanStack Start](https://tanstack.com/start) with React 19
- **Routing**: [TanStack Router](https://tanstack.com/router) (file-based)
- **Data Fetching**: [TanStack Query](https://tanstack.com/query)
- **Forms**: [TanStack Form](https://tanstack.com/form) with Zod
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) v4
- **UI Components**: [Shadcn/ui](https://ui.shadcn.com/) + Radix UI
- **AI Components**: AI SDK React elements
- **Linting/Formatting**: [Biome](https://biomejs.dev/)
- **Testing**: [Vitest](https://vitest.dev/)
- **Animations**: Motion + tw-animate-css
- **Dev Tools**: TanStack Query & Router Devtools

## 🚀 Getting Started

### Prerequisites
- [Bun](https://bun.sh/) installed on your machine

### Quick Start

1. **Clone this boilerplate**
   ```bash
   git clone <your-boilerplate-repo-url>
   cd boilerplate
   ```

2. **Setup Backend**
   ```bash
   cd backend
   bun install
   cp .env.example .env
   # Configure your .env file
   bun run dev
   ```
   Backend runs on `http://localhost:8000`

3. **Setup Frontend** (in a new terminal)
   ```bash
   cd frontend
   bun install
   bun run dev
   ```
   Frontend runs on `http://localhost:3000`

## 🔧 Development

### Backend Commands
```bash
bun run dev        # Start development server with hot reload
bun run email      # Preview email templates
```

### Frontend Commands
```bash
bun run dev        # Start development server
bun run build      # Build for production
bun run serve      # Preview production build
bun run test       # Run tests
bun run lint       # Lint code
bun run format     # Format code
bun run check      # Check formatting and linting
```

## 📝 Environment Variables

### Backend (.env)
Create a `.env` file based on `.env.example`:
- Database connection
- Better Auth credentials
- Resend API key
- OpenAI/Azure API keys
- Stripe keys (if using payments)
- Sentry DSN

### Frontend
Environment variables should be prefixed with `VITE_` to be exposed to the browser.

## 🎯 Using This Boilerplate for New Projects

When starting a new project:

1. **Copy the boilerplate**
   ```bash
   cp -r boilerplate my-new-project
   cd my-new-project
   ```

2. **Remove the root git**
   ```bash
   rm -rf .git
   ```

3. **Initialize separate repositories**
   ```bash
   # Backend repo
   cd backend
   git init
   git remote add origin <backend-repo-url>
   
   # Frontend repo
   cd ../frontend
   git init
   git remote add origin <frontend-repo-url>
   ```

4. **Customize and commit**
   - Update package names in `package.json`
   - Configure your environment variables
   - Commit and push to your new repositories

## 🗄️ Database

The backend uses Drizzle ORM with PostgreSQL. To work with the database:

```bash
cd backend
bun run drizzle-kit generate  # Generate migrations
bun run drizzle-kit migrate   # Run migrations
bun run drizzle-kit studio    # Open Drizzle Studio
```

## 🎨 Adding UI Components

This project uses Shadcn/ui components:

```bash
cd frontend
bunx --bun shadcn@latest add button
bunx --bun shadcn@latest add dialog
# etc.
```

## 📚 Documentation

- [Backend README](./backend/README.md)
- [Frontend README](./frontend/README.md)
- [Elysia.js Docs](https://elysiajs.com/)
- [TanStack Docs](https://tanstack.com/)
- [Better Auth Docs](https://www.better-auth.com/)

## 🧪 Testing

Frontend tests use Vitest and React Testing Library:

```bash
cd frontend
bun run test
```

## 📦 Production Build

### Backend
```bash
cd backend
bun build src/index.ts --outdir ./dist
```

### Frontend
```bash
cd frontend
bun run build
```

## 🤝 Contributing

This is a boilerplate template. Fork it and customize it to your needs!

## 📄 License

MIT
