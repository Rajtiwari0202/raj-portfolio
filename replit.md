# Personal Portfolio Application

## Overview

This is a modern full-stack web application built as a personal portfolio for Raj Tiwari, featuring a React frontend with shadcn/ui components and an Express.js backend. The application showcases projects, skills, and professional experience in a clean, responsive design with dark/light theme support.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS custom properties for theming
- **State Management**: TanStack Query for server state, React Context for theme management
- **Routing**: Wouter for lightweight client-side routing
- **Design System**: Consistent color palette with light/dark theme support using CSS variables

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Storage**: In-memory storage implementation with interface for future database integration
- **Development Server**: Vite integration for hot module replacement in development
- **API Structure**: RESTful API design with `/api` prefix routing

### Component Structure
- **Portfolio Sections**: Modular components for Hero, About, Projects, Contact, Header, and Footer
- **UI Components**: Comprehensive set of accessible UI components from shadcn/ui
- **Layout**: Single-page application with smooth scrolling navigation
- **Responsive Design**: Mobile-first approach with breakpoint-based layouts

### Development Environment
- **Build System**: Vite for frontend bundling, esbuild for backend compilation
- **Type Safety**: Full TypeScript implementation across frontend and backend
- **Development Features**: Hot reload, error overlay, and development banner integration
- **Code Organization**: Shared schema definitions between frontend and backend

## External Dependencies

### Core Framework Dependencies
- **React Ecosystem**: React 18 with React DOM, TypeScript support
- **Backend**: Express.js with middleware for JSON parsing and static file serving
- **Build Tools**: Vite for frontend, esbuild for backend bundling

### UI and Design Libraries
- **Component Library**: Complete shadcn/ui component suite built on Radix UI
- **Styling**: Tailwind CSS with PostCSS processing
- **Icons**: Lucide React icon library
- **Utilities**: clsx and tailwind-merge for conditional styling

### Database and ORM (Configured but Not Implemented)
- **ORM**: Drizzle ORM with PostgreSQL dialect configuration
- **Database Provider**: Neon Database serverless driver
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Validation**: Zod for runtime type validation with drizzle-zod integration

### State Management and Data Fetching
- **Server State**: TanStack Query for caching and synchronization
- **Form Handling**: React Hook Form with Hookform resolvers
- **Date Utilities**: date-fns for date manipulation and formatting

### Development and Replit Integration
- **Replit Features**: Development banner, runtime error modal, and cartographer plugin
- **Session Management**: connect-pg-simple for PostgreSQL session storage (configured)
- **Development Tools**: Runtime error overlay and development server integration