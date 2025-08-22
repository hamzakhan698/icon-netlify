# IconCraft AI

## Overview

IconCraft AI is a full-stack web application that generates professional icons using artificial intelligence. The application allows users to input conceptual ideas and transforms them into high-quality, vector-style icons through a two-step AI pipeline: OpenAI GPT-4 refines user concepts into detailed prompts, which are then used by Recraft AI to generate the actual icons.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Components**: Built with shadcn/ui component library using Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming and brand colors
- **State Management**: TanStack Query (React Query) for server state management and API caching
- **Routing**: Wouter for lightweight client-side routing
- **Forms**: React Hook Form with Zod validation through @hookform/resolvers

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful endpoints for icon generation and retrieval
- **Error Handling**: Centralized error handling middleware with structured error responses
- **Request Logging**: Custom middleware for API request/response logging with performance metrics

### Data Storage Solutions
- **Database**: PostgreSQL using Neon serverless database
- **ORM**: Drizzle ORM for type-safe database operations
- **Schema Management**: Drizzle Kit for migrations and schema synchronization
- **In-Memory Fallback**: MemStorage class provides in-memory storage for development/testing scenarios
- **Data Models**: Users and Icons tables with UUID primary keys and timestamp tracking

### Authentication and Authorization
- **Current State**: Basic user schema defined but authentication not fully implemented
- **Planned**: User authentication system with username/password storage
- **Session Management**: connect-pg-simple configured for PostgreSQL session storage

### External Service Integrations

#### OpenAI Integration
- **Purpose**: Refines user-provided concepts into detailed, professional icon prompts
- **Model**: GPT-4o for concept refinement
- **Prompt Engineering**: Specialized system prompt for transforming ideas into icon-ready descriptions
- **Error Handling**: Graceful fallback to original concept if AI refinement fails

#### Recraft AI Integration  
- **Purpose**: Generates high-quality icons from refined prompts
- **API**: Recraft's image generation API with digital illustration style
- **Output**: 1024x1024 PNG images optimized for professional use
- **Configuration**: Configurable through environment variables

#### Development Tools
- **Replit Integration**: Custom Vite plugins for runtime error overlay and cartographer
- **Development Server**: Hot module replacement with custom logging
- **Build Process**: Separate client (Vite) and server (esbuild) build pipelines

### Key Design Decisions

#### AI Pipeline Architecture
**Problem**: Converting user concepts into professional icons requires both content refinement and visual generation
**Solution**: Two-stage AI pipeline with OpenAI for prompt refinement followed by Recraft for image generation
**Benefits**: Higher quality outputs, better prompt engineering control, separation of concerns

#### Database Strategy
**Problem**: Need for both development flexibility and production reliability
**Solution**: Dual storage implementation with in-memory fallback and PostgreSQL production database
**Benefits**: Faster development iteration, production-ready scalability, type safety through Drizzle ORM

#### Frontend State Management
**Problem**: Managing server state, caching, and API interactions efficiently
**Solution**: TanStack Query for server state with custom query functions and error handling
**Benefits**: Automatic caching, optimistic updates, built-in loading states, error boundaries

#### Component Architecture
**Problem**: Consistent UI design system with flexibility for customization
**Solution**: shadcn/ui components built on Radix UI primitives with Tailwind CSS
**Benefits**: Accessibility compliance, consistent design language, easy customization, tree-shaking optimization