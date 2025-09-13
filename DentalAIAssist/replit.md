# Dental AI Receptionist Dashboard

## Overview

This is a comprehensive dental practice management dashboard built as a full-stack web application. The system provides functionality for managing patients, doctors, appointments, and complaints in a dental office setting. It features a modern React frontend with shadcn/ui components and an Express.js backend with PostgreSQL database integration via Drizzle ORM.

The application is designed to work alongside an AI chatbot for patient interactions and includes integration capabilities with Google Sheets for data synchronization and external communication services like WhatsApp and email.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Library**: shadcn/ui components built on Radix UI primitives with Tailwind CSS for styling
- **State Management**: TanStack React Query for server state management, React Context for authentication and theme management
- **Routing**: Wouter for lightweight client-side routing
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **Styling**: Tailwind CSS with custom CSS variables for theming, supporting both light and dark modes

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Database ORM**: Drizzle ORM for type-safe database operations
- **API Design**: RESTful API with JSON responses and proper HTTP status codes
- **Development**: Hot reloading with Vite middleware integration in development mode
- **Build Process**: ESBuild for server bundling, Vite for client bundling

### Database Schema
- **Database**: PostgreSQL with connection via Neon serverless
- **Tables**: 
  - `users` - Authentication and role management (admin, doctor, receptionist)
  - `doctors` - Doctor profiles with specializations
  - `patients` - Patient information and contact details
  - `appointments` - Appointment scheduling with status tracking
  - `complaints` - Patient complaints with priority and status management
- **Relationships**: Proper foreign key relationships between entities
- **Types**: Custom enum types for roles, appointment status, and complaint status

### Authentication & Authorization
- **Authentication**: Simple JWT-based authentication (currently mocked for development)
- **Session Management**: Local storage for client-side session persistence
- **Role-based Access**: Three user roles with different permission levels
- **Protected Routes**: Route-level protection with automatic redirects

### Data Management
- **Query Management**: Centralized API client with React Query for caching and synchronization
- **Form Validation**: Zod schemas shared between client and server for consistent validation
- **Real-time Updates**: Query invalidation patterns for immediate UI updates after mutations
- **Error Handling**: Comprehensive error handling with user-friendly toast notifications

## External Dependencies

### Database & Infrastructure
- **Neon Database**: Serverless PostgreSQL hosting
- **Drizzle Kit**: Database migration and schema management

### UI & Styling
- **Radix UI**: Headless UI components for accessibility and functionality
- **Tailwind CSS**: Utility-first CSS framework with custom design system
- **Lucide React**: Icon library for consistent iconography

### Form & Validation
- **React Hook Form**: Form state management with performance optimization
- **Zod**: Runtime type validation and schema definition
- **Hookform Resolvers**: Integration between React Hook Form and Zod

### Development & Build Tools
- **Vite**: Fast build tool with HMR support
- **TypeScript**: Type safety across the entire application
- **ESBuild**: Fast JavaScript bundler for production builds

### Planned Integrations
- **Google Sheets API**: Bidirectional data synchronization for external data management
- **SendGrid**: Email communication service for appointment reminders and notifications
- **Supabase**: Alternative authentication and real-time database features (configured but not implemented)
- **WhatsApp/Twilio**: Patient communication via messaging services

### Development Dependencies
- **Replit Plugins**: Development environment enhancements including error overlay and cartographer
- **PostCSS**: CSS processing with Autoprefixer for browser compatibility