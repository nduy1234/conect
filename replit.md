# Connect - Startup Networking Mobile App

## Overview

Connect is a mobile-first startup networking platform designed to help entrepreneurs connect, collaborate, and grow their ventures. The application combines professional networking features inspired by LinkedIn with social engagement mechanics similar to Instagram, wrapped in a modern, polished UI aesthetic.

The platform enables users to:
- Create and discover startup profiles
- Network with fellow entrepreneurs
- Access curated resources and learning materials
- Engage in real-time messaging
- Manage professional profiles with multimedia content

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- **React 18** with TypeScript for type-safe component development
- **Vite** as the build tool and development server, providing fast hot module replacement
- **Wouter** for lightweight client-side routing (replacing React Router)
- **TanStack Query (React Query)** for server state management, caching, and data synchronization

**UI Component System**
- **Shadcn/ui** component library built on Radix UI primitives
- **Tailwind CSS** for utility-first styling with custom design tokens
- **CVA (Class Variance Authority)** for managing component variant styles
- **Mobile-first responsive design** optimized for touch interactions

**Design System**
- Custom color palette supporting dark/light modes with glassmorphism effects
- Typography system using Inter (body), Plus Jakarta Sans (headings), and JetBrains Mono (code)
- Comprehensive HSL-based theming system defined in CSS variables
- Gradient backgrounds and elevation effects for visual depth

**State Management**
- React hooks for local component state
- TanStack Query for server state and API data caching
- No global state management library (Redux, Zustand) - relying on React Query for shared state

### Backend Architecture

**Server Framework**
- **Express.js** running on Node.js with TypeScript
- **ESM modules** (type: "module" in package.json)
- Custom middleware for request logging and error handling
- Session-based authentication using express-session (via connect-pg-simple)

**API Design**
- RESTful API endpoints following resource-based URL patterns
- JSON request/response format
- Standard HTTP methods (GET, POST, PATCH, DELETE)
- Error responses with appropriate status codes

**Development vs Production**
- Development: Vite dev server with HMR middleware integrated into Express
- Production: Static file serving from compiled Vite build output

### Data Storage

**Database**
- **PostgreSQL** via Neon serverless driver (@neondatabase/serverless)
- **Drizzle ORM** for type-safe database queries and schema management
- Schema-first approach with migrations stored in `/migrations` directory

**Schema Design**
Key tables include:
- `users` - User profiles with authentication, preferences, and multimedia fields
- `startups` - Startup discovery profiles with metadata (industry, stage, funding)
- `conversations` - One-to-one messaging threads between users
- `messages` - Individual messages within conversations with read status
- `resources` - Curated content for learning (guides, articles, videos, tools)
- `notifications` - User notification system
- `favorites` - User-to-user favoriting/connection system

**Data Relationships**
- Users own startups (one-to-many)
- Users participate in conversations (many-to-many via conversation participants)
- Messages belong to conversations and users
- Resources are categorized and tracked by type

### Authentication & Authorization

**Authentication Strategy**
- Email/password authentication with password hashing
- Social authentication support (Google, Apple) via OAuth providers
- Session-based authentication using PostgreSQL session store
- No JWT tokens - relying on secure HTTP-only session cookies

**Privacy Controls**
- Profile visibility settings (public/private)
- Messaging privacy (anyone/favorites only)
- Granular notification preferences

### External Dependencies

**Third-Party UI Libraries**
- **Radix UI** - Headless accessible component primitives (accordion, dialog, dropdown, etc.)
- **Embla Carousel** - Touch-enabled carousel component
- **Lucide React** - Icon library
- **React Hook Form** with Zod resolvers for form validation
- **date-fns** for date formatting and manipulation
- **cmdk** for command palette/search interfaces

**Development Tools**
- **Drizzle Kit** for database migrations and schema management
- **ESBuild** for production server bundling
- **TSX** for TypeScript execution in development
- **Replit plugins** for dev tooling (@replit/vite-plugin-*)

**Database & Infrastructure**
- **Neon Serverless PostgreSQL** - Cloud-hosted PostgreSQL with connection pooling
- Environment-based configuration via `DATABASE_URL`

**Mobile Capabilities** (Optional/Prepared)
- **Capacitor** configuration present for potential native mobile app compilation
- iOS and Android build configurations in attached assets
- PWA-ready with mobile-optimized meta tags and viewport settings

### Project Structure

```
/client          - Frontend React application
  /src
    /components  - React components (screens, UI elements)
    /hooks       - Custom React hooks
    /lib         - Utility functions and clients
    /pages       - Route-level page components
/server          - Backend Express application
  index.ts       - Server entry point
  routes.ts      - API route definitions
  storage.ts     - Data access layer abstraction
  vite.ts        - Vite dev server integration
/shared          - Code shared between client and server
  schema.ts      - Drizzle database schema and types
/migrations      - Database migration files
```

### Build & Deployment

**Development Workflow**
- `npm run dev` - Starts Express server with Vite HMR middleware
- `npm run db:push` - Pushes schema changes to database without migrations
- Hot reloading for both client and server code

**Production Build**
- `npm run build` - Compiles frontend with Vite, bundles backend with ESBuild
- Frontend output: `/dist/public`
- Backend output: `/dist/index.js`
- `npm start` - Runs production build

**Environment Requirements**
- Node.js with ESM support
- PostgreSQL database (via DATABASE_URL environment variable)
- TypeScript compilation disabled in production (uses TSX/ESBuild)