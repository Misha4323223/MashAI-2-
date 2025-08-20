# Team Chat Application with AI Integration

## Overview

This is a real-time team chat application built with React and Express that integrates with the Qwen 3 MoE AI assistant. The application provides a modern messaging interface where team members can communicate with each other and interact with an AI assistant for help and automation.

## User Preferences

Preferred communication style: Simple, everyday language (Russian).

## System Architecture

### Frontend Architecture
- **React with TypeScript**: Modern React application using functional components and hooks
- **Vite Build System**: Fast development server and optimized production builds
- **Wouter Routing**: Lightweight client-side routing solution
- **TanStack Query**: Server state management for data fetching and caching
- **shadcn/ui Components**: Pre-built, accessible UI components with Radix UI primitives
- **Tailwind CSS**: Utility-first CSS framework for responsive design

### Backend Architecture
- **Express.js Server**: RESTful API with middleware for logging and error handling
- **WebSocket Support**: Real-time communication using WebSocket connections for live messaging
- **In-Memory Storage**: MemStorage implementation for user and message data (designed to be replaceable with database)
- **Modular Route System**: Organized API endpoints for users and messages

### Database Design
- **Drizzle ORM**: Type-safe database toolkit configured for PostgreSQL
- **Schema Design**: Well-defined tables for users and messages with proper relationships
- **Migration Support**: Database schema versioning through Drizzle migrations

### Real-Time Communication
- **WebSocket Integration**: Bidirectional communication between client and server
- **Connection Management**: Automatic reconnection with exponential backoff
- **User Presence**: Online/offline status tracking for team members

### UI/UX Architecture
- **Component-Based Design**: Reusable chat components (Sidebar, MessageList, MessageInput)
- **Responsive Layout**: Mobile-first design with collapsible sidebar
- **Accessibility**: ARIA labels and keyboard navigation support
- **Theme System**: CSS custom properties for consistent styling

### State Management
- **React Query**: Server state caching and synchronization
- **Local React State**: Component-level state for UI interactions
- **WebSocket State**: Real-time message updates through WebSocket events

## External Dependencies

### Core Technologies
- **Neon Database**: Serverless PostgreSQL database provider
- **Qwen 3 MoE AI API**: Large language model integration for AI assistant features

### UI Libraries
- **Radix UI**: Unstyled, accessible components for complex UI patterns
- **Lucide React**: Modern icon library with consistent design
- **Embla Carousel**: Touch-friendly carousel component

### Development Tools
- **ESBuild**: Fast JavaScript bundler for production builds
- **TypeScript**: Static type checking and enhanced developer experience
- **PostCSS**: CSS processing with Tailwind CSS integration

### Runtime Libraries
- **React Hook Form**: Form validation and management
- **Date-fns**: Modern date utility library
- **Zod**: Runtime type validation for API schemas
- **Class Variance Authority**: Utility for creating component variants

### WebSocket & Networking
- **WebSocket (ws)**: Server-side WebSocket implementation
- **Connect-pg-simple**: PostgreSQL session store for Express