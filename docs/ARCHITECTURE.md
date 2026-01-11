# Finance Saathi - Architecture Process Flow

## Overview

Finance Saathi is a smart financial assistant built with a modern web stack featuring a React frontend and Supabase backend. This document outlines the architecture and data flow of the application.

## Technology Stack

### Frontend
- **React 18.3.1** - UI library for building interactive user interfaces
- **TypeScript** - Type-safe JavaScript for better developer experience
- **TailwindCSS** - Utility-first CSS framework for styling
- **Vite** - Fast build tool and development server
- **React Router** - Client-side routing
- **Tanstack Query** - Data fetching and caching
- **Shadcn/ui** - Component library built on Radix UI

### Backend
- **Supabase** - Backend-as-a-Service platform
  - **PostgreSQL Database** - Relational database for data storage
  - **Authentication** - Built-in auth with email/password
  - **Edge Functions** - Serverless functions for AI coach feature
  - **Real-time subscriptions** - Live data updates
  - **Storage** - File storage capabilities

## Process Flow Diagram

```mermaid
flowchart TD
    Start([User]) -->|Interacts with UI| Frontend[Frontend Layer<br/>React + TypeScript + TailwindCSS]
    
    Frontend -->|1. Authentication Request| AuthAPI[Supabase Auth API]
    Frontend -->|2. Database Query| DatabaseAPI[Supabase Database API]
    Frontend -->|3. Storage Operation| StorageAPI[Supabase Storage API]
    Frontend -->|4. Edge Function Call| EdgeAPI[Supabase Edge Functions]
    
    AuthAPI -->|Validate Credentials| Auth[Authentication Service<br/>Login/Register/Session]
    DatabaseAPI -->|Execute Query| DB[(PostgreSQL Database<br/>Goals, Transactions, Profiles)]
    StorageAPI -->|File Operations| Storage[(Supabase Storage<br/>User Files)]
    EdgeAPI -->|Process Request| EdgeFn[AI Coach Function<br/>Serverless Computing]
    
    Auth -->|Return JWT Token<br/>User Session| AuthAPI
    DB -->|Return Query Results<br/>Data Rows| DatabaseAPI
    Storage -->|Return File URL<br/>Upload Status| StorageAPI
    EdgeFn -->|Return AI Response<br/>Processed Data| EdgeAPI
    
    AuthAPI -->|Response: Success/Error| Frontend
    DatabaseAPI -->|Response: Data/Error| Frontend
    StorageAPI -->|Response: URL/Error| Frontend
    EdgeAPI -->|Response: Result/Error| Frontend
    
    Frontend -->|5. Update UI State<br/>Render Components| UI[User Interface<br/>Dashboard, Forms, Charts]
    UI -->|Display Updated View| Start
    
    style Frontend fill:#3b82f6,stroke:#1e40af,stroke-width:3px,color:#fff
    style Auth fill:#10b981,stroke:#059669,stroke-width:2px,color:#fff
    style DB fill:#8b5cf6,stroke:#6d28d9,stroke-width:2px,color:#fff
    style Storage fill:#f59e0b,stroke:#d97706,stroke-width:2px,color:#fff
    style EdgeFn fill:#ec4899,stroke:#db2777,stroke-width:2px,color:#fff
    style UI fill:#3b82f6,stroke:#1e40af,stroke-width:3px,color:#fff
    style Start fill:#6366f1,stroke:#4f46e5,stroke-width:2px,color:#fff
```

## Detailed Data Flow

### Step 1: User Interaction with Frontend
- User interacts with the React-based interface styled with TailwindCSS
- Components include Dashboard, Transactions, Goals, AI Coach, Profile, etc.
- React hooks manage local state and side effects
- Form inputs are validated using React Hook Form and Zod

### Step 2: Frontend Sends API Requests to Supabase
The frontend communicates with Supabase through the initialized client (`@/integrations/supabase/client`):

#### Authentication Requests
```typescript
// Login
const { data, error } = await supabase.auth.signInWithPassword({ 
  email, 
  password 
});

// Register
const { data, error } = await supabase.auth.signUp({ 
  email, 
  password 
});

// Session management
const { data: { session } } = await supabase.auth.getSession();
```

#### Database Operations
```typescript
// Insert data
const { data, error } = await supabase
  .from("goals")
  .insert({ user_id, title, amount });

// Query data
const { data, error } = await supabase
  .from("transactions")
  .select("*")
  .eq("user_id", userId);

// Delete data
const { error } = await supabase
  .from("goals")
  .delete()
  .eq("id", goalId);
```

#### Edge Functions
```typescript
// Call AI Coach function
const { data, error } = await supabase.functions.invoke("ai-coach", { 
  body: { 
    message,
    conversationHistory 
  } 
});
```

### Step 3: Supabase Backend Processes Requests

#### Authentication Service
- Validates credentials against stored user data
- Generates JWT tokens for authenticated sessions
- Manages session persistence and refresh tokens
- Stores session in localStorage for continuity

#### PostgreSQL Database
- Executes SQL queries on the PostgreSQL database
- Enforces Row Level Security (RLS) policies
- Handles CRUD operations for:
  - User profiles
  - Financial goals
  - Transactions
  - AI coach conversations
  - Other financial data

#### Storage Service
- Manages file uploads and downloads
- Handles user profile images and documents
- Returns secure, time-limited URLs for file access

#### Edge Functions
- Serverless functions running on Deno runtime
- Processes AI-related requests
- Can integrate with external APIs
- Returns processed results to the frontend

### Step 4: Supabase Returns Response to Frontend
- **Success Response**: Contains requested data or confirmation
  - Authentication: User object, session, JWT token
  - Database: Query results as JSON arrays/objects
  - Storage: File URLs, upload success status
  - Edge Functions: Processed data, AI responses

- **Error Response**: Contains error details
  - Error codes and messages
  - Validation failures
  - Permission denied errors

### Step 5: Frontend Updates UI Based on Response

#### On Success
- Updates React state using hooks (useState, useQuery)
- Triggers re-render of affected components
- Displays success notifications using toast/sonner
- Navigates to appropriate pages (e.g., dashboard after login)
- Updates charts and visualizations with new data

#### On Error
- Displays error messages to the user
- Shows validation errors on form fields
- Logs errors for debugging
- Maintains current UI state or reverts changes

## Key Features and Their Data Flow

### 1. User Authentication Flow
```
User Form Input → Frontend Validation → Supabase Auth API → 
JWT Token Generation → Session Storage → Dashboard Redirect
```

### 2. Financial Goal Management
```
Goal Form → Frontend State → Supabase Database Insert → 
Goals Table Update → Real-time Sync → UI Update
```

### 3. Transaction Tracking
```
Transaction Entry → Form Validation → Database Insert → 
Query Updated Transactions → Update Charts → Display Stats
```

### 4. AI Coach Interaction
```
User Message → Edge Function Invoke → AI Processing → 
Response Generation → Chat UI Update → Display Result
```

## Security Considerations

1. **Authentication**: JWT tokens stored securely in localStorage
2. **Row Level Security**: Database-level access control policies
3. **Environment Variables**: API keys stored in .env files (not committed)
4. **HTTPS**: All API communication over secure connections
5. **Input Validation**: Zod schemas validate user input before submission

## Performance Optimizations

1. **React Query**: Caching and automatic refetching of data
2. **Code Splitting**: Lazy loading of route components
3. **TailwindCSS**: Purged CSS for minimal bundle size
4. **Vite**: Fast HMR (Hot Module Replacement) during development
5. **Supabase Connection Pooling**: Efficient database connections

## Project Structure

```
finance_saathi/
├── src/
│   ├── components/        # Reusable UI components
│   ├── pages/            # Route page components
│   ├── integrations/     # Supabase client setup
│   ├── hooks/            # Custom React hooks
│   ├── lib/              # Utility functions
│   └── App.tsx           # Main app component
├── supabase/
│   ├── functions/        # Edge functions
│   └── migrations/       # Database migrations
└── public/               # Static assets
```

## Deployment

- **Frontend**: Deployed on Vercel with automatic builds
- **Backend**: Managed by Supabase cloud infrastructure
- **Database**: PostgreSQL hosted by Supabase
- **Edge Functions**: Deployed on Supabase edge network

## Future Enhancements

1. Real-time collaboration features using Supabase subscriptions
2. Advanced analytics with more AI-powered insights
3. Mobile app using React Native
4. Integration with banking APIs for automatic transaction import
5. Multi-currency support for international users

---

**Last Updated**: January 11, 2026  
**Version**: 0.0.0
